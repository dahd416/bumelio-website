"""Renderiza las imágenes Open Graph de execution/og/*.html a public/<nombre>.jpg.

Uso: python3 execution/render-og.py            (desde Website/, en macOS)
Necesita Google Chrome y `npm install` hecho (toma las fuentes de node_modules).
"""
import pathlib, subprocess, tempfile

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
root = pathlib.Path(__file__).resolve().parent.parent

for html in sorted((root / "execution/og").glob("*.html")):
    out = root / "public" / f"{html.stem}.jpg"
    with tempfile.TemporaryDirectory() as tmp:
        png = pathlib.Path(tmp) / "og.png"
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--allow-file-access-from-files", "--force-device-scale-factor=1",
                        "--virtual-time-budget=3000", "--window-size=1200,630",
                        f"--screenshot={png}", html.as_uri()],
                       check=True, capture_output=True)
        # ponytail: sips es de macOS; en Linux, cambiar por ImageMagick (`magick in.png -quality 88 out.jpg`).
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "88", str(png), "--out", str(out)],
                       check=True, capture_output=True)
    print(f"{html.name} -> {out.relative_to(root)}")
