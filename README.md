<div align="center">


🌐 **Website:** https://trongnguyenn111.github.io/iphone-toolkit/
<img src="icons/icon-512.png" width="120" alt="iPhone Toolkit icon">

# iPhone Toolkit Việt Nam

**The Vietnamese, open-source-only directory of iPhone tools — with honest data.**

**English** | [Tiếng Việt](README.vi.md) | [中文](README.zh-CN.md)

[Safe sideloading guide](docs/sideload-an-toan.md) · [iCloud safety](docs/an-toan-icloud.md) · [Add a tool](docs/them-cong-cu.md) · [Contributing](CONTRIBUTING.md) · [TikTok script](docs/TIKTOK.md)

[![stars](https://img.shields.io/github/stars/trongnguyenn111/iphone-toolkit?style=flat)](https://github.com/trongnguyenn111/iphone-toolkit/stargazers)
[![license](https://img.shields.io/github/license/trongnguyenn111/iphone-toolkit?style=flat)](LICENSE)

<img src="docs/demo/desktop-1200-demo.png" width="720" alt="iPhone Toolkit desktop UI: 56 tools, favorites and a 3-tool compare bar">

<sub>Rendered headlessly (Chromium 140, 1200px) from the real UI and data — not a photo of a physical iPhone. Mobile 390px: <a href="docs/demo/mobile-390-demo.png">docs/demo/mobile-390-demo.png</a>.</sub>

</div>

**iPhone Toolkit Việt Nam** is a curated directory of **56 official open-source iPhone tools
in 8 categories** with Vietnamese documentation: accent-insensitive search, filter by your
iOS version, favorites, compare 3 tools side by side, and a safe-sideloading guide for
signing apps with your own personal Apple ID. Data without an official source is marked
**"Chưa rõ" (unknown)** — never guessed.

## Install

| Platform | How to install | Status |
|---|---|---|
| iPhone (Safari) | Open the Toolkit page, then **Share → Add to Home Screen** (PWA, catalog works offline) | Measured on Chromium headless 390px; not yet tested on a real iPhone |
| Any computer (local) | Clone the repo and serve it statically — commands below | Verified locally (schema 0 errors, 56/56 links 200) |
| The tools themselves | Each entry links to the tool's **official** repository/release; install from there with your own Apple ID | Per-tool license/iOS data in the catalog |

```bash
git clone https://github.com/trongnguyenn111/iphone-toolkit.git
cd iphone-toolkit
python3 -m http.server 8000
# then open http://localhost:8000
```

## Why iPhone Toolkit

- **Official sources only.** Every entry links to the original author's repository with its
  real license — no cracked IPAs, no shared enterprise certificates, no hack scripts/keys.
- **Honest data.** `ios_min` has an official source for 47/56 entries and iPhone 11 support
  for 7/56; the rest say **"Chưa rõ"** instead of guessing, with source URL + check date
  recorded for every sourced entry.
- **Built for Vietnamese users.** Accent-insensitive search (`gia lap` finds `giả lập`),
  Vietnamese guides for safe sideloading and iCloud safety, and clear risk notes per tool.
- **Works offline.** The PWA precaches the whole catalog (56/56 tools, 0 CDN requests);
  only the tools' download links need a network connection.

## Try it in 1 minute 🚀

1. Open the Toolkit page in Safari (web version) or run it locally as described under *Running locally* below.
2. Type `gia lap` (no diacritics) → pick **your iOS version** to filter for your device.
3. Tap a tool to see its official link/license/risks; tap the heart to save it to **Favorites**.
4. Pick up to **3 tools** to **Compare** side by side before deciding to install.
5. **Install like an app:** Safari → **Share → Add to Home Screen** (PWA, catalog works offline).

Want to record an intro video? Ready-made 30–45 second script: [docs/TIKTOK.md](docs/TIKTOK.md) (Vietnamese).

## Features and project scope

In terms of content and data scope, the project focuses on the following (the exact UI presentation may change depending on the actual deployment):

- **Tool catalog lookup:** A directory of open-source iPhone tools stored in `data/tools.json`.
- **Accent-insensitive search & iOS filter:** Vietnamese search without diacritics (e.g. typing `gia lap` finds `giả lập` / emulator tools), filtering by your device's iOS version (entries with unknown `ios_min` are kept with a `? iOS chưa xác minh` label) and a live result counter.
- **Favorites & side-by-side comparison:** Mark tools as favorites stored locally in `localStorage`, quick **Favorites only** filter, and pick up to **3 tools** to compare in a table (category, minimum iOS, iPhone 11, license, install method, risks, verification date, official link) with a clear-selection button and clear Vietnamese empty states.
- **Shareable filtered links:** Search/filter/sort state lives in the URL (e.g. `?q=gia+lap&ios=17.4`), with a **Chia sẻ liên kết** (Share link) button using the system share sheet or clipboard fallback.
- **License and system-requirement info:** Open-source license, official release source, and iOS requirements (when published by the original author).
- **Safe sideloading guide:** Documentation explaining how to sign and install apps with your own Apple ID, minimizing risk to your device.
- **iCloud / Apple ID account safety:** How to spot unauthorized sign-ins, what to do if you lose your device, and how to avoid phishing links.
- **Community-extensible:** Clear standards for contributing, verifying, and adding new open-source tools to the directory.

## UI screenshots

> **Honest note:** The images below were captured automatically with **Chromium 140 headless** rendering `index.html` directly with the real `data/tools.json` data at desktop (`1200px`) and mobile (`390px`) viewports — not screenshots from a physical iPhone.

### Desktop UI (1200px — 56 tools, Favorites & 3/3 compare bar)

![iPhone Toolkit Việt Nam desktop UI with 56 tools, favorites and a 3-tool compare bar](docs/demo/desktop-1200-demo.png)

### Mobile UI 390px (pure-black background, 56 tools / 8 categories / 47 sourced `ios_min`)

![Mobile UI 390px on a pure-black background showing 56 open-source tools, 8 categories and 47 entries with a sourced ios_min](docs/demo/mobile-390-demo.png)

## Running locally

This is a static website; no complex database setup is required:

1. **Open directly:** Open the project's main HTML file in a web browser on your computer.
2. **Static server (recommended):** Open a terminal in the project root and run a simple static server, e.g. with Python:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

> **Note:** Some modern browsers block reading local data files (e.g. loading `data/tools.json` is blocked by security policy when opening via a local file path). If the catalog shows no data when opened directly, use the static-server method above.

## Directory structure

The main documentation and data files in the project:

- `README.md` / `README.vi.md` / `README.zh-CN.md` — Project overview (English / Tiếng Việt / 中文), UI screenshots, local-run instructions and safety warnings.
- `CHANGELOG.md` — Change history and verification numbers for each update milestone.
- `VERDICT.md` — Independent verification report, 390px render measurements and remaining items.
- `CONTRIBUTING.md` — Rules, verification criteria and contribution guide.
- `LICENSE` — Full text of the project's MIT license.
- `docs/` — Vietnamese guides and UI screenshots (`docs/demo/`):
  - `docs/sideload-an-toan.md` — Safe sideloading principles and methods.
  - `docs/an-toan-icloud.md` — Protecting your Apple ID and iCloud safety.
  - `docs/them-cong-cu.md` — Data structure (schema) and rules for adding new tools.
- `data/tools.json` — The open-source tool catalog data file.

## Documentation

- [Safe sideloading on iPhone](docs/sideload-an-toan.md) (Vietnamese)
- [Protecting your Apple ID and iCloud safety](docs/an-toan-icloud.md) (Vietnamese)
- [Adding tools to the catalog](docs/them-cong-cu.md) (Vietnamese)
- [Contribution guide](CONTRIBUTING.md) (Vietnamese)

## Contributing

Contributions that improve the Vietnamese documentation or add official open-source iPhone tools with clear licenses are welcome. Before submitting changes, please read [CONTRIBUTING.md](CONTRIBUTING.md) and the catalog data structure in [docs/them-cong-cu.md](docs/them-cong-cu.md).

## Sideloading safety warnings

When installing apps outside the App Store (sideloading), always follow these basic safety principles:

- **Only use your own Apple ID:** Sign apps with your personal account; never sign in with a stranger's shared Apple ID on your device.
- **Protect your password:** Only enter your Apple ID password directly in the official signing tool app or Apple's official channels; never send your password or verification codes to anyone.
- **Say no to unofficial sources:** Do not use shared enterprise certificates, do not install cracked/mod IPAs, and do not download from unknown sources.
- **Free-signing limits:** With a free Apple ID, apps typically need re-signing after about 7 days and at most 3 apps can be active at once on the device (these limits may change with Apple policy; check official documentation).
- **Your responsibility:** Always verify each tool's official repository and release page carefully before installing. You are responsible for everything you do on your own device.

See the detailed guide at [docs/sideload-an-toan.md](docs/sideload-an-toan.md) (Vietnamese).

## FAQ

- **Does the Toolkit install apps for me?** No — it is a lookup catalog + guide; you install from each tool's official link yourself.
- **Why do many entries say "Chưa rõ" (unknown) for iPhone 11/iOS?** Because the original author has not published an official source; the project does not guess, and every sourced entry records the URL + check date.
- **Will sideloading void my warranty / lock my device?** Signing with your own Apple ID is the official developer path; avoid cracked IPAs/shared certificates. Free signing usually means re-signing every ~7 days, max 3 apps.
- **Does it work offline?** Yes, the PWA catalog is precached; tool download links still need a network connection.
- **Has it been tested on a real iPhone?** Not fully — only measured on Chromium headless 390px; see *Data & PWA status* at the end of this page.

## License

This project is released under the **MIT** license. See [LICENSE](LICENSE) for details.

## Data & PWA status (verified 22/12/2026)

- Catalog: **56 tools / 8 categories** (`sideload`: 12, `emulator`: 10, `productivity`: 7, `media`: 6, `files`: 6, `customize`: 5, `safety`: 5, `developer`: 5) in `data/tools.json`, validated against `data/schema.json` (Draft 2020-12): **0 errors**, **56/56** unique `id` and `github_url`.
- `ios_min` with an official source: **47/56 entries** (all **9/9** `null` entries re-checked on 22/12/2026; all **9/56 entries stay `null`** because they are desktop/CLI tools, web apps, AltStore/SideStore data sources or reference lists with no official `ios_min` — not guessed).
- `iphone11` with an official source verified from the repo's README/Wiki/official iOS docs & Apple Support (not inferred from `ios_min`): **7/56 entries** (all **52/52** `null` entries re-checked on 22/12/2026, adding **+3** newly sourced entries: `Provenance`, `UTM`, `WorkTweaks`, alongside `PojavLauncher`, `Misaka`, `Amethyst (iOS)`, `TrollStore`; all record the source URL + check date in `source_note`). **49/56 entries stay `null`** with the UI label **Chưa rõ** (unknown) — and the whole catalog has **not yet been tested on Safari / a real physical iPhone**.
- Search, filter, favorites & compare: Vietnamese accent-insensitive search (`gia lap` matches `giả lập` = **11/56**), `iOS của máy bạn` (your iOS) filter (`#filter-ios`, keeping the 9 unknown-`ios_min` entries with a `? iOS chưa xác minh` label), `Chỉ hỗ trợ iPhone 11` (iPhone 11 only) filter (**7/56**), **Favorites** saved in `localStorage` + **Favorites only** filter, and **compare up to 3 tools side by side** across 8 spec groups (category, minimum iOS, iPhone 11, license, install method, risks, updated, link) with a **Clear selection** button, limit warnings in both the compare bar and the detail modal, and clear Vietnamese empty states.
- Accessibility (a11y) & keyboard: standardized `aria-labelledby="modal-title"`, background locked with `aria-hidden="true"` + `inert` while the modal is open, `#modal-body` keyboard-scrollable (`tabindex="0"`), safe focus restore when closing the modal or un-favoriting inside the favorites filter; compare table has `<caption>` + `id`/`headers` on **24/24** `<td>` cells and sensible focus retention when removing chips/columns/clearing the selection; `aria-live` regions separated from the 56-card grid and interactive button bar; `aria-pressed` synced for **6/6** iOS quick-select buttons and clearer `:focus-visible` outlines.
- 390px render test on **Chromium 140.0.7339.16** headless (viewport `390×844` DPR 2):
  - Default state: `scrollWidth = 390px`, **0 horizontally overflowing elements**, **248/248** touch targets `>= 44px`, **7/7** inputs/selects at `16px` font size (`48px` tall, avoiding iOS auto-zoom), **0 console errors**, **0 external network requests / CDN**.
  - 3-tool side-by-side compare state (`390×844`): `scrollWidth = 390px`, **0 horizontally overflowing elements**, **260/260** touch targets `>= 44px`, **0 console errors**.
  - **Test limits:** Only tested on Chromium 140 headless (Linux), **not yet on Safari or a real physical iPhone** (including PWA "Add to Home Screen" installation and real-world checks on an iPhone 11).
- Performance & offline (PWA): uses `Intl.Collator('vi')` with 3 sort orders precomputed at data load, all 56 tool cards attached up front with only `hidden` toggled when filtering (DOM re-sorted only when the sort type changes) and local card-button updates when toggling compare. Measured before/after on Chromium 140 `390×844` DPR 2 (synchronous JS + layout): filtering `56 ↔ 11` dropped from `71.39ms` → **`33.38ms`** (**-53.2%**), changing the iOS filter from `130.67ms` → **`31.23ms`** (**-76.1%**), changing sort from `150.77ms` → **`85.65ms`** (**-43.2%**), toggling compare from `12.55ms` → **`4.48ms`** (**-64.3%**). Service Worker bumped to cache `v5` (`iphone-toolkit-static-v5` / `iphone-toolkit-data-v5`), precaching all **13/13** static assets + `data/tools.json`; offline reload verified showing all **56/56** tools with **0 console errors** and **0 CDN/external requests**.
- Links checked 22/12/2026: GitHub `HEAD` **56/56 returned 200**; **5/5** newly added source URLs returned `200`.
- PWA PNG icons generated from the original SVG: `icons/icon-192.png` (192×192), `icons/icon-512.png` (512×512), `icons/icon-maskable-512.png` (512×512 maskable), `icons/apple-touch-icon.png` (180×180); manifest + service worker (cache `v5`) match these files and run fully offline with no CDN.
- Only official tools/paths are listed: no cracked IPAs, no shared ESign certificates, no hack scripts/keys. `AltLoad` is source-available (not open source); `Impactor` and `PojavLauncher` are archived with warnings in the data (successor project `Amethyst (iOS)` added).
