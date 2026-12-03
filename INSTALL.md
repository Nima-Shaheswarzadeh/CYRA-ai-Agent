# CYRA 0.2.5 for Windows x64

Use one desktop option from [Installers](Installers/):

- **MSI:** Installs CYRA and adds a Start menu shortcut.
- **MSIX:** Opens in Windows App Installer. The package uses the included public local publisher certificate; Windows on the test PC does not currently trust it.
- **Windows x64 ZIP:** Extract all files into a folder, then run CYRA.exe. No installer is needed.

For the Edge extension, extract the separate CYRA-Edge-Extension ZIP. Open edge://extensions/ in Edge, then use Developer mode > Load unpacked and select the extracted folder containing manifest.json. Pair it using the code shown in CYRA.

[SHA256SUMS.txt](SHA256SUMS.txt) lists checksums for all five release files.
Source and developer tooling are kept in the CYRA-ai-Agent - Copy checkout.
