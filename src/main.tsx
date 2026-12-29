import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { armStripeTestEmailFromLocation } from "./lib/stripeTestMode";
import { initAnalytics } from "./lib/analytics";
import { initGrin } from "./lib/grin";
import { initAffiliate } from "./lib/affiliate";
import { initEmailCampaign } from "./lib/emailCampaign";
import "./index.css";

// `?stripe_test_email=allowlisted@…` → Unlock CTAs use Stripe test Checkout.
armStripeTestEmailFromLocation();

// GTM (same container as the-syndicate.com), deferred for page speed.
initAnalytics();

// GRIN creator tracking. Not deferred: it must see the creator link the visitor landed on.
initGrin();

// Creator links of the website's own affiliate programme (`?aff=…`).
initAffiliate();

// Remembers which email offer the visitor came from.
initEmailCampaign();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
