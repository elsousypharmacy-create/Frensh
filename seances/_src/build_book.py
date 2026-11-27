"""Build the séance apps (dark 'Pas de Sousi' style, one swipeable slide per topic)
from web/src/seance-N.txt  ->  web/book/seance-N.html  (+ index.html, elevenlabs lists).
Audio: web/book/audio/<id>.mp3 if present, else device fr-FR voice.
"""
import html, re, json, hashlib, pathlib

ROOT = pathlib.Path(__file__).parent
SRC, OUT = ROOT / "src", ROOT / "book"
AUDIO = OUT / "audio"
LATIN = re.compile(r"([A-Za-zÀ-ÿŒœ][A-Za-zÀ-ÿŒœ0-9'’\-\s,.!?;:]*[A-Za-zÀ-ÿŒœ0-9.!?])|([A-Za-zÀ-ÿŒœ])")
lines_fr, seen = [], {}
PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>'


def say_text(s):
    s = s.replace("[", "").replace("]", "")
    s = s.replace("←", ",").replace("→", ",").replace(" · ", ", ").replace("___", "")
    return re.sub(r"\s+", " ", s).strip(" ,")


def sid(text, voice=True):
    t = say_text(text)
    if not t:
        return None, ""
    i = hashlib.sha1(t.lower().encode()).hexdigest()[:10]
    if voice and i not in seen:
        seen[i] = t
        lines_fr.append((i, t))
    return i, t


def silent(s):
    out, pos = [], 0
    for m in re.finditer(r"\[([^\]]*)\]", s):
        out.append(html.escape(s[pos:m.start()]))
        out.append(f'<b class="sl">{html.escape(m.group(1))}</b>')
        pos = m.end()
    out.append(html.escape(s[pos:]))
    return "".join(out).replace("←", "→").replace(" ?", "&nbsp;?").replace(" !", "&nbsp;!")


def inline(text):
    """Arabic text; French runs become tappable"""
    out, last = [], 0
    for m in LATIN.finditer(text):
        out.append(html.escape(text[last:m.start()]))
        run = m.group(0)
        if len(run.strip()) > 2:
            i, t = sid(run.rstrip(".,;:"))
            out.append(f'<span class="s" dir="ltr" data-a="{i}" data-t="{html.escape(t)}">{html.escape(run)}</span>&lrm;')
        else:
            out.append(f'<bdi dir="ltr">{html.escape(run)}</bdi>')
        last = m.end()
    out.append(html.escape(text[last:]))
    return "".join(out)


def plain(text):
    out, last = [], 0
    for m in LATIN.finditer(text):
        out.append(html.escape(text[last:m.start()]))
        out.append(f'<bdi dir="ltr">{html.escape(m.group(0))}</bdi>')
        last = m.end()
    out.append(html.escape(text[last:]))
    return "".join(out)


