# Scan QR

A modern, lightweight, and versatile browser extension that allows you to easily scan and decode any QR code directly on any webpage—featuring interactive area selection, dual decoding engines (native BarcodeDetector with jsQR fallback), dark and light theme support, and built-in security link verification via VirusTotal.

<img width="6000" height="3375" alt="scan-qr" src="https://github.com/user-attachments/assets/27f3708b-630c-4516-8b04-9869e4d3e0b2" />


Compatible with all major browsers: **Chrome, Brave, Edge, Opera, Vivaldi (Chromium-based)** and **Mozilla Firefox**.



### <a name="Features"></a> ⭐ Features

- **Interactive Drag-to-Select Snipping Tool:** Activate the scanner with a single click from the toolbar, then drag a selection box over any QR code on screen with live coordinate feedback and instant `Esc` cancellation.
- **Dual-Engine QR Decoding:**
  - **Native Hardware Acceleration:** Leverages the browser's built-in `BarcodeDetector` API for lightning-fast, high-precision decoding when supported.
  - **Universal Fallback Engine:** Features the standalone pure JavaScript `jsQR` library to ensure 100% decoding reliability across all browsers, including Firefox.
- **Inverted QR Code Support:** Seamlessly decodes both standard and inverted (light-on-dark) QR codes with automatic polarity detection.
- **High-DPI & Retina Display Support:** Automatically scales page coordinates to native screenshot pixels based on `devicePixelRatio` with adaptive edge padding for clean sampling.
- **Isolated Shadow DOM Interface:** Injects the results modal inside a closed Shadow DOM, guaranteeing complete immunity from webpage CSS interference or style contamination.
- **Dark & Light Mode Themes:** Modern, sleek popup card with a quick sun/moon theme switcher, persisting your display preference in local storage.
- **One-Click Clipboard Copy:** Copy decoded text or links directly to your system clipboard with instant visual feedback.
- **Smart Link Detection & Safety Warnings:** Automatically detects URLs, presents safety cautions before opening, and opens destinations securely with `noopener,noreferrer`.
- **Integrated VirusTotal Security Inspection:** Automatically generates client-side SHA-256 hashes for detected URLs, providing a one-click button to inspect safety reports on VirusTotal before opening.
- **100% Local & Zero External Dependencies:** Operates completely client-side in browser memory with zero tracking, telemetry, or server communication.



### <a name="RepositoryStructure"></a> 📁 Repository Structure

```text

├── chromium/          # Extension build directory for Chrome, Brave, Edge, Opera, Vivaldi, etc.
│   ├── icons/         # Extension toolbar and store icons (16px, 48px, 128px)
│   ├── background.js  # Service worker handling action clicks and viewport captures
│   ├── content.js     # Selection overlay, dual-engine decoding, and Shadow DOM UI
│   ├── jsQR.js        # Pure JavaScript QR code decoder library (offline fallback)
│   └── manifest.json  # Chromium Manifest V3 configuration
│
├── firefox/           # Extension build directory for Mozilla Firefox
│   ├── icons/         # Extension toolbar and store icons (16px, 48px, 128px)
│   ├── background.js  # Background script handling action clicks and viewport captures
│   ├── content.js     # Selection overlay, dual-engine decoding, and Shadow DOM UI
│   ├── jsQR.js        # Pure JavaScript QR code decoder library (offline fallback)
│   └── manifest.json  # Firefox Manifest V3 configuration (with Gecko ID)
│
├── .gitignore         # Prevents tracking of OS metadata, archives, and temporary files
├── LICENSE            # Apache License 2.0
├── PRIVACY_POLICY.md  # Privacy policy and local data handling guidelines
├── README.md          # Project documentation and setup guide
└── SECURITY.md        # Security policy and vulnerability disclosure guide

```



### <a name="InstallationUsage"></a> ⚙️ Installation & Usage

### <a name="ForChromiumBasedBrowsers"></a> 🌐 For Chromium-Based Browsers (Chrome, Brave, Edge, Opera)

1. Open your Chromium-based browser and navigate to:
   - **Google Chrome / Brave / Opera:** `chrome://extensions/`
   - **Microsoft Edge:** `edge://extensions/`

2. Enable **Developer mode** (toggle located in the top-right corner).

3. Click **Load unpacked**.

4. Select the `chromium` directory:

```text
chromium/
├── icons/
│   ├── 16.png
│   ├── 48.png
│   └── 128.png
├── background.js
├── content.js
├── jsQR.js
└── manifest.json
```

5. The extension will be installed and ready to use in your browser toolbar.

### <a name="ForMozillaFirefox"></a> 🦊 For Mozilla Firefox

1. Open **Mozilla Firefox** and navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select the `manifest.json` file inside the `firefox` folder:

```text
firefox/
└── manifest.json
```

4. The extension is now loaded as a temporary add-on.

> [!NOTE]
> For permanent installation in Firefox, the extension can be packaged and signed through [addons.mozilla.org](https://addons.mozilla.org) (e.g. submitted as a self-distributed/unlisted add-on to generate a signed `.xpi`).



### <a name="HowToUse"></a> 🖱️ How to Use

1. Navigate to any webpage containing a QR code.
2. Click the **Scan QR** icon in your browser toolbar to activate selection mode.
3. Click and drag your mouse cursor to draw a box around the QR code (press `Esc` at any time to cancel).
4. Release the mouse button; the extension will capture the selection and decode the QR code immediately.
5. In the resulting modal card:
   - Click **Copy** to copy the decoded payload to your clipboard.
   - If the code contains a URL, review the safety notice and click **Open link** to navigate safely, or click **Scan** to check the link on VirusTotal.
   - Switch between **Dark** and **Light** modes at any time using the theme button.
   - Click **Close** to dismiss the result card.



### <a name="Privacy & Safety"></a> 🛡️ Privacy & Safety

- **Local Processing:** All screen snipping, canvas rendering, and QR decoding operations occur strictly within your browser's local memory. No screenshot data or scanned content is ever transmitted to external servers.
- **Safe & Isolated:** Rendered using closed Shadow DOM technology to prevent website scripts from interacting with or inspecting decoded results. External URL navigation uses strict `noopener,noreferrer` flags.



> [!WARNING]
> Decoding performance depends on image clarity, lighting, resolution, and contrast. Heavily blurred, distorted, or partially cropped QR codes may fail to decode. Ensure the selection box captures the entire QR code with a small margin.



### <a name="Copyright©2026"></a> Copyright © 2026

Thank you for engaging with us. For inquiries or collaboration, please contact:  
hamzabellouchcontact@gmail.com

Stay connected and follow us on:  
[WhatsApp](https://whatsapp.com/channel/0029Vb7MArw0LKZMpjjqOk2P) | [Facebook](https://facebook.com/hamzabellouch1) | [Instagram](https://instagram.com/hamzabellouch0) | [Twitter](https://twitter.com/hamzabellouch0) | [Telegram](https://t.me/hammzabellouch) | [LinkedIn](https://www.linkedin.com/in/hamzabellouch)
