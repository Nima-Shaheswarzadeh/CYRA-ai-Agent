
<p align="center">
  <img src="./banner.png" alt="CYRA — Intelligent Desktop Agent" width="100%">
</p>

<h1 align="center">CYRA AI Agent</h1>

<h3 align="center">Beyond Chat. Into Action.</h3>

<p align="center">
  Your Windows desktop. Your favorite AI. One intelligent agent.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-0.2.0-8B5CF6?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/Windows-11%20x64-0078D4?style=for-the-badge&logo=windows" alt="Windows">
  <img src="https://img.shields.io/badge/.NET-8-512BD4?style=for-the-badge&logo=dotnet" alt=".NET">
  <img src="https://img.shields.io/badge/UI-WinUI%203-0078D4?style=for-the-badge" alt="WinUI">
  <img src="https://img.shields.io/badge/API%20Key-Not%20Required-22C55E?style=for-the-badge" alt="No API Key">
  <img src="https://img.shields.io/badge/Status-Pre--Release-F59E0B?style=for-the-badge" alt="Status">
</p>

<p align="center">
  <a href="https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/releases/tag/v0.2.0"><strong>Download CYRA</strong></a>
  ·
  <a href="./INSTALL.md">Installation Guide</a>
  ·
  <a href="https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/issues">Report a Bug</a>
</p>

---

## What is CYRA?

CYRA is an intelligent Windows desktop agent that transforms natural language into real computer actions.

Instead of simply answering questions, CYRA connects your favorite AI assistants to your Windows desktop, allowing them to interact with applications, execute commands, observe your desktop, and perform multi-step tasks through a controlled execution engine.

CYRA brings together a native Windows application, a dedicated browser extension, intelligent model routing, and a local automation engine.

Its mission is simple:

**Turn artificial intelligence from a conversational assistant into a practical desktop companion.**

---

## Why CYRA?

Traditional AI chatbots tell you what to do.

CYRA helps you do it.

- No dedicated AI API key required.
- No separate API billing integration.
- Connect existing AI website sessions.
- Use multiple supported AI providers.
- Execute real Windows desktop operations.
- Control automation permissions and approvals.
- Reduce unnecessary messages and screenshot uploads.
- Maintain access to actual execution results.
- Continue tasks using previous conversation context.

CYRA is designed for practical desktop automation while keeping the user in control.

Provider accounts, availability, subscriptions, website limitations, and usage policies still apply.

---

## Supported AI Providers

| Provider | Connection | API Key |
|---|---|---|
| OpenAI ChatGPT | Browser session | Not required |
| Google Gemini | Browser session | Not required |
| Anthropic Claude | Browser session | Not required |

CYRA communicates with supported AI websites through its dedicated Microsoft Edge extension.

The extension connects selected browser tabs to the local desktop application.

Users can enable or disable individual providers, select dedicated tabs, and test their connections directly from CYRA.

Website changes may affect provider compatibility.

---

## Core Features

### Intelligent Desktop Automation

CYRA can interact with Windows through supported local actions:

- Mouse clicks and double-clicks.
- Keyboard shortcuts.
- Text input.
- Scrolling.
- Desktop and window observation.
- PowerShell command execution.
- Controlled waiting.
- Multi-step task execution.

This allows CYRA to assist with file management, application navigation, system configuration, development workflows, and other authorized computer tasks.

### AI Model Routing

CYRA includes a model selection system with three modes:

| Mode | Purpose |
|---|---|
| Economy | Prioritize economical provider usage |
| Balanced | Balance quality and consumption |
| Quality | Prioritize response quality |

The routing engine considers enabled providers, connection readiness, recent failures, cooldown periods, and image eligibility.

Routing priorities are heuristic and do not represent measured provider quotas.

### Smart Usage Management

CYRA is designed to avoid unnecessary AI requests.

Features include:

- Configurable message limits.
- Minimum request intervals.
- Screenshot cooldowns.
- Per-task image limits.
- Compact structured prompts.
- Provider error cooldowns.
- Detection of supported website usage-limit alerts.
- Text-first execution for file and system tasks.
- Verified local completion for eligible PowerShell workflows.

