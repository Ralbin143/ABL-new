import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { setupListeners } from "@reduxjs/toolkit/query";
import { store } from "@/store/store";
import ErrorBoundary from "@/app/components/ErrorBoundary";
import { getEnv } from "@/shared/lib/env";

const stripePromise = loadStripe(getEnv("STRIPE_KEY"));

const GOOGLE_CLIENT_ID =
  getEnv("GOOGLE_CLIENT_ID") ||
  "862188051769-gkoo5sd912a3bdbsmndgsnfg7pvst3ae.apps.googleusercontent.com";

setupListeners(store.dispatch);

/**
 * App-wide providers: Stripe, Redux, Router, Google OAuth, MUI dates, ErrorBoundary.
 */
export function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <Elements stripe={stripePromise}>
        <Provider store={store}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <BrowserRouter>
              <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                {children}
              </GoogleOAuthProvider>
            </BrowserRouter>
          </LocalizationProvider>
        </Provider>
      </Elements>
    </ErrorBoundary>
  );
}

export default AppProviders;
