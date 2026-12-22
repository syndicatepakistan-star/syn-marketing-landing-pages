import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { BgVideo } from "@/components/BgVideo";
import { RouteAnalytics } from "@/components/RouteAnalytics";

const AiContentLanding = lazy(() =>
  import("@/landings/ai-content-automation/AiContentLanding").then((m) => ({
    default: m.AiContentLanding,
  })),
);
const MoneyMasteryLanding = lazy(() =>
  import("@/landings/money-mastery/MoneyMasteryLanding").then((m) => ({
    default: m.MoneyMasteryLanding,
  })),
);
const AgenticAiLanding = lazy(() =>
  import("@/landings/agentic-ai/AgenticAiLanding").then((m) => ({
    default: m.AgenticAiLanding,
  })),
);
const TradingLanding = lazy(() =>
  import("@/landings/trading/TradingLanding").then((m) => ({
    default: m.TradingLanding,
  })),
);
const BusinessBehaviouralPsychologyLanding = lazy(() =>
  import("@/landings/business-behavioural-psychology/BusinessBehaviouralPsychologyLanding").then(
    (m) => ({ default: m.BusinessBehaviouralPsychologyLanding }),
  ),
);
const BusinessModelsLanding = lazy(() =>
  import("@/landings/business-models/BusinessModelsLanding").then((m) => ({
    default: m.BusinessModelsLanding,
  })),
);

function LandingFallback() {
  return (
    <div className="flex min-h-[50dvh] items-center justify-center" aria-busy="true">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
        Loading…
      </p>
    </div>
  );
}

/** Keeps the query string, so creator and campaign params survive the redirect. */
function HomeRedirect() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: "/ai-content-automation", search }} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteAnalytics />
      <BgVideo />
      <div className="relative z-10">
        <Suspense fallback={<LandingFallback />}>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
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
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
