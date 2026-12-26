# SafeLoad Tester

A small, conservative **authorized load-testing starter**. The informational dashboard can be hosted on Render Static Site. The k6 test runs on a GitHub-hosted Actions runner, so you do not need to install anything on your PC.

## Safety limits

- Manual trigger only; tests do not run on every push.
- HTTPS targets only.
- GET requests only; redirects are disabled.
- Exact hostname allowlist is required.
- Fixed profile: **2 requests/second for 30 seconds**.
- Two virtual users maximum; 5-second request timeout.
- No IP-range scanning, port scanning, UDP, POST, credential testing, or traffic amplification.

**Use only a system you own or have explicit written permission to test.** Do not use this for DDoS, stress attacks, or against Render or any other hosting provider's infrastructure. Check the target provider's acceptable-use policy and obtain approval for the test window. GitHub-hosted runners are shared CI infrastructure, not high-volume load generators.

## Run from GitHub (no local installation)

1. Open the repository's **Actions** tab.
2. Select **Authorized k6 smoke test**.
3. Click **Run workflow**.
4. Enter the exact HTTPS URL and its hostname. Example:
   - Target URL: `https://staging.yourdomain.example/health`
   - Allowed host: `staging.yourdomain.example`
5. Confirm that you have permission to test that host, then start the workflow.
6. Open the workflow run to view the k6 summary and logs.

The hostname must match exactly. Do not include `https://` or a path in the allowed-host field. The workflow is manual-only and does not automatically send traffic when code is pushed.

## Render dashboard

You can deploy `index.html` as a Render **Static Site** (Build Command blank; Publish Directory `.`). The dashboard is informational; it does not generate traffic. Do not run a traffic generator as a Render web service.

## Before every test

- Confirm written authorization and the permitted test window.
- Confirm the hostname and environment are correct.
- Notify the system owner / operations contact.
- Stop immediately if the service becomes unstable or the owner asks you to stop.

The conservative limits are intentionally fixed in `loadtest.js`; do not increase them without explicit approval from the system owner and hosting provider.
