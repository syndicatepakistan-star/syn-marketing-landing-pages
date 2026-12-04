import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AiContentLanding } from "@/landings/ai-content-automation/AiContentLanding";
import { BgVideo } from "@/components/BgVideo";

export default function App() {
  return (
    <BrowserRouter>
      <BgVideo />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Navigate to="/ai-content-automation" replace />} />
          <Route path="/ai-content-automation" element={<AiContentLanding />} />
          {/* Future: /agentic-ai, /money-mastery, /trading */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}
