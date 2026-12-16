"""Build the Resources downloads: logo suite (SVG + PNG), POD icon, colour values, fonts.

Run from the repo root:  python3 tools/build-downloads.py
Needs Google Chrome (headless) for the PNG renders and the colour-values PDF.
"""
import os, re, shutil, subprocess, tempfile, zipfile, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "downloads"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FONTS = pathlib.Path.home() / "Downloads/STK-Fonts/Bureau Serif/otf"

# Brand palette, from the Figma Colour / Palette frame.
PALETTE = [
    ("Paper",  "#F3F4F1"),
    ("Ink",    "#1D1D1F"),
    ("Sprout", "#D7EDA0"),
    ("Moss",   "#7D9D1E"),
    ("Forest", "#3E4E0F"),
]
LOGO_COLOURS = ["Ink", "Paper", "Forest", "Sprout"]  # the logo suite, per the brief
HEX = dict(PALETTE)


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def cmyk(h):
    """Straight RGB -> CMYK conversion. Not a print-profile match: check with the printer."""
    r, g, b = (v / 255 for v in rgb(h))
    k = 1 - max(r, g, b)
    if k >= 1:
        return (0, 0, 0, 100)
    c, m, y = ((1 - v - k) / (1 - k) for v in (r, g, b))
    return tuple(round(v * 100) for v in (c, m, y, k))


# Sources: symbol from the Elysium repo (packages/app/assets/Logos), lockup from the
# Figma guide (it carries the registered mark; the repo's inline lockup does not).
SYMBOL = (ROOT / "src-logos/POD_LOGO_ICON_BLACK.svg").read_text()
LOCKUP = (ROOT / "assets/figma/pod-lockup.svg").read_text()


def symbol_svg(hex_):
    return SYMBOL.replace('fill="#010101"', f'fill="{hex_}"')


def lockup_svg(hex_):
    s = LOCKUP.replace('fill="#1D1D1F"', f'fill="{hex_}"')
    s = s.replace('preserveAspectRatio="none" overflow="visible" style="display: block;" ', "")
    return s


def svg_size(s):
    w, h = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', s).groups()
    return float(w), float(h)


def render_png(svg, path, width):
    """Render an SVG to a transparent PNG `width` px wide with headless Chrome."""
    vw, vh = svg_size(svg)
    height = round(width * vh / vw)
    with tempfile.TemporaryDirectory() as tmp:
        html = pathlib.Path(tmp) / "r.html"
        html.write_text(
            "<!doctype html><style>html,body{margin:0;background:transparent}"
            "svg{display:block;width:100vw;height:100vh}</style>" + svg
        )
        subprocess.run([
            CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--default-background-color=00000000", "--force-device-scale-factor=1",
            f"--window-size={width},{height}", f"--screenshot={path}", html.as_uri(),
        ], check=True, capture_output=True)


def zip_dir(src, dst):
    with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(src.rglob("*")):
            if p.is_file():
                z.write(p, p.relative_to(src.parent))


def main():
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        svg_dir, png_dir = tmp / "POD-logo-suite-SVG", tmp / "POD-logo-suite-PNG"
        svg_dir.mkdir(); png_dir.mkdir()
        for name in LOGO_COLOURS:
            for kind, make, png_w in (("symbol", symbol_svg, 1000), ("lockup", lockup_svg, 2400)):
                s = make(HEX[name])
                base = f"POD-{kind}-{name.lower()}"
                (svg_dir / f"{base}.svg").write_text(s)
                render_png(s, png_dir / f"{base}.png", png_w)
        zip_dir(svg_dir, OUT / "POD-logo-suite-SVG.zip")
        zip_dir(png_dir, OUT / "POD-logo-suite-PNG.zip")

        # Colour values: a one-page PDF with HEX, RGB and CMYK.
        rows = "".join(
            f"<tr><td><i style='background:{h}'></i>{n}</td><td>{h}</td>"
            f"<td>{' '.join(map(str, rgb(h)))}</td><td>{' '.join(map(str, cmyk(h)))}</td></tr>"
            for n, h in PALETTE
        )
        page = tmp / "colours.html"
        page.write_text(f"""<!doctype html><meta charset=utf-8><style>
@page{{size:A4;margin:24mm}} body{{font:11pt/1.5 Inter,Helvetica,Arial,sans-serif;color:#1D1D1F}}
h1{{font-weight:500;font-size:22pt;margin:0 0 4mm}} p{{color:#6B6C68;margin:0 0 10mm}}
table{{border-collapse:collapse;width:100%}} th,td{{text-align:left;padding:4mm 0;border-top:1px solid #E2E3DF}}
th{{font-weight:500}} i{{display:inline-block;width:8mm;height:8mm;border-radius:2mm;vertical-align:middle;margin-right:4mm;border:1px solid #E2E3DF}}
small{{display:block;margin-top:10mm;color:#6B6C68}}</style>
<h1>POD colour values</h1><p>Paper and Ink do most of the work. Sprout, Moss and Forest give the brand its voice.</p>
<table><tr><th>Colour</th><th>HEX</th><th>RGB</th><th>CMYK</th></tr>{rows}</table>
<small>CMYK values are a straight conversion from RGB. Check them against a printed proof before a print run.</small>""")
        subprocess.run([
            CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
            f"--print-to-pdf={OUT / 'POD-colour-values.pdf'}", page.as_uri(),
        ], check=True, capture_output=True)

    (OUT / "POD-icon.svg").write_text(symbol_svg(HEX["Ink"]))

    font_dir = pathlib.Path(tempfile.mkdtemp()) / "STK-Bureau-Serif-OTF"
    shutil.copytree(FONTS, font_dir)
    zip_dir(font_dir, OUT / "STK-Bureau-Serif-OTF.zip")
    shutil.rmtree(font_dir.parent)

    for n, h in PALETTE:
        print(f"{n:7} {h}  RGB {rgb(h)}  CMYK {cmyk(h)}")
    for p in sorted(OUT.iterdir()):
        print(f"{p.stat().st_size:>9}  {p.name}")


if __name__ == "__main__":
    main()
