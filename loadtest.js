import http from "k6/http";
import { check } from "k6";

// Fixed conservative authorized check: 2 requests/second for 30 seconds.
const RATE = 2000;
const DURATION = "30s";
const MAX_VUS = 2000;

const target = (__ENV.TARGET_URL || "").trim();
const allowedHost = (__ENV.ALLOWED_HOST || "").trim().toLowerCase();

if (!target || !allowedHost) {
  throw new Error("Set TARGET_URL and ALLOWED_HOST in the Run workflow form.");
}

let parsed;
try {
  parsed = new URL(target);
} catch (_) {
  throw new Error("TARGET_URL must be a complete URL, e.g. https://staging.example.com/health");
}

if (parsed.protocol !== "https:") {
  throw new Error("Only HTTPS targets are permitted. TARGET_URL must start with https://");
}
if (parsed.hostname.toLowerCase() !== allowedHost) {
  throw new Error("Hostname mismatch: ALLOWED_HOST must be the hostname only, with no scheme or path.");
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