CSS = r"""
:root{color-scheme:dark;--bg:#0b0c0f;--card:#15171c;--card2:#1e2128;--soft:#272b34;--line:rgba(255,255,255,.1);--ink:#eceef2;--mut:#a3a8b4;--mut2:#cdd2dc;--blue:#0a84ff;--mint:#30d158;--sl:rgba(255,118,132,.9);--amber:#f5b942;--top:56px;--bot:64px}
*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.65 Cairo,-apple-system,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
button{font:inherit;border:0;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
.fr,.s{direction:ltr;unicode-bidi:isolate}
.topbar{position:fixed;top:0;left:0;right:0;z-index:12;height:var(--top);padding:env(safe-area-inset-top,0) 14px 0;display:flex;align-items:center;gap:10px;background:rgba(11,12,15,.86);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border-bottom:.5px solid var(--line)}
.topbar a.back{color:var(--mut);text-decoration:none;font-size:22px;line-height:1;padding:4px 6px}
.ttl{flex:1;min-width:0}.ttl small{display:block;font-size:12px;color:var(--mut);line-height:1.2}.ttl strong{display:block;font-size:16.5px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cnt{font:700 13px Cairo;color:var(--mut2);background:var(--card2);border-radius:20px;padding:1px 10px;direction:ltr}
.spd{font:600 13px Cairo;color:var(--mut2);background:var(--card2);border-radius:20px;padding:1px 10px}
.prog{position:fixed;top:calc(var(--top) + env(safe-area-inset-top,0));left:0;right:0;height:2px;z-index:11}
.prog i{display:block;height:100%;background:var(--blue);width:0;transition:width .25s;margin-left:auto}
#deck{position:fixed;top:calc(var(--top) + env(safe-area-inset-top,0));bottom:calc(var(--bot) + env(safe-area-inset-bottom,0));left:0;right:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
#deck::-webkit-scrollbar{display:none}
.slide{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;overflow-y:auto;overscroll-behavior:contain;padding:14px 14px 28px;direction:ltr}
.in{max-width:760px;margin:0 auto}
.intro{direction:rtl;text-align:right;color:var(--mut2);font-size:15.5px;margin:0 0 12px}
.hd{direction:rtl;display:flex;align-items:center;gap:10px;margin:2px 0 12px}
.hd .ic{font-size:26px}.hd h2{margin:0;font-size:22px;line-height:1.3}
.c{background:var(--card);border:.5px solid var(--line);border-radius:18px;padding:12px 14px;margin:0 0 12px}
.pill{display:flex;width:fit-content;margin:0 0 6px auto;direction:rtl;align-items:center;gap:8px;font:700 15px Cairo;color:#64b5ff;background:rgba(10,132,255,.14);border-radius:20px;padding:1px 14px 1px 6px}
.pill b{display:inline-flex;width:22px;height:22px;border-radius:50%;background:var(--blue);color:#fff;align-items:center;justify-content:center;font:800 12px Cairo}
.rw{display:flex;align-items:center;flex-wrap:wrap;gap:2px 10px;padding:9px 0;border-bottom:.5px solid var(--line);cursor:pointer;direction:ltr}
.rw:last-child{border-bottom:0}
.pl{flex:none;width:34px;height:34px;border-radius:50%;background:var(--blue);display:inline-flex;align-items:center;justify-content:center}
.pl svg{width:15px;height:15px;fill:#fff;margin-left:2px}
.rw.on .pl,.seqb.on,.all.on{background:var(--mint)!important;color:#04230f}
.rw.on .f{color:var(--mint)}
.tx{flex:1;min-width:0;display:flex;align-items:baseline;flex-wrap:wrap;gap:0 8px}
.f{font-size:20px;font-weight:600;line-height:1.4}
.tag{font-size:12.5px;color:var(--amber);font-weight:600;direction:rtl}
.m{flex:0 0 100%;order:3;direction:rtl;text-align:right;color:var(--mut2);font-size:16px;padding-right:2px;margin-top:-2px}
.sl{color:var(--sl);font-weight:600}
.s{color:#64b5ff;font-weight:600;cursor:pointer;border-radius:4px}
.s.on{background:rgba(48,209,88,.2);color:var(--mint)}
.rule{direction:rtl;text-align:right;background:rgba(10,132,255,.1);border:.5px solid rgba(10,132,255,.3);border-radius:14px;padding:9px 14px;margin:8px 0;font-weight:600;font-size:15.5px}
.note{direction:rtl;text-align:right;background:rgba(245,185,66,.09);border:.5px solid rgba(245,185,66,.28);border-radius:14px;padding:8px 14px;margin:8px 0;font-size:15px;color:#e8d9b3}
.dlg{background:var(--card2);border-radius:14px;padding:4px 12px 2px;margin:8px 0}
.dh{display:flex;justify-content:flex-end;padding:6px 0}
.seqb,.all{background:var(--soft);border-radius:20px;font:600 13px Cairo;padding:2px 14px;color:var(--mut2)}
.who{flex:none;width:20px;font-weight:800;color:var(--mut);font-size:14px}
.dlg .rw{padding:7px 0}
.conj{background:var(--card2);border-radius:14px;margin:10px 0;overflow:hidden}
.ch{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:.5px solid var(--line);flex-wrap:wrap}
.ch .v{font-size:22px;font-weight:800}
.ch .mm{margin-left:auto;direction:rtl;font-size:15px;color:var(--mut2)}
.cg{display:grid;grid-auto-flow:column;grid-template-columns:1fr 1fr;padding:2px 8px 4px;direction:ltr}
.cg .rw{padding:6px 0;gap:6px;border-bottom:.5px solid var(--line)}
.cg .pl{width:28px;height:28px}.cg .pl svg{width:12px;height:12px}
.cg .f{font-size:18px}
.ex{direction:rtl;text-align:right;padding:9px 0;border-bottom:.5px solid var(--line);font-size:16.5px}
.ex:last-child{border:0}
.ex .q{display:block;margin-bottom:5px}
.rv{background:rgba(10,132,255,.16);color:#64b5ff;border-radius:20px;font:700 13.5px Cairo;padding:2px 16px}
.ans{display:none;color:var(--mint);font-weight:700}
.ex.open .ans{display:inline}.ex.open .rv{display:none}
.end{direction:rtl;text-align:center;color:var(--mut);font-size:14px;margin:14px 0 4px}
.bottomNav{position:fixed;bottom:0;left:0;right:0;z-index:15;height:calc(var(--bot) + env(safe-area-inset-bottom,0));padding:6px 10px env(safe-area-inset-bottom,0);display:grid;grid-template-columns:1fr 1fr 1fr;background:rgba(11,12,15,.92);-webkit-backdrop-filter:saturate(180%) blur(22px);backdrop-filter:saturate(180%) blur(22px);border-top:.5px solid var(--line);direction:rtl}
.bottomNav button{display:grid;place-items:center;gap:1px;color:var(--mut);font:600 12.5px Cairo}
.bottomNav button.act{color:var(--ink)}
.bottomNav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bottomNav button:disabled{opacity:.3}
#sheet{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.55);display:none;align-items:flex-end}
#sheet.on{display:flex}
#sheet .card{width:100%;max-width:760px;margin:0 auto;background:var(--card);border-radius:22px 22px 0 0;border:.5px solid var(--line);padding:14px 14px calc(14px + env(safe-area-inset-bottom,0));max-height:82dvh;overflow:auto;direction:rtl}
#sheet h3{margin:0 0 8px;font-size:18px}
#sheet .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#sheet .g button{display:flex;align-items:center;gap:8px;text-align:right;background:var(--card2);border-radius:14px;padding:9px 10px;font:600 14.5px/1.35 Cairo;color:var(--ink)}
#sheet .g button i{flex:none;width:24px;height:24px;border-radius:50%;background:var(--soft);display:inline-flex;align-items:center;justify-content:center;font:800 12px Cairo;font-style:normal;color:var(--mut2)}
#sheet .g button.cur{outline:1.5px solid var(--blue)}
@media(min-width:900px){.slide{padding:20px 24px 30px}}
"""

