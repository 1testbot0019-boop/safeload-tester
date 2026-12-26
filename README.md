# SafeLoad Tester

A small, conservative **authorized load-testing starter**. The static page is a project overview; the k6 script runs from your own computer against a system you own or have explicit written permission to test.

## Safety limits

- HTTPS targets only.
- GET requests only; redirects are disabled.
- Exact hostname allowlist is required.
- Fixed profile: **2 requests/second for 30 seconds** (60 scheduled iterations).
- Two virtual users maximum; 5-second request timeout.
- No IP-range scanning, port scanning, UDP, POST, credential testing, or traffic amplification.

**Do not use this for DDoS, stress attacks, or against Render or any other hosting provider's infrastructure.** Render-hosted pages can display the project, but do not run traffic generators on Render. Check the target provider's acceptable-use policy and obtain authorization before testing.

## Run on Windows

1. Install [Grafana k6](https://grafana.com/docs/k6/latest/set-up/install-k6/).
2. Open PowerShell in this repository folder.
3. Set the exact HTTPS URL and hostname of your authorized test system:

```powershell
$env:TARGET_URL = "https://your-authorized-domain.example/"
$env:ALLOWED_HOST = "your-authorized-domain.example"
k6 run .\loadtest.js
```

The hostname must match exactly. Do not include `https://` or a path in `ALLOWED_HOST`.

## View the dashboard

You can deploy `index.html` as a Render **Static Site** (Build Command blank; Publish Directory `.`). The page is informational only and does not send test traffic.

## Before every test

- Confirm written authorization and the permitted test window.
- Confirm the hostname and environment are correct.
- Notify the system owner / operations contact.
- Stop immediately if the service becomes unstable or the owner asks you to stop.

## Configuration

The conservative limits are intentionally fixed in `loadtest.js`. Review the target provider's rules and get approval before making any changes.
