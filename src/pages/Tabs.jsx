import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Upload, ArrowRight, ArrowLeft, FileText } from "lucide-react";
import Glass from "../ui/Glass.jsx";
import Button from "../ui/Button.jsx";
import { useJob } from "../state/JobState.jsx";

const MATERIALS = [
  "Aluminium",
  "Copper",
  "Mild Steel",
  "Silicon steel",
  "Stainless Steel (SS)",
  "Zinc-Coated Steel",
];

const THICKNESSES = [0.5, 0.8, 1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0, 15.0, 20.0];

export default function Tabs() {
  const { state, dispatch } = useJob();
  const navigate = useNavigate();

  const canContinue = useMemo(() => {
    if (state.tabs.length === 0) return false;
    return state.tabs.every((t) => t.files.length > 0);
  }, [state.tabs]);

  function next() {
    if (!canContinue) return;
    navigate("/review");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Tabs</h1>
          <p className="text-white/60">
            Add tabs by material & thickness. Upload DXFs and set quantity.
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => dispatch({ type: "ADD_TAB" })} className="px-4 py-3">
            <Plus className="w-4 h-4 inline mr-2" /> Add Tab
          </Button>
        </div>
      </div>

      <div className="grid gap-5">
        {state.tabs.map((tab, idx) => (
          <Glass key={tab.id} className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                  <span className="text-sm font-semibold">{idx + 1}</span>
                </div>
                <div>
                  <div className="font-semibold">Material Tab</div>
                  <div className="text-xs text-white/50">Upload DXF files for this tab</div>
                </div>
              </div>

              <Button
                onClick={() => dispatch({ type: "REMOVE_TAB", id: tab.id })}
                className="bg-rose-500/15 hover:bg-rose-500/20 border-rose-500/20"
              >
                <Trash2 className="w-4 h-4 inline mr-2" /> Remove
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm text-white/70">Material</label>
                <select
                  value={tab.material}
                  onChange={(e) =>
                    dispatch({ type: "UPDATE_TAB", id: tab.id, patch: { material: e.target.value } })
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-black/30 border border-white/10 outline-none"
                >
                  {MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Thickness (mm)</label>
                <select
                  value={tab.thickness}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_TAB",
                      id: tab.id,
                      patch: { thickness: Number(e.target.value) },
                    })
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-black/30 border border-white/10 outline-none"
                >
                  {THICKNESSES.map((t) => (
                    <option key={t} value={t}>
                      {t.toFixed(1)} mm
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Upload DXF</label>
                <label className="cursor-pointer flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/8 hover:bg-white/10 border border-white/10">
                  <Upload className="w-4 h-4" />
                  <span className="text-sm">Choose files</span>
                  <input
                    type="file"
                    accept=".dxf"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const list = Array.from(e.target.files || []);
                      if (list.length === 0) return;
                      dispatch({ type: "ADD_FILES_TO_TAB", id: tab.id, files: list });
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            {tab.files.length > 0 ? (
              <div className="mt-4 grid gap-2">
                {tab.files.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-black/25 border border-white/10"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-white/60 shrink-0" />
                      <div className="truncate">
                        <div className="text-sm truncate">{item.file.name}</div>
                        <div className="text-xs text-white/50 truncate">
                          {Math.round(item.file.size / 1024)} KB
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/60">Qty</span>
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) =>
                            dispatch({
                              type: "UPDATE_FILE_QTY",
                              tabId: tab.id,
                              index: i,
                              qty: Math.max(1, Number(e.target.value || 1)),
                            })
                          }
                          className="w-20 px-3 py-2 rounded-xl bg-black/30 border border-white/10 outline-none"
                        />
                      </div>

                      <button
                        onClick={() => dispatch({ type: "REMOVE_FILE", tabId: tab.id, index: i })}
                        className="text-rose-300 hover:text-rose-200"
                        title="Remove file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 text-sm text-white/45">
                No files yet. Upload at least one DXF to continue.
              </div>
            )}
          </Glass>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button onClick={() => navigate("/create")} className="px-5 py-3">
          <ArrowLeft className="inline w-4 h-4 mr-2" /> Back
        </Button>

        <Button
          onClick={next}
          disabled={!canContinue}
          className={
            "px-6 py-3 " +
            (canContinue
              ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/25 to-indigo-500/30"
              : "opacity-50 cursor-not-allowed")
          }
        >
          Next <ArrowRight className="inline w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
