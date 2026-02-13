import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Login from "./pages/Login.jsx";
import CreateJob from "./pages/CreateJob.jsx";
import Tabs from "./pages/Tabs.jsx";
import Review from "./pages/Review.jsx";
import { useJob } from "./state/JobState.jsx";

import AuroraBackground from "./ui/AuroraBackground.jsx";
import FloatingDXFBackground from "./ui/FloatingDXFBackground.jsx";

function Guard({ children }) {
  const { state } = useJob();
  if (!state.employeeEmail) return <Navigate to="/login" replace />;
  return children;
}

const page = {
  initial: { opacity: 0, y: 14, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -12, filter: "blur(10px)" },
  transition: { duration: 0.35, ease: "easeOut" },
};

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen text-white relative overflow-hidden bg-black">
      {/* Background layers */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AuroraBackground />
      </div>

      <FloatingDXFBackground />

      {/* Main UI above backgrounds */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} {...page}>
            <Routes location={location}>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/create"
                element={
                  <Guard>
                    <CreateJob />
                  </Guard>
                }
              />
              <Route
                path="/tabs"
                element={
                  <Guard>
                    <Tabs />
                  </Guard>
                }
              />
              <Route
                path="/review"
                element={
                  <Guard>
                    <Review />
                  </Guard>
                }
              />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
