import re,subprocess,json,sys,statistics as S
src,textf,idsf=sys.argv[1:4]
L=[x for x in open(textf,encoding='utf-8').read().split('\n') if x.strip()];ids=json.load(open(idsf));n=len(L);assert n==len(ids),(n,len(ids))
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
o=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-36dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
s=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];e=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
if len(e)<len(s):e.append(dur)
M=[]
for a,b in zip(s,e):
    if M and a-M[-1][1]<0.05:M[-1]=(M[-1][0],b)
    else:M.append((a,b))
inner=[(a,b) for a,b in M if a>0.05 and b<dur-0.05]
lead=M[0][1] if M and M[0][0]<=0.05 else 0
end=M[-1][0] if M and M[-1][1]>=dur-0.05 else dur
gaps=sorted([b-a for a,b in inner],reverse=True)
big=sorted(sorted(inner,key=lambda x:x[1]-x[0],reverse=True)[:n-1])
sp=[];st=lead
for a,b in big: sp.append([st,a]);st=b
sp.append([st,end])
d=[b-a for a,b in sp];W=[len(re.sub(r'\W','',x)) for x in L]
print('dur',round(dur,1),'n',n,'corr',round(S.correlation(d,W),3),'gap n-1',round(gaps[n-2],2),'gap n',round(gaps[n-1],2) if len(gaps)>=n else None)
# flag outliers: ratio duration per char
r=[x/w for x,w in zip(d,W)];med=S.median(r)
for i,(x,w) in enumerate(zip(d,W)):
    if r[i]>med*1.8 or r[i]<med*0.5: print('  suspicious',i,round(x,2),L[i])
json.dump(sp,open(src+'.json','w'))
