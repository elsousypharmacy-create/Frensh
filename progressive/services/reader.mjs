// Streams the published source documents and individual audio tracks for the course reader.
const appOrigin='https://elsousypharmacy-create.github.io';
const books={
 c:'https://dn790000.ca.archive.org/0/items/CommunicationProgressiveDuFrancaisNiveauDebutant/Communication_progressive_du_francais_niveau_debutant.pdf',
 v:'https://staff.tiiame.uz/storage/users/92/books/IhaMXpCagsqGsHHgqp3KSFHX6ggcs4q80fhVqa8m.pdf'
};
const archives={v:'9782090382181/assets/tout-laudio-zip-27/download',g:'9782090362565/assets/tout-laudio-zip-37/download'};
import {tracks} from './tracks.mjs';
export default {async fetch(request){
 const path=new URL(request.url).pathname;
 const headers=new Headers({'Access-Control-Allow-Origin':appOrigin,'Access-Control-Allow-Methods':'GET, HEAD, OPTIONS','Access-Control-Allow-Headers':'Range','Access-Control-Expose-Headers':'Content-Range, Content-Length, Accept-Ranges'});
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers});
 try{
  const audio=path.match(/^\/audio\/([gv])\/(\d+)$/);
  if(audio){
   const [offset,size,method]=tracks[audio[1]][Number(audio[2])-1]||[];
   if(!size)return new Response(null,{status:404,headers});
   const upstream=await fetch('https://progressive.cle-international.com/'+archives[audio[1]],{headers:{Range:'bytes='+offset+'-'+(offset+size-1)}});
   if(upstream.status!==206||!upstream.headers.get('content-range')?.startsWith('bytes '+offset+'-'))throw Error('Audio range unavailable');
   let stream=upstream.body;
   if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
   headers.set('Content-Type','audio/mpeg');headers.set('Cache-Control','private, max-age=604800');
   return new Response(request.method==='HEAD'?null:stream,{headers});
  }
  const key=path.split('/')[2];let url;
  if(path==='/book/c'||path==='/book/v')url=books[key];
  if(!url)return new Response(null,{status:404,headers});
  const range=request.headers.get('range');if(range&&!/^bytes=\d+-\d*$/.test(range))return new Response(null,{status:416,headers});
  const res=await fetch(url,{method:request.method,headers:range?{Range:range}:{}});
  if(!res.ok||!res.headers.get('content-type')?.toLowerCase().includes('pdf'))throw Error('Source status '+res.status+'; type '+(res.headers.get('content-type')||'unknown'));
  for(const name of ['content-range','content-length','accept-ranges'])if(res.headers.has(name))headers.set(name,res.headers.get(name));
  headers.set('Content-Type','application/pdf');headers.set('Cache-Control','private, max-age=86400');
  return new Response(res.body,{status:res.status,headers});
 }catch{return new Response('Source temporarily unavailable',{status:502,headers});}
}};