JS = r"""
const HAVE=new Set(__HAVE__);let rate=1,cur=null,curBtn=null,frVoice=null,tok=0;
function pick(){const v=speechSynthesis.getVoices().filter(x=>/^fr/i.test(x.lang));frVoice=v.find(x=>/fr-FR/i.test(x.lang)&&/google|natural|online/i.test(x.name))||v.find(x=>/fr-FR/i.test(x.lang))||v[0]||null}
if('speechSynthesis'in window){pick();speechSynthesis.onvoiceschanged=pick}
function stop(){tok++;if(cur){cur.pause();cur=null}if('speechSynthesis'in window)speechSynthesis.cancel();if(curBtn)curBtn.classList.remove('on');curBtn=null}
function tts(t,d){if(!('speechSynthesis'in window)){d();return}const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(frVoice)u.voice=frVoice;u.rate=.95*rate;u.onend=d;u.onerror=d;speechSynthesis.speak(u)}
function one(id,t,cb){const k=tok;const fin=()=>{if(k===tok)cb()};
 if(HAVE.has(id)){cur=new Audio('audio/'+id+'.mp3');cur.playbackRate=rate;cur.onended=fin;cur.onerror=()=>tts(t,fin);cur.play().catch(()=>tts(t,fin));return}tts(t,fin)}
function speak(el){const same=curBtn===el;stop();if(same)return;curBtn=el;el.classList.add('on');const end=()=>{el.classList.remove('on');if(curBtn===el)curBtn=null};
 if(el.dataset.seq){const ids=el.dataset.seq.split(',');let i=0;const nx=()=>{if(i>=ids.length)return end();const id=ids[i++];const s=document.querySelector('[data-a="'+id+'"]');one(id,s?s.dataset.t:'',()=>setTimeout(nx,350))};nx();return}
 one(el.dataset.a,el.dataset.t,end)}
const deck=document.getElementById('deck'),slides=[...deck.querySelectorAll('.slide')],N=slides.length;
let lock=0;const KEY='a1-s'+document.body.dataset.n+'-pos';let idx=0;
function show(i,smooth){i=Math.max(0,Math.min(N-1,i));slides[i].scrollIntoView({inline:'start',block:'nearest',behavior:smooth?'smooth':'auto'})}
function paintNav(){document.getElementById('cnt').textContent=(idx+1)+' / '+N;document.getElementById('tt').textContent=slides[idx].dataset.title;document.getElementById('pb').style.width=((idx+1)/N*100)+'%';
 document.getElementById('prev').disabled=idx===0;document.getElementById('next').disabled=idx===N-1;document.querySelectorAll('#sheet .g button').forEach((b,j)=>b.classList.toggle('cur',j===idx))}
function upd(){const w=deck.clientWidth||1;const i=Math.max(0,Math.min(N-1,Math.round(Math.abs(deck.scrollLeft)/w)));if(i!==idx)stop();idx=i;paintNav();try{localStorage.setItem(KEY,idx)}catch(e){}history.replaceState(null,'','#'+(idx+1))}
let t;deck.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(upd,80)});
setInterval(()=>{if(Date.now()<lock)return;const i=Math.round(Math.abs(deck.scrollLeft)/(deck.clientWidth||1));if(i!==idx&&i>=0&&i<N)upd()},250);
function go(d){const t=Math.max(0,Math.min(N-1,idx+d));if(t===idx)return;stop();idx=t;lock=Date.now()+1600;paintNav();show(t,true)}
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);
const sh=document.getElementById('sheet');document.getElementById('toc').onclick=()=>sh.classList.add('on');
sh.addEventListener('click',e=>{const b=e.target.closest('button[data-go]');if(b){sh.classList.remove('on');show(+b.dataset.go,false);return}if(e.target===sh)sh.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-seq]');if(b){e.preventDefault();speak(b);return}
 const r=e.target.closest('.rv');if(r)r.parentElement.classList.add('open')});
document.getElementById('spd').onclick=function(){rate=rate===1?.7:1;this.textContent=rate===1?'1×':'0.7×'};
let start=parseInt((location.hash||'').slice(1))-1;if(isNaN(start)){try{start=+localStorage.getItem(KEY)||0}catch(e){start=0}}
idx=Math.max(0,Math.min(N-1,start));paintNav();
requestAnimationFrame(()=>show(idx,false));
addEventListener('resize',()=>show(idx,false));
"""

