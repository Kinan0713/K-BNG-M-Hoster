<div align="center">

# K BNG M Hoster

**K BNG BeamNG Multiplayer Hoster** — *v0.8.0 (Installer Edition)*

A one-click BeamMP server host for BeamNG.drive. No config files, no console commands, no port-forwarding headaches.

[![Version](https://img.shields.io/badge/version-0.8.0-blue?style=flat-square)](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Windows-lightgrey?style=flat-square)](#requirements)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)](#)

**[Website](https://kinan0713.github.io/K-BNG-M-Hoster/)** · **[Download](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest)** · **[Video Tutorial](https://youtu.be/lfS44IkpkBo)** · **[Discord](https://discord.gg/RGuTCDPJhH)** · **[Report a Bug](https://github.com/Kinan0713/K-BNG-M-Hoster/issues)**

> **Official download only.** Get K BNG M Hoster exclusively from the [GitHub Releases](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest) page. Please do not share, reupload, or forward the installer — everyone should download it from here so they always get the latest version.

</div>

---

## Table of Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Features](#features)
- [How Friends Connect](#how-friends-connect)
- [Troubleshooting & Known Issues](#troubleshooting--known-issues)
- [Community & Socials](#community--socials)
- [Support the Project](#support-the-project)
- [What's New in 0.8.0](#whats-new-in-080)
- [License](#license)
- [Credits](#credits)

---

## Requirements

| | |
|---|---|
| **Operating System** | Windows |
| **Privileges** | Per-user install — **no administrator rights required to install**. Windows may still ask you to run the app as administrator (see [Troubleshooting](#troubleshooting--known-issues)). |
| **BeamMP AuthKey (optional)** | **Only required for Public servers.** Private servers work fine without one. Free from [keymaster.beammp.com](https://keymaster.beammp.com). |
| **Game** | BeamNG.drive on each machine that will play |

---

## Installation

1. Download **`K.BNG.M.Hoster.Setup.0.8.0.exe`** from the [latest GitHub Release](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest).
2. Run the installer. It installs per-user (no administrator rights required), creates Start Menu and Desktop shortcuts, and lets you **choose where the files are installed** instead of accepting the default folder — useful if you keep games and tools on a different drive.
3. Launch **K BNG M Hoster** from the desktop or Start Menu.
4. **(Public servers only)** If your server will be **Public**, enter your free BeamMP AuthKey from [keymaster.beammp.com](https://keymaster.beammp.com) when prompted. It's stored privately on your PC and injected only while hosting. Private servers can skip this step.
5. Press **Start** to host. The tool handles keys, ports, firewall, and VPN/tunnel networking for you.
6. To remove: use **Uninstall K BNG M Hoster** from the Start Menu (or the installed folder).

> **The AuthKey is optional.** You only need one if your server is **Public** (listed in the BeamMP browser). If you keep your server **Private** — LAN, VPN, Tailscale, or FRP tunnel — it runs fine without an AuthKey.

> **You only need to install once.** Starting with 0.8.0, the app **auto-updates itself** — it checks for new releases and installs them, so you don't have to re-download the installer every version.

> **Windows may warn you about the app.** The installer is unsigned, so Windows Defender and SmartScreen sometimes flag it as a false positive. See [Troubleshooting](#troubleshooting--known-issues) for how to get past it.

> **Hosting on a dedicated server or VPS?** Turn on **Force Mode** on a PC that only hosts. The server starts without BeamNG.drive or the BeamMP Launcher, and BeamNG checks no longer hold it back.

> **Legacy script edition (optional, unsupported).** The repository still contains the original script-based edition — double-click `Start_Here.bat`, or run `Server\Play_BeamMP.bat`. See `Server\README.txt`. New users should use the installer.

---

## Features

**Hosting**
- **One-click server start** — launches and manages your BeamMP server with no config files or console commands.
- **Dashboard** `Ctrl+H` — server state, copyable join addresses, port (TCP + UDP), visibility, AuthKey readiness, firewall state, BeamMP Launcher state, and a one-click diagnosis for the server log, loopback, public IP and CGNAT.
- **Server Settings** `Ctrl+T` — server name, max players, max cars, port, IP lock, server key, searchable map picker, Public/Private visibility, and saved presets. *Private servers don't require an AuthKey.*

**Diagnostics**
- **Scan & Fix** `Ctrl+F` — checks the server key, BeamMP Launcher, BeamNG.drive, server port, Visual C++ runtime, map, server and game firewall rules, Tailscale, Teredo, VPNs, mods, disk space, and CGNAT. Each fixable check has its own **Fix**, plus **Fix all possible**.

**Networking**
- **Network & Tunnels** `Ctrl+N` — copy the addresses friends can use, start or stop Radmin VPN, Hamachi, ZeroTier and Tailscale, see Playit.gg, and manage the FRP tunnel. The FRP client is bundled, but it needs your own relay server, costs money to run, and the app marks it as very experimental.

**Content Management**
- **Mod Manager** `Ctrl+M` — drag-and-drop `.zip` mods, multi-select enable/disable, and safety scanning.
- **Cloud Transfer** `Ctrl+U` — export server mods into cloud-sized chunks, install downloaded client mods, and selectively delete client mods.
- **Around 50% less disk used for mods** — mods are no longer duplicated into multiple folders around the install. One copy serves every place it's needed, so the mod footprint is roughly half what it used to be.

**Deployment**
- **Custom file locations** — you choose where files are located. Point the install folder, server files, and server mods folder wherever you like, so the app never collides with another BeamMP server, an existing BeamNG install, or a second copy of the tool.
- **Force Mode** — built for a PC that only hosts. The server starts without BeamNG.drive or the BeamMP Launcher, and BeamNG checks no longer hold it back. Turning it on points the Mod Manager at the server's own mods folder.

**Interface**
- **Redesigned UI** — a new look with animations and visual effects throughout the app.
- **Simplified menus** — the layout has been reorganized so it's quicker to find what you need and easier for first-time users to work through.

**Updates**
- **Automatic updates** — the app checks for new releases and installs them on its own, so you stay on the latest version without re-downloading the installer each time.


---

## How Friends Connect

The [video tutorial](https://youtu.be/lfS44IkpkBo) covers the full flow from start to finish — installing the app, setting up the server, choosing a VPN, building the network, and joining in BeamMP.

| Method | When to use it | What friends do |
|---|---|---|
| **FRP tunnel** | Anywhere, even behind CGNAT — requires a shared frps server (usually a paid VPS). The app marks it as very experimental. | Direct Connect to the FRP server address shown in the app |
| **Tailscale** | Easy, no router changes, private group | Join your Tailscale network, then Direct Connect to your Tailscale IP |
| **Port forwarding** *(Public)* | You want anyone to find your server in the BeamMP list | Search your server name in the BeamMP browser, or Direct Connect to your public IP |
| **P2P VPN** *(Radmin / Hamachi / ZeroTier)* | Your ISP blocks port forwarding (CGNAT) | Install the same VPN app, join your network, then Direct Connect to your VPN IP |

> **AuthKey requirement.** Only the **Port forwarding (Public)** route needs a BeamMP AuthKey, because your server appears in the public BeamMP browser. The **Private** routes — FRP tunnel, Tailscale, and P2P VPN — don't need one.

---

## Troubleshooting & Known Issues

### Windows flags the app as a false positive

The installer and app are **unsigned**, which makes Windows Defender and SmartScreen suspicious. They sometimes report the file as a virus or block it from running. **This is a false positive** — the app is built from the source in this repository, and every release is published here on GitHub.

If Windows blocks you:

- **SmartScreen "Windows protected your PC"** — click **More info → Run anyway**.
- **"File was blocked" from a downloaded ZIP** — right-click the file → **Properties** → tick **Unblock** → **OK**, then run it.
- **Windows Defender quarantines the file** — open **Windows Security → Virus & threat protection → Protection history**, find the blocked item, and choose **Restore** or **Allow on device**. You may also need to add the install folder under **Exclusions**.
- **Still won't start?** Right-click **K BNG M Hoster** → **Run as administrator**. Some machines need elevated permissions before Windows will let an unsigned app launch.

> Only download from the [official GitHub Releases page](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest). If you got the file anywhere else, it isn't ours and you should delete it.

### Auto-update didn't pick up a new version

Auto-update relies on reaching GitHub. If you're behind a strict firewall, proxy, or a VPN that blocks GitHub, the check can fail silently. Downloading the latest release manually from the [Releases page](https://github.com/Kinan0713/K-BNG-M-Hoster/releases/latest) always works.

### Something else is wrong

Open an [issue](https://github.com/Kinan0713/K-BNG-M-Hoster/issues) and attach your log — that's the fastest way to get it fixed. The built-in **Scan & Fix** `Ctrl+F` also catches most port, firewall, and network problems.

---

## Community & Socials

Need help, want to find people to play with, or want to see new updates first? Join the Discord.

<div align="center">

### [💬 Join the Discord server](https://discord.gg/RGuTCDPJhH)

<br>

[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/kinan_sx240)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://youtube.com/@kinan_sx240)
[![TikTok](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white)](https://www.tiktok.com/@kinan_sx240)

</div>

Follow for clips, updates, and new releases:

- **Instagram** — [@kinan_sx240](https://www.instagram.com/kinan_sx240)
- **YouTube** — [@kinan_sx240](https://youtube.com/@kinan_sx240)
- **TikTok** — [@kinan_sx240](https://www.tiktok.com/@kinan_sx240)

---

## Support the Project

K BNG M Hoster is free and always will be. If it saves you time, supporting on Patreon helps keep it updated and improving.

<div align="center">

### [❤️ Support on Patreon](https://www.patreon.com/cw/KBNGMHosterbykinan)

*Every bit helps — thank you.*

</div>

Other ways to help, at no cost:

- ⭐ **Star the repository** — helps other players find it.
- 🐛 **Report bugs** — open an [issue](https://github.com/Kinan0713/K-BNG-M-Hoster/issues) with your log.
- 📣 **Share the tutorial** — send the [video](https://youtu.be/lfS44IkpkBo) to friends who want to host.

---

## What's New in 0.8.0

### Distribution & Packaging

| Area | v0.7.1.1 | v0.8.0 |
|---|---|---|
| **Delivery** | ZIP archive extracted by hand | Single **Windows installer** (`K.BNG.M.Hoster.Setup.0.8.0.exe`) — per-user install (no admin needed), Start Menu + Desktop shortcuts, registered uninstaller |
| **Install location** | Wherever you unzipped it (fixed) | **You choose where files are located** during setup — install to any drive or folder |
| **Updates** | Manual download of each new release | **Auto-update now works** — the app checks for and installs new versions on its own |
| **Mod storage** | Mods duplicated across several folders | **Around 50% less disk used** — a single copy serves every place it's needed |
| **App shell** | PowerShell/WinForms scripts launched from `Start_Here.bat` | Packaged desktop application (Chromium/Electron shell `K BNG M Hoster.exe`) running the same PowerShell engine in the background |
| **BeamMP server binary** | `BeamMP-Server.exe` tracked inside the repository | No longer tracked in the repo; ships inside the installer |
| **FRP client** | Bundled `frp_0.70.1` zip tracked in the repo | Bundled in the packaged build; repo copy removed |
| **License** | Proprietary EULA (LICENSE + in-app EULA gate) | **MIT License** (LICENSE files + in-app notice replaced) |
| **Code signing** | Unsigned | Unsigned (unchanged) — Windows may flag the app as a false positive, see [Troubleshooting](#troubleshooting--known-issues) |

### Features

- **Installer** — automatic per-user installation, shortcuts, and uninstaller.
- **New app surface** — the desktop app hosts the server engine headlessly; the dashboard, settings, scan & fix, network/VPN manager, mod manager and cloud transfer remain available.
- **VPN detection rework** — install detection no longer scans Start-Menu shortcuts (slow); it uses a cached registry-only lookup with a `-Force` refresh option.
- **VPN IP detection rework** — network adapters are enumerated via .NET APIs instead of PowerShell cmdlets, giving faster and more reliable IP lookups for Radmin, Hamachi, ZeroTier, and Tailscale.
- **Mod storage deduplicated** — the app no longer copies mods into every folder that needs them. A single stored copy is referenced from each location, cutting mod disk usage by roughly half and speeding up enable/disable on large mod collections.

### Requested by the Community

- **Custom file locations** — you now choose where files are located. The app no longer assumes a single hard-coded path: the install folder, the server files, and the server mods folder can each live wherever you like. That means a second copy of the tool, an existing BeamMP server, or a shared BeamNG install no longer step on each other's files — no more "file already in use" or overwritten-config surprises when running more than one setup on the same machine.
- **Force Mode** — built for a PC that only hosts, such as a dedicated machine or VPS. The server starts without BeamNG.drive or the BeamMP Launcher, and BeamNG checks no longer hold it back. It also points the Mod Manager at the server's own mods folder.
- **Around 50% less space used for mods** — mods are no longer duplicated all around the place. Every folder that needs a mod now points at the same stored copy instead of keeping its own, so the same mod collection takes roughly half the disk it used to.
- **User-selectable install path** in the setup wizard — the installation-side half of the custom-locations request.

### Interface & Usability

- **UI overhaul** — the whole app has been rebuilt with a new look, including animations and visual effects across the interface.
- **Simplified menus** — navigation has been reorganized to be simpler and more direct, so users don't have a hard time finding their way around the app.
- **Rendering performance** — cached fonts, brushes and pens, double-buffered paint, cached page trees, and batched log rendering keep the new visuals smooth.

### Fixes & Behavior Changes

- **Auto-update now works** — the app can check for and install new releases on its own, so you no longer have to re-download the installer for every update. (This relies on the update check pointing at the real repository URL — the placeholder URLs from the previous build are gone.)
- **AuthKey is optional** — a BeamMP AuthKey is only needed for **Public** servers. **Private** servers run fine without one.
- **Windows false positives documented** — because the build is unsigned, Windows Defender and SmartScreen may flag the app. The README now explains how to get past it (Run anyway, Unblock, Defender exclusions, or **Run as administrator**).
- Cleaner changelog and window title (attribution simplified).
- Startup license gate now shows the MIT notice instead of the proprietary EULA text.

### Removals & Breaking Changes

- **`BeamMP-Server.exe` is no longer in the repository** — ZIP-based distribution users must switch to the installer (or supply their own server binary).
- **`Server/bin/frp_0.70.1_windows_amd64.zip` removed** from the repo (frpc is now packaged in the installer).
- **Breaking:** the `ServerConfig.toml` default map changed from `/levels/2k_sadamine/info.json` to `/levels/gridmap_v2/info.json`.
- **Attribution & links** — author socials and community links are retained and point to the official channels: GitHub (`Kinan0713/K-BNG-M-Hoster`), Discord, Patreon, Instagram, YouTube, and TikTok (`@kinan_sx240`). Placeholder URLs were removed.
- **EULA gate relaxed** — acceptance tracking for the legacy script edition remains, but the enforced proprietary terms are gone (MIT applies).

### Configuration & Metadata

- `ServerConfig.toml` — default map changed to `gridmap_v2`; AuthKey stays empty by default (user-supplied). Private servers can leave it empty permanently.
- `mods.json` (client mods manifest) — reset/emptied in the packaged build.
- `.gitignore` — extended (`Export/`, `Presets/`, agent folders, OS temp files).

---

## License

Released under the **MIT License**. See [LICENSE](LICENSE) for details.

---

## Credits

**Made by Kinan** — [github.com/Kinan0713](https://github.com/Kinan0713)

**Website fonts** — Inter and JetBrains Mono, self-hosted under the SIL Open Font License 1.1 (see `assets/fonts/LICENSE.txt`).
