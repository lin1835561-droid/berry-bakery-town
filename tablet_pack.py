"""Package original PNGs as WebP for the tablet build. Cache is outside the source tree."""
import base64,hashlib,io
from pathlib import Path
from PIL import Image,ImageChops,ImageStat

def pack(path):
    raw=Path(path).read_bytes()
    cache=Path('../tablet-cache')
    cache.mkdir(exist_ok=True)
    target=cache/(hashlib.sha256(raw).hexdigest()+'-q94-v1.webp')
    if not target.exists():
        img=Image.open(io.BytesIO(raw)).convert('RGBA')
        out=io.BytesIO()
        img.save(out,'WEBP',quality=94,method=4,exact=True)
        encoded=out.getvalue()
        result=Image.open(io.BytesIO(encoded)).convert('RGBA')
        assert result.size==img.size
        assert ImageChops.difference(img.getchannel('A'),result.getchannel('A')).getbbox() is None
        bg=Image.new('RGBA',img.size,'#fff3dd')
        left=Image.alpha_composite(bg,img).convert('RGB')
        right=Image.alpha_composite(bg,result).convert('RGB')
        error=ImageStat.Stat(ImageChops.difference(left,right)).rms
        if max(error)>7:
            out=io.BytesIO()
            img.save(out,'WEBP',lossless=True,method=3,exact=True)
            encoded=out.getvalue()
            assert Image.open(io.BytesIO(encoded)).convert('RGBA').tobytes()==img.tobytes()
        target.write_bytes(encoded)
    data=target.read_bytes()
    if len(data)>=len(raw):
        return 'data:image/png;base64,'+base64.b64encode(raw).decode()
    return 'data:image/webp;base64,'+base64.b64encode(data).decode()

if __name__=='__main__':
    import re
    html=next(Path('../../outputs').glob('125-*.html')).read_bytes()
    hashes={hashlib.sha256(base64.b64decode(b)).digest() for b in re.findall(rb'data:image/png;base64,([a-zA-Z0-9+/=]+)',html)}
    for p in sorted(Path('assets').glob('*.png')):
        if hashlib.sha256(p.read_bytes()).digest() in hashes:pack(p)
    print('prepared',len(hashes))
