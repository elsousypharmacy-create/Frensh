import re,json,glob,sys
d={}
for f in sorted(glob.glob('a1/yt/res*.txt')):
    for l in open(f,encoding='utf-8'):
        p=l.strip().split('|')
        if len(p)==4 and re.fullmatch(r'[\w-]{11}',p[1]) and p[2].isdigit() and p[3].isdigit():
            s,e=int(p[2]),int(p[3])
            if e<=s: e=s+5
            d[int(p[0])]=[p[1],max(0,s-1),e+1]
open('a1/yt.js','w').write('window.YT_CLIPS='+json.dumps(d,separators=(',',':'))+';\n')
print(len(d),'clips')
