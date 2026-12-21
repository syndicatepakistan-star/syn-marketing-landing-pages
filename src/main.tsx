import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { armStripeTestEmailFromLocation } from "./lib/stripeTestMode";
import { initAnalytics } from "./lib/analytics";
import "./index.css";

// `?stripe_test_email=allowlisted@…` → Unlock CTAs use Stripe test Checkout.
armStripeTestEmailFromLocation();

// GTM (same container as the-syndicate.com), deferred for page speed.
initAnalytics();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
