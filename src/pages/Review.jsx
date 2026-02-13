import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, Send, Loader2 } from "lucide-react";
import Glass from "../ui/Glass.jsx";
import Button from "../ui/Button.jsx";
import { useJob } from "../state/JobState.jsx";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "https://laser-cost-terminal.onrender.com";

function formatLKR(n) {
  try {
    return new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR" }).format(n);
  } catch {
    return `LKR ${Number(n || 0).toFixed(2)}`;
  }
}

export default function Review() {
  const { state, dispatch } = useJob();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // ✅ separate states so only one button shows "Working…"
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tabCount = state.tabs.length;

  const canPreview = useMemo(
    () => tabCount > 0 && state.tabs.every((t) => t.files.length > 0),
    [tabCount, state.tabs]
  );

  async function callPreview() {
    setError("");
    if (!canPreview) return;

    setIsPreviewing(true);

    try {
      const payload = {
        employee_email: state.employeeEmail,
        department: state.department,
        project: state.project,
        tabs: state.tabs.map((t) => ({
          material: t.material,
          thickness: t.thickness,
          files: t.files.map((it) => ({ filename: it.file.name, qty: it.qty })),
        })),
      };

      const form = new FormData();
      form.append("payload_json", JSON.stringify(payload));

      // attach all files for DXF parsing + preview calculation
      for (const t of state.tabs) {
        for (const it of t.files) {
          form.append("files", it.file, it.file.name);
        }
      }

      const res = await fetch(`${API_BASE}/preview`, { method: "POST", body: form });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `Preview failed (${res.status})`);
      }

      const data = await res.json();
      dispatch({ type: "SET_PREVIEW", value: data });
    } catch (e) {
      setError(String(e?.message || e));
    } finally {
      setIsPreviewing(false);
    }
  }

  async function submit() {
    setError("");
    if (!state.previewResult) {
      setError("Please click Preview first.");
      return;
    }

    setIsSubmitting(true);

    try {
      // ✅ send preview result to backend (it contains computed values + file manifest)
      const form = new FormData();
      form.append("payload_json", JSON.stringify(state.previewResult));

      // ✅ attach files again because backend uploads to Drive on /submit
      for (const t of state.tabs) {
        for (const it of t.files) {
          form.append("files", it.file, it.file.name);
        }
      }

      const res = await fetch(`${API_BASE}/submit`, { method: "POST", body: form });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `Submit failed (${res.status})`);
      }

      const data = await res.json();
      alert(`Saved! Job ID: ${data.job_id}\nGrand Total: ${data.grand_total} LKR`);

      dispatch({ type: "RESET" });
      navigate("/login");
    } catch (e) {
      setError(String(e?.message || e));
    } finally {
      setIsSubmitting(false);
    }
  }

  const preview = state.previewResult;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Review</h1>
          <p className="text-white/60">Preview costs per tab and submit when ready.</p>
        </div>
      </div>

      <Glass className="p-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-white/70">
            <div className="text-xs uppercase tracking-wider text-white/40">Email</div>
            <div className="font-medium text-white">{state.employeeEmail}</div>
          </div>
          <div className="text-white/70">
            <div className="text-xs uppercase tracking-wider text-white/40">Department</div>
            <div className="font-medium text-white">{state.department}</div>
          </div>
          <div className="text-white/70">
            <div className="text-xs uppercase tracking-wider text-white/40">Project</div>
            <div className="font-medium text-white">{state.project}</div>
          </div>
        </div>
      </Glass>

      <div className="grid lg:grid-cols-3 gap-6">
        <Glass className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Tabs Summary</h2>
            <div className="text-sm text-white/50">{state.tabs.length} tabs</div>
          </div>

          <div className="mt-4 grid gap-3">
            {state.tabs.map((t, i) => (
              <div
                key={t.id}
                className="px-4 py-4 rounded-2xl bg-black/25 border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-medium truncate">
                    Tab {i + 1}: {t.material} • {t.thickness.toFixed(1)} mm
                  </div>
                  <div className="text-xs text-white/50 truncate">
                    Files: {t.files.map((x) => `${x.file.name} (x${x.qty})`).join(", ")}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-white/40">Preview cost</div>
                  <div className="font-semibold">
                    {preview?.tabs?.[i]?.cost_numeric != null
                      ? formatLKR(preview.tabs[i].cost_numeric)
                      : "—"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Glass>

        <Glass className="p-6">
          <h2 className="text-lg font-semibold">Actions</h2>
          <p className="text-sm text-white/55 mt-1">
            Preview calculates cost. Submit uploads to Drive & saves Supabase.
          </p>

          {error && (
            <div className="mt-4 px-4 py-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-sm whitespace-pre-wrap">
              {error}
            </div>
          )}

          <div className="mt-5 grid gap-3">
            <Button
              onClick={callPreview}
              disabled={!canPreview || isPreviewing || isSubmitting}
              className={
                "w-full py-3 " +
                (!canPreview || isPreviewing || isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "bg-white/10")
              }
            >
              {isPreviewing ? (
                <>
                  <Loader2 className="inline w-4 h-4 mr-2 animate-spin" /> Previewing…
                </>
              ) : (
                <>
                  <Eye className="inline w-4 h-4 mr-2" /> Preview Cost
                </>
              )}
            </Button>

            <Button
              onClick={submit}
              disabled={!preview || isSubmitting || isPreviewing}
              className={
                "w-full py-3 " +
                (preview && !isSubmitting && !isPreviewing
                  ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/25 to-indigo-500/30"
                  : "opacity-50 cursor-not-allowed")
              }
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="inline w-4 h-4 mr-2 animate-spin" /> Submitting…
                </>
              ) : (
                <>
                  <Send className="inline w-4 h-4 mr-2" /> Submit Job
                </>
              )}
            </Button>
          </div>

          <div className="mt-6 px-4 py-4 rounded-2xl bg-black/25 border border-white/10">
            <div className="text-xs uppercase tracking-wider text-white/40">Grand Total</div>
            <div className="text-2xl font-semibold mt-1">
              {preview?.grand_total != null ? formatLKR(preview.grand_total) : "—"}
            </div>
            <div className="text-xs text-white/45 mt-1">
              Currency: {preview?.currency || "LKR"}
            </div>
          </div>
        </Glass>
      </div>

      <div className="flex items-center justify-between">
        <Button onClick={() => navigate("/tabs")} className="px-5 py-3">
          <ArrowLeft className="inline w-4 h-4 mr-2" /> Back
        </Button>
      </div>
    </div>
  );
}