TEMPLATE = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b0c0f"><meta name="apple-mobile-web-app-capable" content="yes">
<title>{title} · {sub}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>__CSS__</style></head><body data-n="{n}">
<header class="topbar"><a class="back" href="index.html" aria-label="كل الحصص">›</a>
<div class="ttl"><small>{title} · {date}</small><strong id="tt"></strong></div>
<span class="cnt" id="cnt"></span><button class="spd" id="spd">1×</button></header>
<div class="prog"><i id="pb"></i></div>
<main id="deck" dir="rtl">
{body}
</main>
<nav class="bottomNav">
<button id="prev"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg><span>السابق</span></button>
<button id="toc" class="act"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>الفهرس</span></button>
<button id="next"><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg><span>التالي</span></button>
</nav>
<div id="sheet"><div class="card"><h3>فهرس الحصة</h3><div class="g">{toc}</div></div></div>
<script>__JS__</script></body></html>"""


def row(fr_, ar, note=""):
    i, t = sid(fr_)
    tag = f'<span class="tag">{html.escape(note)}</span>' if note else ""
    m = f'<div class="m">{inline(ar)}</div>' if ar else ""
    return (f'<div class="rw" data-a="{i}" data-t="{html.escape(t)}"><span class="pl">{PLAY}</span>'
            f'<div class="tx"><span class="f fr">{silent(fr_)}</span>{tag}</div>{m}</div>')


def line_row(p, who=None):
    i, t = sid(p)
    w = f'<span class="who">{who}</span>' if who else ""
    return (f'<div class="rw" data-a="{i}" data-t="{html.escape(t)}">{w}<span class="pl">{PLAY}</span>'
            f'<div class="tx"><span class="f fr">{silent(p)}</span></div></div>')


def build(n):
    src = (SRC / f"seance-{n}.txt").read_text(encoding="utf-8").splitlines()
    h = [x.strip() for x in src[0][2:].split("|")]
    title, sub, date = h[0], h[1], (h[2] if len(h) > 2 else "")
    body, toc, intro = [], [], []
    st = {"card": False, "slide": False, "pill": 0}

    def close_card():
        if st["card"]:
            body.append("</div>"); st["card"] = False

    def close_slide():
        close_card()
        if st["slide"]:
            body.append('<div class="end">— نهاية الموضوع · اسحب للتالي —</div></div></section>'); st["slide"] = False

    def ensure():
        if not st["card"]:
            body.append('<div class="c">'); st["card"] = True

    for ln in src[1:]:
        s = ln.strip()
        if not s:
            continue
        if s.startswith("## "):
            close_slide()
            icon, _, name = s[3:].partition("|")
            toc.append((icon.strip(), name.strip()))
            body.append(f'<section class="slide" data-title="{html.escape(name.strip())}"><div class="in">')
            st["slide"] = True
            if intro and len(toc) == 1:
                body.append(f'<div class="intro">{inline(" ".join(intro))}</div>')
            body.append(f'<div class="hd"><span class="ic">{icon.strip()}</span><h2>{inline(name.strip())}</h2></div>')
        elif not st["slide"]:
            intro.append(s)
        elif s.startswith("### "):
            close_card()
            st["pill"] += 1
            body.append('<div class="c">'); st["card"] = True
            body.append(f'<div class="pill"><b>{st["pill"]}</b>{inline(s[4:])}</div>')
        elif s.startswith("- "):
            ensure()
            fr_, _, rest = s[2:].partition("|")
            ar, _, note = rest.partition("·")
            body.append(row(fr_.strip(), ar.strip(), note.strip()))
        elif s.startswith("! "):
            ensure(); body.append(f'<div class="rule">{inline(s[2:])}</div>')
        elif s.startswith("> "):
            ensure(); body.append(f'<div class="note">💡 {inline(s[2:])}</div>')
        elif s.startswith("* "):
            ensure()
            parts = [p.strip() for p in s[2:].split("|")]
            seq = ",".join(sid(p)[0] for p in parts)
            rows = "".join(line_row(p, "AB"[j % 2]) for j, p in enumerate(parts))
            body.append(f'<div class="dlg"><div class="dh"><button class="seqb" data-seq="{seq}">▶ اسمع الحوار كله</button></div>{rows}</div>')
        elif s.startswith("= "):
            ensure()
            verb, meaning, forms = [p.strip() for p in s[2:].split("|", 2)]
            fl = [f.strip() for f in forms.split(";")]
            seq = ",".join(sid(f)[0] for f in fl)
            cells = "".join(line_row(f) for f in fl)
            vi, vt = sid(verb)
            body.append(f'<div class="conj"><div class="ch"><span class="v fr s" data-a="{vi}" data-t="{html.escape(vt)}">{html.escape(verb)}</span>'
                        f'<button class="all" data-seq="{seq}">▶ الكل</button><span class="mm">{inline(meaning)}</span></div>'
                        f'<div class="cg" style="grid-template-rows:repeat({(len(fl)+1)//2},auto)">{cells}</div></div>')
        elif s.startswith("@ "):
            continue
        elif s.startswith("? "):
            ensure()
            q, _, a = s[2:].partition("|")
            body.append(f'<div class="ex"><span class="q">{inline(q.strip())}</span><button class="rv">اظهر الإجابة</button><span class="ans">✅ {inline(a.strip())}</span></div>')
        else:
            ensure(); body.append(f'<div class="note">{inline(s)}</div>')
    close_slide()
    tocb = "".join(f'<button data-go="{j}"><i>{j+1}</i><span>{plain(nm)}</span></button>' for j, (ic, nm) in enumerate(toc))
    have = sorted(p.stem for p in AUDIO.glob("*.mp3")) if AUDIO.exists() else []
    page = TEMPLATE.format(n=n, title=html.escape(title), sub=html.escape(sub), date=html.escape(date), body="\n".join(body), toc=tocb)
    page = page.replace("__CSS__", CSS).replace("__JS__", JS.replace("__HAVE__", json.dumps(have)))
    (OUT / f"seance-{n}.html").write_text(page, encoding="utf-8")
    return title, sub, date, toc


INDEX = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b0c0f"><title>حصص A1</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}html{{background:#0b0c0f}}body{{margin:0;color:#eceef2;font:400 16px/1.6 Cairo,-apple-system,system-ui,sans-serif;background:radial-gradient(ellipse 80% 35% at 50% -8%,rgba(255,255,255,.05),transparent),#0b0c0f}}
.w{{max-width:640px;margin:auto;padding:calc(22px + env(safe-area-inset-top,0)) 14px 50px}}
h1{{margin:0 0 4px;font-size:26px}}.s{{color:#a3a8b4;margin:0 0 18px;font-size:14px}}
.cd{{display:flex;align-items:center;gap:12px;background:#15171c;border:.5px solid rgba(255,255,255,.1);border-radius:18px;padding:14px;margin:0 0 10px;text-decoration:none;color:#eceef2}}
.cd .n{{flex:none;width:40px;height:40px;border-radius:50%;background:#0a84ff;color:#fff;font:800 18px Cairo;display:flex;align-items:center;justify-content:center}}
.cd .t{{flex:1;font-weight:700;font-size:18px;line-height:1.35}}.cd .t small{{display:block;font-weight:400;font-size:13px;color:#a3a8b4}}
.ck{{flex:none;width:30px;height:30px;border-radius:50%;border:1.6px solid #3a3f4a;background:transparent;color:#04230f;font-size:16px;font-weight:800;cursor:pointer;line-height:1}}
.cd.done .n{{background:#30d158;color:#04230f}}.cd.done .ck{{background:#30d158;border-color:#30d158}}
.cd.soon{{opacity:.45;pointer-events:none}}.cd.soon .n{{background:#272b34;color:#a3a8b4}}
</style></head><body><div class="w"><h1>حصص A1</h1><p class="s">Level A1 · Group 120</p>
{items}
</div>
<script>
const K='a1-done',D=JSON.parse(localStorage.getItem(K)||'{{}}');
function paint(){{document.querySelectorAll('[data-n]').forEach(c=>{{const n=c.dataset.n;c.classList.toggle('done',!!D[n]);c.querySelector('.ck').textContent=D[n]?'✓':''}})}}
document.addEventListener('click',e=>{{const k=e.target.closest('.ck');if(!k)return;e.preventDefault();const n=k.closest('[data-n]').dataset.n;D[n]=!D[n];localStorage.setItem(K,JSON.stringify(D));paint()}});
paint();
</script></body></html>"""