CYRA does not remove or bypass provider usage restrictions.

### On-Demand Desktop Vision

Screenshots are not automatically uploaded during every interaction.

CYRA can capture and share an optimized desktop screenshot when visual inspection is required and screenshot sharing is enabled.

Users can control:

- Screenshot permissions.
- Maximum images per request.
- Minimum interval between images.
- Image optimization and resolution limits.

Screenshot sharing is disabled by default.

### Verified Action Execution

CYRA validates structured AI responses before executing actions.

Actual operation results are returned to the planning engine, allowing the agent to evaluate outcomes and respond to failures.

Eligible PowerShell tasks can finish locally after successful verification, reducing unnecessary model requests.

AI-generated actions and verification logic can still contain mistakes and should be reviewed.

---

## User Control & Permissions

CYRA provides three configurable action approval modes.

| Approval Mode | Behavior |
|---|---|
| Free | Execute permitted actions without individual approval prompts |
| Standard | Request approval for each actionable batch |
| Strict | Request approval for each individual actionable operation |

Mouse and keyboard access and PowerShell execution can be enabled or disabled independently.

The local execution engine validates action types, structured responses, and active run identifiers.

For unfamiliar or sensitive tasks, Strict mode is recommended.

CYRA runs with the permissions available to its Windows process. It is not a security sandbox.

---

## Native Windows Experience

CYRA features a native Windows interface powered by WinUI 3 and the Windows App SDK.

### Chat

- Natural language requests.
- Agent execution progress.
- AI provider interaction.
- Conversation context.
- Task cancellation.

### Connections

- Manage supported AI providers.
- Copy the browser extension pairing code.
- Open supported AI websites.
- View provider readiness.
- Test send-and-receive functionality.

### History

- Review previous tasks.
- Access recorded execution results.
- Continue conversations using stored context.

### Settings

- Persian and English interface.
- Light, Dark, and System themes.
- Model routing preferences.
- Message and screenshot budgets.
- Independent execution permissions.
- Action approval levels.
- Editable assistant memory.

---

## Architecture

```mermaid
flowchart TD
    A["User / CYRA Desktop"] --> B["Agent Engine"]
    B --> C["Intelligent Provider Router"]
    C --> D["Authenticated Local Bridge"]
    D <--> E["Microsoft Edge Extension"]
    E <--> F["ChatGPT"]
    E <--> G["Gemini"]
    E <--> H["Claude"]
    D --> I["Structured Response Validator"]
    I --> J["Permission & Approval Checks"]
    J --> K["Windows Execution Engine"]
    K --> L["PowerShell / Mouse / Keyboard"]
    L --> M["Actual Execution Results"]
    M --> B
    B --> N["Conversation & History"]
```

CYRA separates AI planning from local action execution.

The browser-based AI provides structured instructions, while the desktop application validates and executes supported operations locally.

The browser extension communicates through a token-authenticated loopback bridge at:

`http://127.0.0.1:47831`

The local bridge rejects unauthorized requests and does not provide a public remote-access endpoint.

---

## Download

The current public preview is **CYRA v0.2.0**.

| Package | Description | Download |
|---|---|---|
| MSI | Recommended Windows installer | [Download MSI](https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/releases/download/v0.2.0/CYRA-0.2.0-x64.msi) |
| MSIX | Signed Windows sideloading package | [Download MSIX](https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/releases/download/v0.2.0/CYRA-0.2.0-x64.msix) |
| CER | Public test-signing certificate | [Download Certificate](https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/releases/download/v0.2.0/CYRA-Publisher.cer) |

Both desktop installers include the self-contained Windows application and browser extension files.

Install only one desktop edition at a time because both use the same local bridge port.

---

## System Requirements

- Windows 11, 64-bit.
- Microsoft Edge.
- Internet access.
- An account or active session on at least one supported AI website.
- Appropriate permissions for the requested Windows operations.

The distributed desktop application is self-contained and does not normally require a separate .NET runtime installation.

---

## Installation

### Step 1 — Install CYRA

Download the MSI package from the Releases section and run the installer.

