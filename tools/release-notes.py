# Prints the CHANGELOG section for one version, plus download instructions.
import re, sys
v = sys.argv[1]
s = open("CHANGELOG.md", encoding="utf-8").read()
m = re.search(r"## " + re.escape(v) + r"\b.*?\n(.*?)(?=\n## |\Z)", s, re.S)
print(m.group(1).strip() if m else f"Wayhallow {v}")
print(f"""
## Downloads

| System | File |
|---|---|
| macOS (Apple Silicon: M1 or later) | `Wayhallow-{v}-Mac-Apple-Silicon.pkg` |
| macOS (Intel) | `Wayhallow-{v}-Mac-Intel.pkg` |
| Windows 10/11 (64-bit) | `Wayhallow-{v}-Windows-x64.zip`: unzip, then run `Wayhallow.exe` |
| Linux (64-bit) | `Wayhallow-{v}-Linux-x64.tar.gz`: extract, then run `./wayhallow` |

**Free edition** (the Stillwood and the Amber Downs, up to level 10; installs alongside the full game with its own save): `Wayhallow-Free-{v}-Mac-Apple-Silicon.pkg`, `Wayhallow-Free-{v}-Mac-Intel.pkg`, `Wayhallow-Free-{v}-Windows-x64.zip` (run `Wayhallow Free.exe`), `Wayhallow-Free-{v}-Linux-x64.tar.gz` (run `./wayhallow-free`).

These builds are not signed by a registered developer. On macOS, right-click the installer and choose **Open**. On Windows, choose **More info → Run anyway** if SmartScreen appears. Checksums are in `SHA256SUMS.txt`.""")
