# CYRA installation packages

CYRA targets Windows 11 x64. Both installers include the self-contained desktop application and the Edge extension files. Install one desktop edition at a time because both use the same local bridge port.

- MSI installs CYRA for the current Windows user and adds a Start menu shortcut.
- MSIX opens in Windows App Installer and uses a local test signing certificate. A local administrator must import CYRA-Publisher.cer into Local Computer > Trusted People before App Installer accepts it. The package is for sideloading and has not been published in Microsoft Store.
- To set up Edge, open edge://extensions, enable Developer mode and choose Load unpacked. Select the extension directory under Project/outputs/NavaAgent in the delivery folder. Pair it with the code shown in CYRA's Connections page.

## Build the installers

Use PowerShell on Windows with .NET 8, WiX 7 on PATH, and a Windows SDK with MakeAppx and SignTool. Use a code-signing certificate with a private key in CurrentUser/My.

```powershell
.\packaging\Package.ps1 -OutputDirectory C:\release\CYRA -SigningThumbprint YOUR_CERTIFICATE_THUMBPRINT
```

Use -SdkBin if your SDK tools are installed in a different directory. The script exports only the public signing certificate.