The MSI edition installs CYRA for the current Windows user and creates a Start menu shortcut.

### Step 2 — Install the Browser Extension

1. Launch CYRA.
2. Open the Connections page.
3. Locate the included extension folder.
4. Open Microsoft Edge.
5. Navigate to `edge://extensions`.
6. Enable Developer mode.
7. Select Load unpacked.
8. Select the CYRA extension directory.

The extension source is also available in:

`Project/outputs/NavaAgent/extension`

### Step 3 — Pair the Extension

1. Open CYRA's Connections page.
2. Copy the pairing code.
3. Open the CYRA browser extension.
4. Enter the pairing code.
5. Open and sign in to a supported AI website.
6. Assign a dedicated tab to the corresponding provider.
7. Test the connection from CYRA.

Use a dedicated AI conversation for CYRA tasks.

### Step 4 — Start Using CYRA

Open the Chat page and describe the task you want to accomplish.

Review your execution permissions and approval mode before starting.

### Alternative Installation — MSIX

The MSIX package is intended for sideloading.

It uses a local test-signing certificate that must be trusted before Windows App Installer accepts the package.

A local administrator must import the supplied public certificate into:

`Local Computer > Trusted People`

Verify the certificate and package integrity before trusting it.

CYRA is not currently distributed through the Microsoft Store.

For more information, see [INSTALL.md](./INSTALL.md).

---

## Example Requests

```text
List the largest files in my Downloads folder.
```

```text
Create a new project folder and organize its files.
```

```text
Check my Windows system information and summarize it.
```

```text
Open Notepad and write a short test document.
```

```text
Analyze the error from my previous PowerShell command.
```

```text
بررسی کن کدام برنامه‌ها در ویندوز در حال اجرا هستند.
```

CYRA evaluates the request, obtains a structured action plan, executes permitted operations, and processes the resulting output.

---

## Technology Stack

| Component | Technology |
|---|---|
| Desktop application | C# |
| Runtime | .NET 8 |
| User interface | WinUI 3 |
| Windows integration | Windows App SDK 1.8 |
| Desktop automation | Windows APIs and PowerShell |
| Browser extension | JavaScript, HTML, CSS |
| Extension architecture | Manifest V3 |
| Extension UI | Fluent-based components |
| Local communication | HTTP loopback bridge and JSON |
| Installer | WiX / MSI |
| App packaging | MSIX |
| Testing | .NET test runner and Node.js |

---

## Repository Structure

```text
CYRA-ai-Agent/
|
|-- banner.png
|-- README.md
|-- INSTALL.md
|-- SHA256SUMS.txt
|-- Test-results.txt
|-- MSIX-install-check.txt
|
|-- Installers/
|
`-- Project/
    |-- outputs/
    |   `-- NavaAgent/
    |       |-- src/
    |       |   |-- AgentEngine.cs
    |       |   |-- Bridge.cs
    |       |   |-- Desktop.cs
    |       |   |-- Models.cs
    |       |   |-- MainWindow.cs
    |       |   |-- Assets/
    |       |   `-- Ui/
    |       |
    |       |-- extension/
    |       |-- packaging/
    |       |-- tests/
    |       |-- Build.ps1
    |       `-- Test.ps1
    |
    `-- work/
