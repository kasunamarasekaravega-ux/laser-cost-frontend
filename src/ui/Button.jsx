import React from "react";

export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={
        "px-4 py-2 rounded-2xl font-medium transition active:scale-[0.98] " +
        "bg-white/10 hover:bg-white/15 border border-white/10 " +
        "shadow-[0_10px_30px_rgba(0,0,0,0.35)] " +
        className
      }
    >
      {children}
    </button>
  );
}
