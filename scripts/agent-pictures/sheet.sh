#!/bin/bash
# usage: sheet.sh <sheet number, 1-based> [first item index, 0-based] [count]
# Makes one robot sheet from spec.py, slices it and saves each picture as a CDN pointer straight away.
set -e
cd "$(dirname "$0")/../.."
n=$1; start=${2:-$(( (n-1)*16 ))}; count=${3:-16}
mkdir -p /tmp/av/out
if [ ! -f /tmp/kora.png ]; then
  u=$(python3 -c "import json;print(json.load(open('src/assets/avatars/kora.webp.asset.json'))['url'])")
  curl -s -o /tmp/av/kora.$n.webp "http://localhost:8080$u"
  python3 -c "from PIL import Image; Image.open('/tmp/av/kora.$n.webp').convert('RGB').save('/tmp/av/kora.$n.png')"; mv /tmp/av/kora.$n.png /tmp/kora.png
fi
read g tiles < <(python3 - "$start" "$count" <<'PY'
import sys,math; sys.path.insert(0,'scripts/agent-pictures'); from spec import S
a,c=int(sys.argv[1]),int(sys.argv[2]); part=S[a:a+c]; n=math.ceil(math.sqrt(len(part)))
print(f"{n}x{n}", '; '.join(f'{i+1}) {s[5]}' for i,s in enumerate(part)))
PY
)
lovable image generate --image /tmp/kora.png --aspect-ratio 1:1 --out /tmp/av/grid$n.png --prompt "Create a brand-new image: a perfectly even ${g} grid of separate square tiles, all the same size, edge to edge, with no borders, no gap lines and no text. Each tile shows ONE cute friendly 3D-rendered robot mascot, bust portrait, centred with margin inside its tile, in exactly the style of the reference image: glossy white rounded head, dark glass face screen with glowing blue smiling eyes and mouth, royal blue body with pumpkin orange accents, soft studio lighting, flat very dark navy background (#0f1724) identical in every tile. Each robot clearly shows its job through its outfit and the large, easy-to-recognise work object it holds, so anyone can tell the trade at a glance. Every robot has a different head shape, body and accessory so no two look alike. Palette: royal blue, dodger blue, white, pumpkin orange, dark navy; props keep their natural colours. No letters, numbers, words or logos anywhere. Tiles in reading order, left to right, top to bottom: $tiles"
python3 - "$n" "$start" "$count" <<'PY'
import sys,math; sys.path.insert(0,'scripts/agent-pictures'); from spec import S,aid
from PIL import Image
n,a,c=map(int,sys.argv[1:]); part=S[a:a+c]; k=math.ceil(math.sqrt(len(part)))
im=Image.open(f'/tmp/av/grid{n}.png').convert('RGB'); w=im.size[0]/k
for i,s in enumerate(part):
    r,cl=divmod(i,k)
    im.crop((round(cl*w),round(r*w),round((cl+1)*w),round((r+1)*w))).resize((320,320),Image.LANCZOS).save(f'/tmp/av/out/{aid(s[0])}.webp','WEBP',quality=82,method=6)
    print(aid(s[0]))
PY
python3 - "$start" "$count" <<'PY' | while read id; do lovable-assets create --file /tmp/av/out/$id.webp --filename $id.webp > /tmp/av/out/$id.json && mv /tmp/av/out/$id.json src/assets/avatars/$id.webp.asset.json || echo "FAIL $id"; done
import sys; sys.path.insert(0,'scripts/agent-pictures'); from spec import S,aid
a,c=int(sys.argv[1]),int(sys.argv[2])
for s in S[a:a+c]: print(aid(s[0]))
PY
echo "sheet $n saved"
