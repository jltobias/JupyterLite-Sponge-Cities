"""Build the Sponge Cities Python lab from the notebook and the current atlas."""

import json
import shutil
import subprocess
import sys
import tempfile
from importlib.metadata import distribution
from pathlib import Path

from export_stops import write_csv


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site" / "lite"
NOTEBOOK = "sponge-cities.ipynb"


def build():
    kernel = distribution("jupyterlite-pyodide-kernel")
    # Find Pyodide for both user and environment installs and register it once.
    manifest = next(kernel.locate_file(path).resolve() for path in kernel.files
                    if path.as_posix().endswith("/pyodide-kernel-extension/package.json"))
    extensions = json.dumps([manifest.parent.as_posix()])

    with tempfile.TemporaryDirectory(prefix="sponge-cities-lite-") as directory:
        work = Path(directory)
        contents = work / "content"
        write_csv(contents / "stops.csv")
        shutil.copy2(ROOT / "notebooks" / NOTEBOOK, contents)
        config = {"jupyter-config-data": {
            "appName": "Sponge Cities Lab",
            "contentsStorageName": "sponge-cities-contents",
            "settingsStorageName": "sponge-cities-settings",
        }}
        (work / "jupyter-lite.json").write_text(json.dumps(config), encoding="utf-8")
        subprocess.run([
            sys.executable, "-m", "jupyterlite_core", "build",
            "--lite-dir", str(work), "--contents", str(contents),
            "--output-dir", str(SITE), "--apps", "lab", "--ignore-sys-prefix",
            "--disable-addons", "jupyterlite-xeus",
            "--LiteBuildConfig.federated_extensions=" + extensions,
        ], cwd=work, check=True)

    settings = json.loads((SITE / "jupyter-lite.json").read_text(encoding="utf-8"))
    plugins = settings["jupyter-config-data"]["federated_extensions"]
    if not any(item["name"] == "@jupyterlite/pyodide-kernel-extension" for item in plugins):
        raise RuntimeError("JupyterLite did not include the Pyodide kernel.")
    for artifact in ("lab/index.html", "files/" + NOTEBOOK, "files/stops.csv", "service-worker.js"):
        if not (SITE / artifact).is_file():
            raise RuntimeError(f"JupyterLite did not build {artifact}.")


if __name__ == "__main__":
    build()
