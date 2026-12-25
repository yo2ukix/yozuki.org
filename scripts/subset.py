"""Generate the small, redistributable display face from the local source TTF."""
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
text = profile["displayName"] + '“' + profile["quote"] + '”'
source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home()/".local/share/fonts/LXGWZhiSongCL.ttf"
font = TTFont(source, recalcTimestamp=False)
assert font["name"].getDebugName(1) == "LXGW ZhiSong CL"
options = subset.Options()
options.hinting = False
options.name_IDs += [13, 14]
builder = subset.Subsetter(options)
builder.populate(text=text)
builder.subset(font)
names = font["name"]
for key, value in {1:"Yozuki Display", 3:"Yozuki Display Subset Regular", 4:"Yozuki Display Regular", 6:"YozukiDisplay-Regular",13:"IPA Font License Agreement v1.0",14:"https://moji.or.jp/ipafont/license/"}.items():
    names.removeNames(nameID=key)
    names.setName(value,key,3,1,0x409)
font.flavor = "woff2"
dest = root/"public/fonts/yozuki-display.woff2"
font.save(dest)
assert set(TTFont(dest).getBestCmap()) == set(map(ord,text))
print(len(set(text)), "characters,", dest.stat().st_size, "bytes")
