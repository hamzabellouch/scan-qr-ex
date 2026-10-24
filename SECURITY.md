# Security Policy

## Supported Versions

The following versions of **Scan QR** are currently supported with security and stability updates.

| Version | Supported |
| -------- | --------- |
| 1.0.x (latest release) | ✅ |
| < 1.0.0 | ❌ |

---

## Reporting a Vulnerability

If you discover a security vulnerability, privacy issue, or behavior that could negatively impact users or the extension, please report it responsibly.

### Before Reporting

Please ensure that:

- The issue is reproducible.
- You are using the latest supported version of **Scan QR**.
- The issue is not caused by modified builds, unsupported browser forks, or conflicting third-party extensions.

### How to Report

You can report vulnerabilities through:

- **GitHub Issues:** [hamzabellouch/scan-qr-ex/issues](https://github.com/hamzabellouch/scan-qr-ex/issues) (for general non-sensitive bugs or security queries)
- **Email Contact:** `hamzabellouchcontact@gmail.com` (for sensitive vulnerabilities, security disclosures, or exploit details)

When submitting a report, please include:

- Browser name and version (e.g., Chrome 130, Firefox 132, Edge 130)
- Operating system and version (e.g., Windows 11, macOS Sequoia, Ubuntu 24.04)
- **Scan QR** version (e.g., v1.0.0)
- Steps to reproduce the issue
- Target webpage URL where the issue occurred (if applicable)
- Screenshots, logs, or console error messages (if available)
- A clear description of the potential security impact

### Response Policy

Security reports are reviewed as quickly as possible.

If a report is confirmed:

- The vulnerability will be investigated and patched promptly.
- A fix will be included in the next update release.
- Credit may be given to the reporter upon request.

If a report cannot be reproduced, lacks sufficient information, or is determined not to be a security issue, it will be closed with a clear explanation.

---

## Security & Architecture Notes

**Scan QR** runs locally within your browser and is designed with strict security principles:

- **Local Client-Side Execution:** All script logic runs locally using Manifest V3 service workers (Chromium) and background scripts (Firefox). No remote code execution (`eval`, external script injection, or remote CDN loading) is used, fully complying with modern browser extension store security standards.
- **On-Demand Minimal Script Injection:** The interactive selection overlay (`content.js`) and decoder library (`jsQR.js`) are only injected into the active tab via `chrome.scripting.executeScript` when you explicitly click the extension action icon.
- **Isolated Shadow DOM Architecture:** The scan result modal is created inside an isolated `closed` Shadow DOM (`mode: "closed"`). This ensures complete style containment and prevents webpage scripts from inspecting, intercepting, or modifying the decoded QR content.
- **In-Memory Image & Coordinate Processing:** Viewport screenshots requested via `chrome.tabs.captureVisibleTab` are cropped strictly in local `<canvas>` memory based on the selected bounding box. Image data and canvas buffers are discarded immediately after decoding without touching local storage or disk.
- **Malicious URL Detection & Proactive Protection:** When a decoded QR code contains a web URL (`http://` or `https://`), the extension presents a clear cautionary warning ("Check the link before opening it.") and opens destination links strictly using `window.open(url, "_blank", "noopener,noreferrer")` to prevent reverse tab-hijacking and referrer leaks.
- **Client-Side SHA-256 Hashing for VirusTotal:** A standalone, pure JavaScript SHA-256 engine computes the URL's cryptographic hash entirely in memory without requiring secure web crypto contexts, allowing users to safely verify URLs on VirusTotal before visiting.
- **Zero Background Telemetry:** The extension contains zero tracking SDKs, analytics beacons, telemetry collectors, or background network calls.

Users are encouraged to:

- Keep **Scan QR** updated to the latest release.
- Install the extension only from the official repository ([hamzabellouch/scan-qr-ex](https://github.com/hamzabellouch/scan-qr-ex)) or verified store listings.
- Avoid installing modified, repackaged, or unofficial third-party builds.
- Report any unexpected behavior that could affect security or privacy.

Security and user privacy are foundational priorities for this project.
