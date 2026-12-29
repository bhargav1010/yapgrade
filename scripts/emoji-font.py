# Cuts the Noto Emoji font (455 KB) down to the icons this app uses, in two files in app/fonts:
#   icons-first.woff2  what you see when you open the home screen
#   icons-more.woff2   the rest. The browser fetches it only when one of those icons is needed.
# It also writes app/fonts/icons.css, which tells the browser what is in which file.
# Run it after you add or move an icon:  python3 scripts/emoji-font.py      (needs: pip3 install fonttools brotli)
# Only check, change nothing:            python3 scripts/emoji-font.py --check
import json
import re
import subprocess
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent
fonts = root / "app/fonts"
whole = root / "node_modules/@fontsource/noto-emoji/files/noto-emoji-emoji-400-normal.woff2"
JOIN, STYLE = 0x200D, 0xFE0F  # characters that join emoji together, or pick a style. Both files need them.
FIRST = 80  # a few more topics than HomeExplorer draws at first (STEP)

known = set(TTFont(whole).getBestCmap())
text = "".join(p.read_text() for folder in ("lib", "components") for p in (root / folder).rglob("*.ts*"))
used = {ord(c) for c in text if ord(c) > 0x7F and ord(c) in known} - {JOIN, STYLE}

if "--check" in sys.argv:
    have = set().union(*(TTFont(fonts / f"icons-{n}.woff2").getBestCmap() for n in ("first", "more")))
    missing = used - have
    print("Missing:", " ".join(map(chr, sorted(missing))) if missing else "nothing", f"({len(used)} icons in use)")
    sys.exit(bool(missing))

code = f"""import {{ TOPICS }} from "./lib/topics"; import {{ LANGUAGE_IDS }} from "./lib/languages"; import {{ lessonsFor }} from "./lib/lessons";
console.log(JSON.stringify([...TOPICS.slice(0, {FIRST}).map((t) => t.icon ?? ""), ...LANGUAGE_IDS.flatMap((l) => lessonsFor(l).map((x) => x.icon))]))"""
out = subprocess.run(["npx", "tsx", "-e", code], cwd=root, capture_output=True, text=True, check=True).stdout
ways = "".join(re.findall(r'icon: "([^"]+)"', (root / "components/WaysToPractise.tsx").read_text()))  # the first cards of Improve
first = {ord(c) for icon in [*json.loads(out), ways] for c in icon} & used

# An icon made of several emoji only works when all its parts are in one file.
joined = [{ord(c) for c in m} & used for m in re.findall(r"[^\s\u200d]\ufe0f?(?:\u200d[^\s\u200d]\ufe0f?)+", text) if ord(m[0]) in used]
for parts in joined:
    if parts & first:
        first |= parts

css = "/* Made by scripts/emoji-font.py. Do not edit it by hand. */\n"
for name, icons in (("first", first), ("more", used - first)):
    options = subset.Options(flavor="woff2", layout_features=["*"] if joined else [])
    font = subset.load_font(str(whole), options)
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=icons | {JOIN, STYLE})
    cutter.subset(font)
    subset.save_font(font, str(fonts / f"icons-{name}.woff2"), options)
    codes = ", ".join(f"U+{c:X}" for c in sorted(icons | ({JOIN, STYLE} if name == "first" else set())))
    css += f'@font-face {{ font-family: "Noto Emoji"; font-display: swap; src: url("./icons-{name}.woff2") format("woff2"); unicode-range: {codes}; }}\n'
    print(name, len(icons), "icons,", (fonts / f"icons-{name}.woff2").stat().st_size // 1024, "KB")
(fonts / "icons.css").write_text(css)
print("joined icons:", len(joined))