```

Some internal directories and project identifiers retain the legacy NavaAgent name.

CYRA is the current public product name.

---

## Build From Source

Clone the repository:

```powershell
git clone https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent.git
cd CYRA-ai-Agent\Project\outputs\NavaAgent
```

Install the .NET 8 SDK and the required Windows development components.

Build the desktop application:

```powershell
.\Build.ps1
```

The build script publishes the self-contained Windows x64 application to the `app` directory by default.

### Run Tests

Node.js is required for the browser extension tests.

```powershell
.\Test.ps1
```

### Build Installation Packages

Packaging requires:

- .NET 8 SDK.
- WiX 7.
- Windows SDK.
- MakeAppx.
- SignTool.
- A suitable code-signing certificate.

```powershell
.\packaging\Package.ps1 -OutputDirectory C:\release\CYRA -SigningThumbprint YOUR_CERTIFICATE_THUMBPRINT
```

See the packaging documentation for additional options.

---

## Testing & Quality

The repository includes recorded test results for the current development build.

| Test Group | Recorded Result |
|---|---|
| Desktop application checks | 55 passed |
| Browser extension tests | 14 passed |
| Total | 69 passed |

The recorded checks cover:

- Structured response parsing.
- Invalid and stale response rejection.
- Unknown action rejection.
- Screenshot permissions and budgets.
- Provider routing eligibility.
- Provider cooldown behavior.
- PowerShell execution and cancellation.
- Desktop enumeration and screenshot capture.
- Bridge authentication.
- Execution result feedback.
- Verified local completion.
- Action approval policies.
- Error handling and conversation persistence.
- Browser tab validation.
- Draft preservation.
- Duplicate submission prevention.
- Response parsing and cancellation.

See [Test-results.txt](./Test-results.txt) for the recorded test output.

These results do not guarantee compatibility with every Windows configuration or live AI website session.

---

## Security & Privacy

CYRA is designed with configurable user control and local execution.

- Token-authenticated local browser bridge.
- Structured action validation.
- Configurable execution permissions.
- Optional action approval prompts.
- Screenshot sharing disabled by default.
- Screenshot and message limits.
- Local task history and execution logs.
- Rejection of stale and invalid responses.

Although desktop operations execute locally, prompts, relevant task context, execution results, and explicitly permitted screenshots may be transmitted to the selected AI website.

CYRA is not an offline AI model.

Never submit confidential information unless you understand the selected provider's privacy policies.

Always review sensitive actions. AI-generated commands may be incorrect or destructive.

---

## File Integrity

SHA-256 checksums are provided for the published installation packages and public certificate.

To verify the MSI package using PowerShell:

```powershell
Get-FileHash .\CYRA-0.2.0-x64.msi -Algorithm SHA256
```

Compare the result with:

[SHA256SUMS.txt](./SHA256SUMS.txt)

---

## Current Limitations

CYRA is currently in public preview.

- AI website changes may affect browser compatibility.
- Provider usage limits and account restrictions still apply.
- Visual automation depends on available screenshot permissions.
- Some Windows applications may restrict automated interaction.
- MSIX installation requires a trusted test certificate.
- The MSIX installation check recorded a certificate trust failure on the tested configuration.
- Live end-to-end compatibility across every provider is not guaranteed.

CYRA does not bypass AI provider restrictions or Windows security boundaries.

---

## Proposed Development Roadmap

- [ ] Improved provider adapter reliability.
- [ ] More advanced desktop understanding.
- [ ] Expanded automated testing.
- [ ] Improved installation experience.
- [ ] More robust task planning and error recovery.
- [ ] Additional provider integrations.
- [ ] Optional voice interaction.
- [ ] Expanded automation workflows.
- [ ] Further security and permission improvements.

---

## Feedback & Contributions

Bug reports, feature suggestions, compatibility reports, and constructive feedback are welcome.

When reporting an issue, please include:

- CYRA version.
- Windows version.
- Selected AI provider.
- Description of the issue.
- Steps to reproduce.
- Relevant logs with personal information removed.

[Open an Issue](https://github.com/Nima-Shaheswarzadeh/CYRA-ai-Agent/issues)

---

## Developer

**Nima Shaheswarzadeh**

[GitHub Profile](https://github.com/Nima-Shaheswarzadeh)

---

## Disclaimer

CYRA is an independent project and is not an official product of Microsoft, OpenAI, Google, or Anthropic.

All third-party names and trademarks belong to their respective owners.

Use CYRA responsibly, respect provider terms, and only automate systems and accounts you are authorized to control.

---

<p align="center">
  <img src="./Project/outputs/NavaAgent/src/Assets/cyra-128.png" width="80" alt="CYRA Icon">
</p>

<h2 align="center">CYRA</h2>

<p align="center">
  <strong>Beyond Chat. Into Action.</strong>
</p>

<p align="center">
  Built for a future where AI doesn't just answer.<br>
  It helps you accomplish.
</p>

<p align="center">
  If you believe in this vision, consider giving CYRA a star.
</p>
