import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Zap } from "lucide-react";
import Glass from "../ui/Glass.jsx";
import Button from "../ui/Button.jsx";
import { useJob } from "../state/JobState.jsx";

export default function Login() {
  const { state, dispatch } = useJob();
  const [email, setEmail] = useState(state.employeeEmail || "");
  const navigate = useNavigate();

  const valid = useMemo(() => /.+@.+\..+/.test(email.trim()), [email]);

  function onContinue() {
    if (!valid) return;
    dispatch({ type: "SET_EMAIL", value: email.trim() });
    navigate("/create");
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
          <Zap className="w-4 h-4 text-emerald-300" />
          <span className="text-sm text-white/80">Laser Costing • Internal System</span>
        </div>

        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight">
          Fast job costing,
          <span className="text-white/70"> department-wise & project-wise.</span>
        </h1>

        <p className="text-white/70 leading-relaxed">
          Upload DXF tabs by material & thickness. Preview costs before you submit.
          Everything gets saved for reporting.
        </p>

        <div className="flex gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <p className="text-white/60 text-sm">
            Tip: Use your company email (ex: battery@company.com)
          </p>
        </div>
      </div>

      <Glass className="p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-xl font-semibold">Sign in</h2>
            <p className="text-white/60 text-sm">Email only for now (simple internal login).</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/70">Employee email</label>
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/30 border border-white/10">
              <Mail className="w-4 h-4 text-white/60" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-transparent outline-none text-white placeholder:text-white/30"
              />
            </div>
            {!valid && email.length > 0 && (
              <p className="text-sm text-rose-300">Please enter a valid email.</p>
            )}
          </div>

          <Button
            onClick={onContinue}
            disabled={!valid}
            className={
              "w-full py-3 " +
              (valid
                ? "bg-gradient-to-r from-emerald-500/30 via-cyan-500/25 to-indigo-500/30 hover:opacity-95"
                : "opacity-50 cursor-not-allowed")
            }
          >
            Continue →
          </Button>

          <p className="text-xs text-white/40">
            Later we can upgrade to Supabase Auth (department accounts).
          </p>
        </motion.div>
      </Glass>
    </div>
  );
}
