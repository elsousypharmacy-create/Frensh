import subprocess,sys,json
src,spec,idsf,outdir=sys.argv[1:5]
S=json.load(open(spec));ids=json.load(open(idsf));assert len(S)==len(ids),(len(S),len(ids))
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
cuts=[0]+[(S[i][1]+S[i+1][0])/2 for i in range(len(S)-1)]+[dur]
for i,id in enumerate(ids):
    a,b=max(0,cuts[i]),cuts[i+1]
    subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{a:.3f}','-to',f'{b:.3f}','-i',src,'-af','apad=pad_dur=0.1','-ac','1','-b:a','64k',f'{outdir}/{id}.mp3'],check=True)
print('ok',len(ids))
