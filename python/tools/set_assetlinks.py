"""Write .well-known/assetlinks.json for the Android (Trusted Web Activity) app.

Android reads https://deepthi0809.github.io/.well-known/assetlinks.json to check that
the Play Store app and the website belong together. If this file is wrong, the app
shows a browser address bar at the top.

Ways to run it (from the project folder, in the VS Code terminal):

    py python/tools/set_assetlinks.py
        Asks you for the package ID and the SHA-256 fingerprint(s).

    py python/tools/set_assetlinks.py --zip "C:/Users/you/Downloads/Arrow Escape.zip"
        Reads them from the assetlinks.json inside PWABuilder's download zip.

    py python/tools/set_assetlinks.py --json "C:/path/to/assetlinks.json"
        Same, from an assetlinks.json file you already unzipped.

    py python/tools/set_assetlinks.py --add-fingerprint AA:BB:...
        Adds one more fingerprint (e.g. the Play Console "App signing key") to the
        file that is already there, keeping the package ID and existing fingerprints.

Only the Python standard library is used: no pip install needed.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TARGET = ROOT / ".well-known" / "assetlinks.json"

# 32 pairs of hex digits separated by colons, e.g. "14:6D:E9:...:A1"
FINGERPRINT_RE = re.compile(r"^[0-9A-F]{2}(?::[0-9A-F]{2}){31}$")
# Android application ID: at least two dot-separated parts, each starting with a letter
PACKAGE_RE = re.compile(r"^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$")
PLACEHOLDER = "REPLACE_WITH"


class InputError(ValueError):
    """A value the user gave is not in the expected format."""


def normalise_fingerprint(raw: str) -> str:
    """Upper-case and trim a fingerprint, then check it is 32 colon-separated hex pairs."""
    fp = raw.strip().upper()
    if not FINGERPRINT_RE.match(fp):
        pairs = fp.split(":") if fp else []
        raise InputError(
            f"Not a valid SHA-256 fingerprint: {raw.strip()!r}\n"
            f"  Expected 32 pairs of hex digits (0-9, A-F) separated by colons, e.g. "
            f"14:6D:E9:83:...:A1 (95 characters). Got {len(pairs)} part(s), {len(fp)} characters."
        )
    return fp


def check_package(raw: str) -> str:
    pkg = raw.strip()
    if not PACKAGE_RE.match(pkg):
        raise InputError(
            f"Not a valid package ID: {raw.strip()!r}\n"
            "  Expected something like com.deepthi.arrowescape: at least two parts separated by "
            "dots, each starting with a letter, using only letters, digits and _."
        )
    return pkg


def build(package: str, fingerprints: list[str]) -> list[dict]:
    if not fingerprints:
        raise InputError("At least one SHA-256 fingerprint is needed.")
    unique: list[str] = []
    for fp in fingerprints:
        fp = normalise_fingerprint(fp)
        if fp not in unique:
            unique.append(fp)
    return [{
        "relation": ["delegate_permission/common.handle_all_urls"],
        "target": {
            "namespace": "android_app",
            "package_name": check_package(package),
            "sha256_cert_fingerprints": unique,
        },
    }]


def extract(data: object) -> tuple[str, list[str]]:
    """Pull (package, fingerprints) out of a parsed assetlinks.json."""
    try:
        entry = next(e for e in data if e.get("target", {}).get("namespace") == "android_app")  # type: ignore[union-attr]
        target = entry["target"]
        return target["package_name"], list(target["sha256_cert_fingerprints"])
    except (StopIteration, KeyError, TypeError, AttributeError) as exc:
        raise InputError("That assetlinks.json does not contain an android_app entry.") from exc


def read_json_file(path: Path) -> tuple[str, list[str]]:
    try:
        return extract(json.loads(path.read_text(encoding="utf-8-sig")))
    except json.JSONDecodeError as exc:
        raise InputError(f"{path} is not valid JSON: {exc}") from exc


def read_zip(path: Path) -> tuple[str, list[str]]:
    try:
        with zipfile.ZipFile(path) as zf:
            names = [n for n in zf.namelist() if n.lower().endswith("assetlinks.json")]
            if not names:
                raise InputError(f"No assetlinks.json found inside {path.name}.")
            return extract(json.loads(zf.read(names[0]).decode("utf-8-sig")))
    except zipfile.BadZipFile as exc:
        raise InputError(f"{path} is not a zip file.") from exc


def current_file() -> tuple[str, list[str]] | None:
    """The package and fingerprints already in .well-known/assetlinks.json (None if placeholders)."""
    if not TARGET.exists():
        return None
    try:
        pkg, fps = read_json_file(TARGET)
    except InputError:
        return None
    if PLACEHOLDER in pkg or any(PLACEHOLDER in f for f in fps):
        return None
    return pkg, fps


def ask(prompt: str, check) -> str:
    while True:
        try:
            return check(input(prompt))
        except InputError as err:
            print(f"  ✗ {err}\n")
        except EOFError:
            sys.exit("\nCancelled.")


def write(doc: list[dict]) -> None:
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
    target = doc[0]["target"]
    print(f"\n✓ Wrote {TARGET.relative_to(ROOT)}")
    print(f"  package_name: {target['package_name']}")
    for fp in target["sha256_cert_fingerprints"]:
        print(f"  fingerprint:  {fp}")
    print("\nNext: Commit + Sync Changes in VS Code, wait a minute, then open")
    print("  https://deepthi0809.github.io/.well-known/assetlinks.json")
    print("and check it shows exactly these values.")


def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdout, sys.stderr):  # ✓/✗ must not crash an old Windows console
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description="Write .well-known/assetlinks.json for the Android app.")
    src = parser.add_mutually_exclusive_group()
    src.add_argument("--zip", type=Path, help="PWABuilder download zip")
    src.add_argument("--json", type=Path, help="an assetlinks.json file (e.g. unzipped from PWABuilder)")
    src.add_argument("--add-fingerprint", metavar="FP", help="add one fingerprint to the existing file")
    parser.add_argument("--package", help="package ID, e.g. com.deepthi.arrowescape")
    parser.add_argument("--fingerprint", action="append", default=[], metavar="FP",
                        help="SHA-256 fingerprint (can be given more than once)")
    parser.add_argument("--replace", action="store_true",
                        help="drop fingerprints already in the file instead of keeping them")
    args = parser.parse_args(argv)

    try:
        existing = current_file()

        if args.add_fingerprint:
            if not existing:
                raise InputError("There is no finished assetlinks.json yet. Run the script without "
                                 "--add-fingerprint first.")
            write(build(existing[0], existing[1] + [args.add_fingerprint]))
            return 0

        if args.zip or args.json:
            path = args.zip or args.json
            if not path.exists():
                raise InputError(f"File not found: {path}")
            package, fps = read_zip(path) if args.zip else read_json_file(path)
            print(f"Read package {package!r} and {len(fps)} fingerprint(s) from {path.name}.")
        elif args.package or args.fingerprint:
            package, fps = args.package or "", list(args.fingerprint)
            if not package:
                raise InputError("--package is required together with --fingerprint.")
        else:
            print("Enter the values PWABuilder shows you (Package ID, and the SHA-256 fingerprint")
            print("from its assetlinks.json or signing-key-info.txt).\n")
            package = ask("Package ID (e.g. com.deepthi.arrowescape): ", check_package)
            fps = [ask("SHA-256 fingerprint: ", normalise_fingerprint)]
            while True:
                more = input("Another fingerprint? (e.g. Play Console App signing key) Paste it, or press Enter to finish: ").strip()
                if not more:
                    break
                try:
                    fps.append(normalise_fingerprint(more))
                except InputError as err:
                    print(f"  ✗ {err}\n")

        # keep fingerprints that are already there for the same app (e.g. the Play signing key)
        if existing and not args.replace and existing[0] == package.strip():
            fps = existing[1] + fps
        write(build(package, fps))
        return 0
    except InputError as err:
        print(f"✗ {err}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
