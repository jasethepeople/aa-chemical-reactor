import React from "react";
import { ReactorLab } from "./components/ReactorLab/ReactorLab";

// The lab runs fully client-side and open: no login, no license gate.
// (src/hooks/useAuth, src/hooks/useLicense and src/lib/api exist in the
// source tree but nothing in the lab imports them; they are left dormant.)
export const App: React.FC = () => {
  return (
    <div>
      <header style={{ padding: "12px 20px", fontFamily: "sans-serif" }}>
        <h1 style={{ margin: 0, fontSize: "20px" }}>AA Chemical Reactor</h1>
        <p style={{ margin: "4px 0 0", color: "#666", fontSize: "13px" }}>
          A virtual chemistry lab — free for every classroom. 0s and 1s only; nothing real gets mixed.
        </p>
      </header>
      <ReactorLab />
    </div>
  );
};
