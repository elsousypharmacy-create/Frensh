import subprocess,sys,os,json
src,spec,outdir,start_id=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
S=json.load(open(spec))  # list of [start,end]
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
cuts=[0]+[(S[i][1]+S[i+1][0])/2 for i in range(len(S)-1)]+[dur]
os.makedirs(outdir,exist_ok=True)
for i in range(len(S)):
    a,b=cuts[i],cuts[i+1]
    subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{a:.3f}','-to',f'{b:.3f}','-i',src,'-af','apad=pad_dur=0.1','-ac','1','-b:a','64k',f'{outdir}/{start_id+i}.mp3'],check=True)
print('ok',len(S))
