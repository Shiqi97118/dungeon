"""Optional. Pass the path to NotoSerifSC-VF.ttf after installing fonttools and brotli."""
from pathlib import Path
from sys import argv

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
letters = ''.join(p.read_text(encoding='utf-8') for p in sorted((root / 'src').rglob('*.ts*')))
letters += ''.join(chr(i) for i in range(32, 127))
# The title uses a heavier cut than the story.
for name, text, weight in [('HarborMin', letters, 620), ('HarborDisplay', '灰港', 880)]:
    face = TTFont(argv[1], recalcTimestamp=False)
    missing = {c for c in text if '\u4e00' <= c <= '\u9fff' and ord(c) not in face.getBestCmap()}
    if missing:
        raise ValueError(missing)
    tool = subset.Subsetter()
    tool.populate(text=text)
    tool.subset(face)
    instantiateVariableFont(face, {'wght': weight}, inplace=True)
    for rec in face['name'].names:
        if rec.nameID in (1, 3, 4, 6, 16):
            rec.string = name.encode(rec.getEncoding())
    face.flavor = 'woff2'
    out = root / 'src/theatre' / (name + '.woff2')
    face.save(out)
    print(out.name, len(face.getBestCmap()), out.stat().st_size)
