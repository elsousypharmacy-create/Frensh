import re,subprocess,json,sys,statistics as S,os
src=sys.argv[1];cands=sys.argv[2].split(',')
starts={}
acc=0
for i in range(15):
    t=f'{i:02d}';n=len([x for x in open(f'/home/claude/audio_raw/t{t}.txt',encoding='utf-8').read().split('\n') if x.strip()]);starts[t]=(acc,n);acc+=n
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
def spans_for(db,mind):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af',f'silencedetect=noise={db}dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
    s=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];e=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    if len(e)<len(s):e.append(dur)
    M=[]
    for a,b in zip(s,e):
        if M and a-M[-1][1]<0.05:M[-1]=(M[-1][0],b)
        else:M.append((a,b))
    inner=[(a,b) for a,b in M if a>0.05 and b<dur-0.05]
    lead=M[0][1] if M and M[0][0]<=0.05 else 0
    end=M[-1][0] if M and M[-1][1]>=dur-0.05 else dur
    return inner,lead,end
best=None
for t in cands:
    n=starts[t][1]
    L=[len(re.sub(r'\W','',x)) for x in open(f'/home/claude/audio_raw/t{t}.txt',encoding='utf-8').read().split('\n') if x.strip()]
    inner,lead,end=spans_for(-36,0.2)
    big=sorted(sorted(inner,key=lambda x:x[1]-x[0],reverse=True)[:n-1])
    if len(big)<n-1: continue
    sp=[];st=lead
    for a,b in big: sp.append([st,a]);st=b
    sp.append([st,end])
    d=[b-a for a,b in sp];r=S.correlation(d,L)
    gap=sorted([b-a for a,b in inner],reverse=True)
    print(t,'corr',round(r,3),'nth gap',round(gap[n-2],2),'next',round(gap[n-1],2) if len(gap)>=n else None)
    if best is None or r>best[0]:best=(r,t,sp)
r,t,sp=best
json.dump(sp,open(f'/home/claude/audio_raw/t{t}.json','w'))
os.replace(src,f'/home/claude/audio_raw/t{t}.mp3') if False else subprocess.run(['cp',src,f'/home/claude/audio_raw/t{t}.mp3'])
subprocess.run(['python3','/home/claude/cut.py',f'/home/claude/audio_raw/t{t}.mp3',f'/home/claude/audio_raw/t{t}.json','/home/claude/frensh/a1/audio',str(starts[t][0])],check=True)
print('TOPIC',int(t))
