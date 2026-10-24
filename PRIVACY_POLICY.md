# Privacy Policy - Scan QR

Last Updated: October 24, 2026


### 0. Rule 0: Disclaimer on Modified Builds, External Packages & Unofficial Forks:

- **Original Source Integrity:** This privacy policy, safety guarantees, and security features apply strictly and exclusively to the official, unmodified extension binaries and source code distributed directly through this official repository ([hamzabellouch/scan-qr-ex](https://github.com/hamzabellouch/scan-qr-ex)) and its verified official releases.
- **Zero Liability for Modified / External Builds:** We (the publisher and maintainer) assume **no responsibility or liability whatsoever** for any modified extensions, third-party forks, repackaged `.crx` / `.xpi` / `.zip` archives, unofficial distribution channels, or altered projects not originating directly from this official repository. Any installation or use of modified, tampered, or third-party builds is entirely at your own risk, and the publisher assumes no responsibility for any consequences, damages, security compromises, or data breaches that may occur.


### 1. Executive Summary & Overview:

Scan QR is a lightweight browser extension designed to allow users to select any QR code area on their current webpage and decode its content on the spot—featuring interactive drag-to-select snipping, dual decoding engines (native BarcodeDetector and jsQR fallback), an isolated Shadow DOM UI, and one-click security scanning for links via VirusTotal.

#### Core Privacy Commitment:
Scan QR operates **100% locally on your device**. We do **not** collect, store, transmit, share, or sell any personal data, screenshots, decoded QR content, browsing history, device identifiers, or URLs to external servers, analytics providers, or third parties.


### 2. Information Processed On-Device:

To deliver its core QR scanning and decoding functionality, Scan QR processes operations **strictly locally within your browser**:

- **On-Demand Viewport Capture:** When you click the extension icon and select an area, the extension uses `chrome.tabs.captureVisibleTab` strictly to capture the visible viewport for cropping the selected coordinates.
- **In-Memory Canvas Cropping & QR Decoding:** The cropped selection is rendered onto an internal HTML5 `<canvas>` element and decoded purely in memory using either the native `BarcodeDetector` API or the standalone `jsQR` JavaScript library.
- **Zero Cloud Processing & Immediate Buffer Cleanup:** All image decoding takes place inside local browser RAM. Raw screenshots and canvas data are discarded immediately following decoding.
- **Local Theme Preference Storage:** Only your UI theme preference (`theme: "dark"` or `"light"`) is persisted locally via `chrome.storage.local`. Decoded text payloads, scanned URLs, and images are never saved to storage or disk.
- **Client-Side SHA-256 Calculation:** When a URL is decoded, a client-side SHA-256 hash is generated purely in JavaScript to create an optional VirusTotal report link. No URL data is sent in the background.
- **No Browsing Tracking:** The extension never monitors, records, logs, or analyzes your browsing activity or the web pages you visit.


### 3. Permissions Used & Their Purposes:

Scan QR adheres to the principle of least privilege and requests only the minimal permissions required for operation:

**A. Active Tab (`activeTab`)**
- **Purpose:** Grants temporary, user-initiated permission to interact with the currently active tab when you click the extension toolbar icon.

**B. Scripting (`scripting`)**
- **Purpose:** Injects the interactive selection tool (`content.js`) and the decoding library (`jsQR.js`) into the active tab on demand to allow area selection.

**C. Storage (`storage`)**
- **Purpose:** Saves your preferred visual theme (dark mode or light mode) locally on your device so your interface preference is preserved across sessions.

**D. Browser Specific Settings (Firefox Gecko ID: `sacn-qr@tkno`)**
- **Purpose:** Required by Mozilla Firefox for extension identification and Manifest V3 compatibility (Firefox 115+).


### 4. Safety & Content Handling Policy:

Scan QR complies strictly with modern browser security standards:

- **Strict Local Isolation:** The extension executes exclusively within the local browser runtime. No remote scripts (`eval`, remote script injection, or external CDN dependencies) are ever loaded or executed.
- **Shadow DOM UI Isolation:** The scan result modal is injected into a `closed` Shadow DOM, completely isolating it from the host page. Website scripts cannot inspect, read, or tamper with the decoded QR code result.
- **Zero Data Exfiltration:** The extension possesses no background API endpoints, telemetry servers, or outbound network channels.
- **Secure External Navigation:** Any external link opened through the interface is launched using `window.open(url, "_blank", "noopener,noreferrer")` to safeguard against tab hijacking and referrer leaks.


### 5. Data Sharing, Analytics & Advertising:

- **No Data Sharing:** Zero user data, screenshots, or decoded QR information leaves your browser.
- **No Third-Party Analytics / Telemetry:** Scan QR contains no tracking SDKs, Google Analytics, telemetry beacons, or behavioral monitoring tools.
- **No Advertisements:** Scan QR does not inject, display, or monetize advertisements of any kind.
- **Optional VirusTotal Outbound Link:** When a decoded QR code contains a URL, the user is offered an optional "Scan" button. Clicking this button merely opens a standard browser tab to VirusTotal's public analysis page (`virustotal.com`). No background requests are sent to VirusTotal automatically.


### 6. Data Retention & Lifecycle:

- **Zero Data Retention:** Because Scan QR does not collect or log personal data, screenshots, or scan history, there is no user data retained on any external server or database.
- **Immediate In-Memory Cleanup:** Image buffers, screen capture data URLs, and canvas contexts are immediately released from memory once the decode operation concludes.
- **Complete Removal:** Uninstalling or disabling Scan QR instantly ceases all script execution and removes all extension files and local theme preferences.


### 7. Managing Permissions & User Rights:

You maintain full control over Scan QR. You may disable or remove the extension at any time via your browser settings:

- **Chromium Browsers (Chrome, Edge, Brave, Opera, Vivaldi):** Navigate to `chrome://extensions/` (or `edge://extensions/`), locate **Scan QR**, and toggle it off or click **Remove**.
- **Mozilla Firefox:** Navigate to `about:addons` > **Extensions**, locate **Scan QR**, and choose **Disable** or **Remove**.


### 8. Contact & Support:

If you have any questions, suggestions, or concerns regarding this Privacy Policy or the security of Scan QR, please contact:  
**Email:** hamzabellouchcontact@gmail.com  
**GitHub:** [https://github.com/hamzabellouch/scan-qr-ex](https://github.com/hamzabellouch/scan-qr-ex)


-------------------------------------------



# سياسة الخصوصية - Scan QR

آخر تحديث: ٢٤ أكتوبر ٢٠٢٦


### ٠. القاعدة رقم ٠: إخلاء المسؤولية عن الإضافات المعدلة والحزم الخارجية والمشاريع المشتقة:

* **سلامة المصدر الأصلي:** تنطبق سياسة الخصوصية، وضمانات الأمان، والميزات المذكورة في هذه الوثيقة حصرياً وصراحةً على الإصدارات الرسمية غير المعدلة من الإضافة والشفرة المصدرية المنشورة مباشرة عبر هذا المستودع الأصلي المعتمد ([hamzabellouch/scan-qr-ex](https://github.com/hamzabellouch/scan-qr-ex)) وصفحة إصداراته الرسمية فقط.
* **عدم تحمل المسؤولية عن النسخ المعدلة أو الخارجية:** نحن (الناشر والمطور) **لا نتحمل أي مسؤولية قانونية أو أمنية أو تقنية** عن تثبيت أو استخدام أي إضافات معدلة، أو حزم خارجية (`.crx` / `.xpi` / `.zip`)، أو نسخ مُعاد تجميعها، أو مشاريع مشتقة ومعدلة لا تنتمي لهذا المستودع الأصلي. كل ما ينتج عن استخدام أو تثبيت نسخ خارجية أو معدلة (من فقدان بيانات، أو ثغرات أمنية، أو برمجيات خبيثة، أو أي أضرار ناجمة) يقع بالكامل على عاتق المستخدم وحده دون أدنى مسؤولية على الناشر.


### ١. الملخص التنفيذي والنظرة العامة:

إضافة Scan QR هي إضافة متصفح خفيفة وسريعة، صُممت لتمكين المستخدمين من تحديد أي منطقة تحتوي على رمز استجابة سريعة (QR Code) على صفحة الويب وفك تشفير محتواه فوراً—مع ميزة التحديد التفاعلي بالسحب والإفلات، ومحرك فك تشفير مزدوج (محرك BarcodeDetector المدمج ومكتبة jsQR كخيار احتياطي)، وواجهة معزولة بتقنية Shadow DOM، وفحص أمني مباشر للروابط عبر VirusTotal.

#### الالتزام الأساسي بالخصوصية:
تعمل إضافة Scan QR **بنسبة ١٠٠٪ محلياً داخل متصفحك**. نحن **لا نجمع**، ولا نخزن، ولا ننقل، ولا نشارك، ولا نبيع أي بيانات شخصية، أو لقطات شاشة، أو محتويات رموز QR المقروءة، أو سجل التصفح، أو معرفات الأجهزة، أو عناوين المواقع (URLs) إلى أي خوادم تحليلات خارجية أو أطراف ثالثة.


### ٢. المعلومات والعمليات التي تتم معالجتها محلياً:

لأداء وظيفتها الأساسية المتمثلة في مسح وفك تشفير رموز QR، تقوم إضافة Scan QR بالعمليات التالية **محلياً وحصرياً داخل متصفحك**:

* **التقاط الشاشة عند الطلب:** عند النقر على أيقونة الإضافة وتحديد المنطقة المراد قراءتها، تستخدم الإضافة واجهة `chrome.tabs.captureVisibleTab` فقط لالتقاط مساحة العرض المرئية بهدف اقتصاص الإحداثيات المحددة.
* **اقتصاص وفك التشفير داخل الذاكرة:** يتم رسم الجزء المقتطع داخل عنصر `<canvas>` محلي في الذاكرة العشوائية وتتم معالجته لفك التشفير عبر واجهة المتصفح المدمجة `BarcodeDetector` أو عبر مكتبة `jsQR` البرمجية المكتوبة بلغة JavaScript.
* **انعدام المعالجة السحابية والتفريغ الفوري:** تجري عمليات فك التشفير بالكامل داخل الذاكرة المؤقتة (RAM) للجهاز، ويتم التخلص من لقطة الشاشة وبيانات Canvas فور الانتهاء من فك الرمز.
* **تخزين محلي لتفضيلات المظهر فقط:** تحتفظ الإضافة فقط باختيارك لمظهر الواجهة (`theme: "dark"` أو `"light"`) في التخزين المحلي `chrome.storage.local`. لا يتم حفظ أي نصوص مقروءة أو روابط أو صور في التخزين الدائم.
* **توليد بصمة SHA-256 محلياً:** عند اكتشاف رابط في الرمز، يتم حساب تجزئة SHA-256 المشفرة محلياً بلغة JavaScript لإنشاء رابط فحص اختياري على VirusTotal دون إرسال أي طلبات في الخلفية.
* **عدم تتبع نشاط التصفح:** الإضافة لا ترصد، ولا تسجل، ولا تحلل المواقع التي تزورها أو المحتوى الذي تشاهده.


### ٣. الأذونات المستخدمة وأغراضها:

تلتزم Scan QR بمبدأ الحد الأدنى من الصلاحيات ولا تطلب إلا الأذونات الضرورية لعملها:

**أ. التبويب النشط (`activeTab`)**
* **الغرض:** منح صلاحية مؤقتة للوصول إلى التبويب الحالي فقط عندما ينقر المستخدم على أيقونة الإضافة في شريط الأدوات.

**ب. السكربتات البرمجية (`scripting`)**
* **الغرض:** حقن أداة التحديد التفاعلية (`content.js`) ومكتبة فك التشفير (`jsQR.js`) داخل التبويب النشط عند الطلب لتمكين المستخدم من تحديد رمز الـ QR.

**ج. التخزين المحلي (`storage`)**
* **الغرض:** حفظ اختيارك لمظهر الواجهة (الوضع الداكن أو الوضع الفاتح) محلياً على جهازك لضمان ثبات تفضيلك عبر جلسات التصفح.

**د. إعدادات فايرفوكس الخاصة (Gecko ID: `sacn-qr@tkno`)**
* **الغرض:** مطلوب من قبل متصفح Mozilla Firefox لتعريف الإضافة وضمان توافقيتها مع مواصفات Manifest V3 (إصدار 115 فما فوق).


### ٤. سياسة الأمان والتعامل مع المحتوى:

تلتزم إضافة Scan QR بالمعايير الصارمة لأمان المتصفحات:

* **العزل المحلي التام:** تعمل الإضافة حصرياً داخل بيئة المتصفح المحلية. لا يتم تنزيل أو تنفيذ أي سكربتات أو أكواد برمجية خارجية (`eval` أو روابط CDN خارجية).
* **عزل الواجهة عبر Shadow DOM:** تُعرض بطاقة النتائج داخل بيئة Shadow DOM مغلقة (`mode: "closed"`)، مما يحمي محتوى النتائج من محاولات القراءة أو التلاعب من قِبل سكربتات صفحات الويب المضيفة ويمنع تداخل الأنماط.
* **انعدام تسريب البيانات:** لا تحتوي الإضافة على أي خوادم أو قنوات اتصال خارجية، ولا تقوم بأي طلبات HTTP/HTTPS لخوادم طرف ثالث.
* **فتح الروابط الخارجية بأمان:** يتم فتح الروابط الخارجية باستخدام خاصية الأمان `noopener,noreferrer` لمنع استغلال التبويبات أو تسريب بيانات الإحالة.


### ٥. مشاركة البيانات والتحليلات والإعلانات:

* **عدم مشاركة البيانات:** لا تغادر أي لقطات شاشة، أو نصوص مقروءة، أو معلومات تصفح جهازك على الإطلاق.
* **عدم وجود تحليلات أو تتبع من جهات خارجية:** لا تحتوي إضافة Scan QR على أي مكتبات تتبع، أو Google Analytics، أو خدمات Telemetry، أو أدوات تقارير خارجية.
* **خالية تماماً من الإعلانات:** لا تعرض الإضافة أو تحقن أو تروّج لأي نوع من الإعلانات التجارية أو السلوكية.
* **رابط فحص VirusTotal الاختياري:** عند احتواء رمز الـ QR على رابط موقع، تتيح الإضافة زراً اختيارياً لفحص الرابط ("Scan"). النقر عليه يفتح صفحة الفحص المباشرة على موقع VirusTotal كأي تبويب عادي، ولا يتم إرسال أي طلبات تلقائية إلى VirusTotal في الخلفية.


### ٦. الاحتفاظ بالبيانات ودورة حياتها:

* **عدم الاحتفاظ بالبيانات:** نظراً لأن إضافة Scan QR لا تجمع ولا تسجل أي بيانات شخصية، أو لقطات شاشة، أو سجلات مسح، فإنه لا توجد أي بيانات للمستخدم يتم الاحتفاظ بها على أي خوادم أو مساحات تخزين دائمة.
* **مسح فوري من الذاكرة:** يتم إفراغ لقطات الشاشة وبيانات Canvas من الذاكرة المؤقتة (RAM) فور اكتمال عملية فك التشفير.
* **الحذف الكامل:** يؤدي تعطيل أو إلغاء تثبيت إضافة Scan QR إلى إزالة كافة ملفات الإضافة وتفضيلات المظهر فوراً وبشكل دائم.


### ٧. إدارة الأذونات وحقوق المستخدم:

تحتفظ بالتحكم الكامل في إضافة Scan QR، ويمكنك تعطيلها أو إزالتها في أي وقت من خلال إعدادات المتصفح:

* **متصفحات كروميوم (Chrome، Edge، Brave، Opera، Vivaldi):** توجه إلى `chrome://extensions/` (أو `edge://extensions/`)، ثم ابحث عن **Scan QR** وقم بإيقاف تفعيلها أو الضغط على **إزالة (Remove)**.
* **متصفح موزيلا فايرفوكس (Firefox):** توجه إلى `about:addons` ثم قسم **الملحقات (Extensions)**، وابحث عن **Scan QR** واختر **تعطيل (Disable)** أو **إزالة (Remove)**.


### ٨. التواصل والدعم:

إذا كانت لديك أي أسئلة أو استفسارات أو ملاحظات بخصوص سياسة الخصوصية هذه أو أمان إضافة Scan QR، يُرجى التواصل معنا عبر:  
**البريد الإلكتروني:** hamzabellouchcontact@gmail.com  
**مستودع GitHub:** [https://github.com/hamzabellouch/scan-qr-ex](https://github.com/hamzabellouch/scan-qr-ex)