CARD = """<a class="cd" data-n="{n}" href="seance-{n}.html"><span class="n">{n}</span><span class="t">{title}<small>{date}</small></span><button class="ck" aria-label="ذاكرتها"></button></a>"""
SOON = """<div class="cd soon"><span class="n">{n}</span><span class="t">الحصة {n}<small>قريباً</small></span></div>"""
UPCOMING = 3

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True); (OUT / "elevenlabs").mkdir(exist_ok=True)
    cards, ns = [], sorted(int(re.search(r"\d+", p.stem).group()) for p in SRC.glob("seance-*.txt"))
    for n in ns:
        lines_fr.clear(); seen.clear()
        t, s_, d, toc = build(n)
        cards.append(CARD.format(n=n, title=html.escape(s_), date=html.escape(d)))
        (OUT / "elevenlabs" / f"seance-{n}.txt").write_text(chr(10).join(x[1] for x in lines_fr) + chr(10), encoding="utf-8")
        (OUT / "elevenlabs" / f"ids-{n}.json").write_text(json.dumps(lines_fr, ensure_ascii=False, indent=0), encoding="utf-8")
        print(f"seance-{n}: {len(lines_fr)} French lines, {len(toc)} topics")
    soon = [SOON.format(n=ns[-1] + i) for i in range(1, UPCOMING + 1)]
    (OUT / "index.html").write_text(INDEX.format(items="".join(cards + soon)), encoding="utf-8")
