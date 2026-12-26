import http from "k6/http";
import { check } from "k6";

// Deliberately fixed, conservative profile: 2 GETs/sec for 30 seconds.
const RATE = 2000;
const DURATION = "30s";
const MAX_VUS = 2000;

const target = __ENV.TARGET_URL;
const allowedHost = (__ENV.ALLOWED_HOST || "").toLowerCase();

if (!target || !allowedHost) {
  throw new Error("Set TARGET_URL and ALLOWED_HOST. See README.md.");
}

let parsed;
try {
  parsed = new URL(target);
} catch (_) {
  throw new Error("TARGET_URL must be a valid HTTPS URL.");
}

if (parsed.protocol !== "https:") {
  throw new Error("Only HTTPS targets are permitted.");
}
if (parsed.hostname.toLowerCase() !== allowedHost) {
  throw new Error("TARGET_URL hostname must exactly match ALLOWED_HOST.");
}
if (parsed.username || parsed.password) {
  throw new Error("Do not include credentials in TARGET_URL.");
}

export const options = {
  scenarios: {
    authorized_smoke_load: {
      executor: "constant-arrival-rate",
      rate: RATE,
      timeUnit: "1s",
      duration: DURATION,
      preAllocatedVUs: MAX_VUS,
      maxVUs: MAX_VUS,
    },
  },
  // Fail the run if errors exceed 1% or p95 latency exceeds 1 second.
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1000"],
  },
};

export default function () {
  const response = http.get(target, {
    redirects: 0,
    timeout: "5s",
    tags: { test_type: "authorized_smoke_load" },
  });

  check(response, {
    "received an HTTP response": (r) => r.status > 0,
  });
}
