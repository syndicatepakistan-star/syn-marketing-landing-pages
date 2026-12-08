import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { BgVideo } from "@/components/BgVideo";
import { AiContentLanding } from "@/landings/ai-content-automation/AiContentLanding";
import { MoneyMasteryLanding } from "@/landings/money-mastery/MoneyMasteryLanding";
import { AgenticAiLanding } from "@/landings/agentic-ai/AgenticAiLanding";
import { TradingLanding } from "@/landings/trading/TradingLanding";
import { BusinessBehaviouralPsychologyLanding } from "@/landings/business-behavioural-psychology/BusinessBehaviouralPsychologyLanding";
import { BusinessModelsLanding } from "@/landings/business-models/BusinessModelsLanding";

export default function App() {
  return (
    <BrowserRouter>
      <BgVideo />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Navigate to="/ai-content-automation" replace />} />
          <Route path="/ai-content-automation" element={<AiContentLanding />} />
          <Route path="/money-mastery" element={<MoneyMasteryLanding />} />
          <Route path="/agentic-ai" element={<AgenticAiLanding />} />
          <Route path="/trading" element={<TradingLanding />} />
          <Route
            path="/business-behavioural-psychology"
            element={<BusinessBehaviouralPsychologyLanding />}
          />
          <Route path="/business-models" element={<BusinessModelsLanding />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
