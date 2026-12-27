"""Build the OFL display subsets. See README for source files."""
import json
import subprocess
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
profile = json.loads(subprocess.check_output([
    "node", "--experimental-strip-types", "--input-type=module", "-e",
    'import {profile} from "./src/profile.ts"; console.log(JSON.stringify(profile))'
], cwd=root))

def build(source, text, family, style):
    font = TTFont(source, recalcTimestamp=False)
    missing = set(map(ord, text)) - font.getBestCmap().keys()
    if missing:
        raise ValueError(f"{source} 缺少字符 {''.join(map(chr, sorted(missing)))}")
    options = subset.Options()
    options.hinting = False
    options.name_IDs += [13, 14]
    builder = subset.Subsetter(options)
    builder.populate(text=text)
    builder.subset(font)

    # Give the modified faces independent names, including the CFF names.
    full = f"{family} {style}"
    ps = family.replace(" ", "") + "-" + style
    names = font["name"]
    for key, value in {1: family, 2: style, 3: ps, 4: full, 6: ps}.items():
        names.removeNames(nameID=key)
        names.setName(value, key, 3, 1, 0x409)
    if "CFF " in font:
        cff = font["CFF "].cff
        cff.fontNames[0] = ps
        top = cff.topDictIndex[0]
        top.FamilyName, top.FullName = family, full
        for i, fd in enumerate(getattr(top, "FDArray", [])):
            fd.FontName = f"{ps}-{i}"
    font.flavor = "woff2"
    dest = root / "public/fonts" / (family.lower().replace(" ", "-") + ".woff2")
    font.save(dest)
    assert set(TTFont(dest).getBestCmap()) == set(map(ord, text))
    print(dest.name, len(set(text)), "characters,", dest.stat().st_size, "bytes")


build(sys.argv[1], profile["displayName"], "Yozuki Name", "Medium")
build(sys.argv[2], '“' + profile["quote"] + '”', "Yozuki Quote", "Regular")
lines = (root / "src/quotes.txt").read_text(encoding="utf-8").splitlines()
footer = "".join(line.strip().replace("\\n", "") for line in lines if not line.strip().startswith("#"))
if footer:
    build(sys.argv[2], footer, "Yozuki Footer", "Regular")
