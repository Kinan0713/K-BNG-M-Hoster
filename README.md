<div align="center">

# K BNG M Hoster

### *(K BNG BeamNG Multiplayer Hoster)* - **v0.8.0** *(Installer Edition)*

![Version](https://img.shields.io/badge/version-0.7.1.1-blue?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Windows-lightgrey?style=flat-square)
![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)

> **Download the latest release:** [GitHub Releases](https://github.com/YOUR_GITHUB_USERNAME/K-BNG-M-Hoster/releases/latest)

> **Official download only:** Get K BNG M Hoster exclusively from the GitHub Releases page above. Please do **not** share, reupload, or forward this tool - everyone should download it from here so they always get the latest version.

</div>

---

## Installation & Usage

1. Download `K BNG M Hoster Setup 0.8.0.exe` from the [latest GitHub Release](https://github.com/YOUR_GITHUB_USERNAME/K-BNG-M-Hoster/releases/latest).
2. Run the installer. It installs K BNG M Hoster per-user (no administrator rights required) and creates Start Menu and Desktop shortcuts.
3. Launch **K BNG M Hoster** from the desktop or Start Menu.
4. On first launch, enter your free BeamMP server AuthKey from `https://keymaster.beammp.com` when prompted (stored privately on your PC, injected only while hosting).
5. Press **Start** to host. The tool handles keys, ports, firewall, and VPN/tunnel networking for you. Friends join with one of the addresses shown on the Home/Dashboard page (LAN / VPN / FRP tunnel / public).
6. To remove: use **Uninstall K BNG M Hoster** from the Start Menu (or the installed folder).

**Unsupported/manual (optional):** the repository also still contains the legacy script edition
(double-click `Start_Here.bat`, or `Server\Play_BeamMP.bat`). See `Server\README.txt`.

---

## What it does

- **Starts and runs your BeamMP server** with one click - no config files, no console commands.
- **Dashboard (`Ctrl+H`)** with telemetry (server state, port & protocol, visibility, reachability), AuthKey readiness, recommended friend route, and a connection matrix with one-click copy buttons.
- **Server Settings (`Ctrl+T`):** server name, max players, max cars, port, IP lock, server key, searchable map picker, Public/Private visibility, and saved Presets.
- **Scan & Fix (`Ctrl+F`):** checks key, port, firewall, VPNs, maps, CGNAT, and external reachability - each with its own one-click Fix, plus **Fix All Possible**.
- **Network & Tunnels (`Ctrl+V`):** Radmin VPN / Hamachi / ZeroTier / Tailscale / Playit.gg helpers and a bundled **FRP tunnel** (no router port forwarding, works behind CGNAT).
- **Mod Manager (`Ctrl+M`):** drag & drop `.zip` mods, multi-select enable/disable, and scan mods for safety.
- **Cloud Transfer (`Ctrl+U`):** export server mods into cloud-sized chunks, install downloaded client mods, selectively delete client mods.
- **Built-in Guide (`Ctrl+G`):** step-by-step interactive walkthrough.

## How friends connect

**The video tutorial shows you everything.** It goes through installing the app, setting up your server, choosing a VPN and making the network, and joining in BeamMP — from start to finish.

| Method | When to use it | What friends do |
|---|---|---|
| **FRP tunnel** | Anywhere, even CGNAT - needs a shared frps server | Direct Connect to the FRP server address shown on your Stats page |
| **Tailscale** | Easy, no router changes, private group | Join your Tailscale network, then Direct Connect to your Tailscale IP |
| **Port forwarding** (Public) | You want anyone to find your server in the BeamMP list | Search your server name in the BeamMP browser, or Direct Connect to your public IP |
| **P2P VPN** (Radmin / Hamachi / ZeroTier) | Your ISP blocks port forwarding (CGNAT) | Install the same VPN app, join your network, then Direct Connect to your VPN IP |

## License

MIT - see [LICENSE](LICENSE).

---

## What changed from v0.7.1.1 to v0.8.0

### Distribution & packaging

| Area | v0.7.1.1 (last release) | v0.8.0 |
|---|---|---|
| **Delivery** | ZIP archive extracted by hand | Single **Windows installer** (`K BNG M Hoster Setup 0.8.0.exe`) - per-user install (no admin needed), Start Menu + Desktop shortcuts, registered uninstaller |
| **App shell** | PowerShell/WinForms scripts launched from `Start_Here.bat` | Packaged desktop application (Chromium/Electron shell `K BNG M Hoster.exe`) running the same PowerShell engine in the background |
| **BeamMP server binary** | `BeamMP-Server.exe` tracked inside the repository | No longer tracked in the repo; ships inside the installer |
| **FRP client** | Bundled `frp_0.70.1` zip tracked in the repo | Bundled in the packaged build; repo copy removed |
| **License** | Proprietary EULA (LICENSE + in-app EULA gate) | **MIT License** (LICENSE files + in-app notice replaced) |
| **Code signing** | Unsigned | Unsigned (unchanged) |

### Features

- **Installer:** automatic per-user installation, shortcuts, uninstaller (new in this format).
- **New app surface:** the desktop app hosts the server engine headlessly; all v0.7.1.1 features (dashboard, settings, scan & fix, network/VPN manager, mod manager, cloud transfer, guide) remain available.
- **VPN detection rework:** install detection no longer scans Start-Menu shortcuts (slow); uses a cached registry-only lookup with a `-Force` refresh option.
- **VPN IP detection rework:** network adapters are enumerated via .NET APIs instead of PowerShell cmdlets - faster and more reliable IP lookups for Radmin/Hamachi/ZeroTier/Tailscale.

### Fixes & behavior changes

- Command Centre UI/UX overhaul and rendering performance work from the v0.7.1 line is included (dark carbon/orange design system, cached fonts/brushes/pens, double-buffered paint, cached page trees, batched log rendering).
- Cleaner changelog and window title (attribution simplified).
- Startup license gate now shows the MIT notice instead of the proprietary EULA text.

### Removals & breaking changes

- **Repository no longer contains `BeamMP-Server.exe`:** ZIP-based distribution users must switch to the installer (or supply their own server binary).
- **`Server/bin/frp_0.70.1_windows_amd64.zip` removed** from the repo (frpc is now packaged in the installer).
- **Breaking:** `ServerConfig.toml` default map changed from `/levels/2k_sadamine/info.json` to `/levels/gridmap_v2/info.json`.
- **Attribution & links:** author handles, social links, and hard-coded repository URLs were replaced with placeholders (`YOUR_GITHUB_USERNAME`, `YOUR_INVITE`, etc.) across docs, scripts, and the packaged app; set them to your own repository/community URLs where needed (update-check, issue-report, and license-version lookups use the placeholder repo URL).
- **EULA gate relaxed:** acceptance tracking for the legacy script edition remains, but the enforced proprietary terms are gone (MIT applies).

### Configuration & metadata

- `ServerConfig.toml`: default map changed to `gridmap_v2`; AuthKey stays empty by default (user-supplied).
- `mods.json` (client mods manifest) reset/emptied in the packaged build.
- `.gitignore` extended (Export/, Presets/, agent folders, OS temp files).