import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, FolderKanban, ArrowRight } from "lucide-react";
import Glass from "../ui/Glass.jsx";
import Button from "../ui/Button.jsx";
import { useJob } from "../state/JobState.jsx";

const DEPARTMENTS = [
  "AIgrow",
  "Battery",
  "Chargnet",
  "Design",
  "Elektrateq",
  "Mechanical",
  "Power Electronics",
  "Product Development",
  "Voltmotive",
];

const PROJECTS = [
  "ATV",
  "Drone",
  "ETX",
  "eVTOL",
  "Fast Charger",
  "Fertigator",
  "Green House",
  "Humiditifier",
  "L2 Charger",
  "Landscaping",
  "Mini Cooper",
  "Street Bike",
  "Small Car",
  "Tuk Charger",
  "UFill",
  "Water Management",
  "Workshop",
  "Vteq",
];

export default function CreateJob() {
  const { state, dispatch } = useJob();
  const navigate = useNavigate();

  const canContinue = useMemo(
    () => state.department && state.project,
    [state.department, state.project]
  );

  function goNext() {
    if (!canContinue) return;
    if (state.tabs.length === 0) dispatch({ type: "ADD_TAB" });
    navigate("/tabs");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Create Job</h1>
          <p className="text-white/60">Select department and project for this job record.</p>
        </div>
        <div className="text-right text-sm text-white/50">
          Logged in as <span className="text-white/80">{state.employeeEmail}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Glass className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-emerald-300" />
            <h2 className="text-lg font-semibold">Department</h2>
          </div>

          <select
            value={state.department}
            onChange={(e) =>
              dispatch({ type: "SET_JOB_META", department: e.target.value, project: state.project })
            }
            className="w-full px-4 py-3 rounded-2xl bg-black/30 border border-white/10 outline-none"
          >
            <option value="">Select department…</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Glass>

        <Glass className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="w-5 h-5 text-cyan-300" />
            <h2 className="text-lg font-semibold">Project</h2>
          </div>

          <select
            value={state.project}
            onChange={(e) =>
              dispatch({ type: "SET_JOB_META", department: state.department, project: e.target.value })
            }
            className="w-full px-4 py-3 rounded-2xl bg-black/30 border border-white/10 outline-none"
          >
            <option value="">Select project…</option>
            {PROJECTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Glass>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={goNext}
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
