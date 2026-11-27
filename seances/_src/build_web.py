"""Build interactive séance pages from web/src/seance-N.txt  ->  web/seances/seance-N.html
Also writes web/seances/elevenlabs/seance-N.txt (French lines) + ids-N.json (id -> text).
Audio: web/seances/audio/<id>.mp3 used if present, else device fr-FR voice.
"""
import html, re, sys, json, hashlib, pathlib

ROOT = pathlib.Path(__file__).parent
SRC, OUT = ROOT / "src", ROOT / "seances"
AUDIO = OUT / "audio"
LATIN = re.compile(r"([A-Za-zÀ-ÿŒœ][A-Za-zÀ-ÿŒœ0-9'’\-\s,.!?;:]*[A-Za-zÀ-ÿŒœ0-9.!?])|([A-Za-zÀ-ÿŒœ])")

lines_fr = []   # ordered unique (id, text)
seen = {}

def say_text(s):
    s = s.replace("[", "").replace("]", "")
    s = s.replace("←", ",").replace("→", ",").replace(" · ", ", ").replace("___", "")
    s = re.sub(r"\s+", " ", s).strip(" ,")
    return s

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
    """escape + [x] -> red silent letters"""
    out, pos = [], 0
    for m in re.finditer(r"\[([^\]]*)\]", s):
        out.append(html.escape(s[pos:m.start()]))
        out.append(f'<b class="sl">{html.escape(m.group(1))}</b>')
        pos = m.end()
    out.append(html.escape(s[pos:]))
    return "".join(out).replace("←", "→")

def inline(text):
    """Arabic text with tappable French runs"""
    out, last = [], 0
    for m in LATIN.finditer(text):
        out.append(html.escape(text[last:m.start()]))
        run = m.group(0)
        if len(run.strip()) > 1:
            i, t = sid(run.rstrip(".,;:"), voice=len(run.strip()) > 2 and "..." not in run)
            out.append(f'<span class="fi" dir="ltr" data-a="{i}" data-t="{html.escape(t)}">{html.escape(run)}</span>&lrm;')
        else:
            out.append(html.escape(run))
        last = m.end()
    out.append(html.escape(text[last:]))
    return "".join(out)

def play(i, t, cls="pb"):
    return f'<button class="{cls}" data-a="{i}" data-t="{html.escape(t)}" aria-label="play">▶</button>'

def frline(fr_):
    i, t = sid(fr_)
    return f'<div class="frl" dir="ltr">{play(i, t)}<span class="ft">{silent(fr_)}</span></div>'

def build(n):
    src = (SRC / f"seance-{n}.txt").read_text(encoding="utf-8").splitlines()
    head = src[0][2:].split("|")
    title = head[0].strip(); sub = head[1].strip(); date = head[2].strip() if len(head) > 2 else ""
    body, toc, open_sec = [], [], False
    for ln in src[1:]:
        s = ln.strip()
        if not s:
            continue
        if s.startswith("## "):
            if open_sec:
                body.append("</section>")
            icon, _, name = s[3:].partition("|")
            k = f"s{len(toc)+1}"
            toc.append((k, icon.strip(), name.strip()))
            body.append(f'<section id="{k}"><h2><span class="ic">{icon.strip()}</span>{inline(name.strip())}</h2>')
            open_sec = True
        elif s.startswith("### "):
            body.append(f"<h3>{inline(s[4:])}</h3>")
        elif s.startswith("- "):
            fr_, _, rest = s[2:].partition("|")
            ar, _, note = rest.partition("·")
            note_html = f'<div class="nt">{inline(note.strip())}</div>' if note.strip() else ""
            fr_, ar = fr_.strip(), ar.strip()
            if len(fr_.split()) <= 4 and len(ar) <= 28:
                i, t = sid(fr_)
                body.append(f'<div class="it"><div class="frl" dir="ltr">{play(i, t)}<span class="ft">{silent(fr_)}</span><span class="ar ari" dir="rtl">{inline(ar)}</span></div>{note_html}</div>')
            else:
                body.append(f'<div class="it">{frline(fr_)}<div class="ar">{inline(ar)}</div>{note_html}</div>')
        elif s.startswith("! "):
            body.append(f'<div class="rule"><span class="rl">القاعدة</span>{inline(s[2:])}</div>')
        elif s.startswith("> "):
            body.append(f'<div class="note">💡 {inline(s[2:])}</div>')
        elif s.startswith("* "):
            parts = [p.strip() for p in s[2:].split("|")]
            rows = "".join(f'<div class="bub {"b2" if j % 2 else "b1"}">{frline(p)}</div>' for j, p in enumerate(parts))
            seq = ",".join(sid(p)[0] for p in parts)
            body.append(f'<div class="dlg"><div class="dh">💬 حوار <button class="pb sm" data-seq="{seq}">▶</button></div>{rows}</div>')
        elif s.startswith("= "):
            verb, meaning, forms = [p.strip() for p in s[2:].split("|", 2)]
            fl = [f.strip() for f in forms.split(";")]
            vi, vt = sid(verb)
            seq = ",".join(sid(f)[0] for f in fl)
            rows = "".join(frline(f) for f in fl)
            body.append(f'<div class="conj"><div class="ch" dir="ltr">{play(vi, vt)}<b>{html.escape(verb)}</b>'
                        f'<span class="cm" dir="rtl">{inline(meaning)}</span><button class="all" data-seq="{seq}">▶ الكل</button></div>'
                        f'<div class="cg" style="grid-template-rows:repeat({(len(fl)+1)//2},auto)">{rows}</div></div>')
        elif s.startswith("@ "):
            img, _, cap = s[2:].partition("|")
            body.append(f'<figure><img loading="lazy" src="img/{img.strip()}" alt=""><figcaption>🖼️ {html.escape(cap.strip())} · دوس للتكبير</figcaption></figure>')
        elif s.startswith("? "):
            q, _, a = s[2:].partition("|")
            body.append(f'<div class="ex"><div class="q">{inline(q.strip())}</div><button class="rv">اظهر الإجابة</button><div class="ans">✅ {inline(a.strip())}</div></div>')
        else:
            body.append(f"<p>{inline(s)}</p>")
    if open_sec:
        body.append("</section>")
    have = sorted(p.stem for p in AUDIO.glob("*.mp3")) if AUDIO.exists() else []
    chips = "".join(f'<a href="#{k}">{ic} {html.escape(nm)}</a>' for k, ic, nm in toc)
    page = TEMPLATE.format(title=html.escape(title), sub=html.escape(sub), date=html.escape(date),
                           chips=chips, body="\n".join(body), css=CSS, js=JS.replace("__HAVE__", json.dumps(have)))
    (OUT / f"seance-{n}.html").write_text(page, encoding="utf-8")
    return title, sub, date

CSS = r"""
:root{--bg:#242426;--card:#2f2f33;--card2:#38383d;--ink:#ececec;--mut:#9a9aa0;--blue:#3a7bfd;--red:#ff6b6b;--green:#3ecf8e;--gold:#f5c451}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;overflow-x:hidden;background:var(--bg);color:var(--ink);font-family:"Cairo",system-ui,sans-serif;font-size:16px;line-height:1.8}
.wrap{max-width:760px;margin:0 auto;padding:0 14px 80px}
header{padding:22px 0 6px}
header .bk{color:var(--mut);text-decoration:none;font-size:14px}
h1{margin:6px 0 0;font-size:28px;line-height:1.3}
.sub{color:var(--mut);margin:2px 0 0}
.bar{position:sticky;top:0;z-index:5;background:rgba(36,36,38,.96);backdrop-filter:blur(6px);margin:10px -14px 0;padding:8px 14px;display:flex;gap:8px;align-items:center;border-bottom:1px solid #333}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}
.chips::-webkit-scrollbar{display:none}
.chips a{white-space:nowrap;background:var(--card);color:var(--ink);text-decoration:none;border-radius:20px;padding:4px 12px;font-size:13px}
.spd{background:var(--card2);color:var(--ink);border:0;border-radius:20px;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.legend{color:var(--mut);font-size:13px;margin:12px 0 0}
.legend .sl{font-weight:700}
section{margin-top:28px}
h2{font-size:21px;margin:0 0 12px;display:flex;gap:8px;align-items:center}
h2 .ic{font-size:24px}
h3{font-size:16px;color:var(--gold);margin:20px 0 8px}
p{margin:0 0 10px;color:#d4d4d8}
.it{background:var(--card);border-radius:14px;padding:9px 12px;margin:0 0 8px}
.frl{display:flex;align-items:center;gap:10px;text-align:left}
.ft{font-size:17px;font-weight:600;flex:1;min-width:0;overflow-wrap:anywhere}
.ar{color:#c8c8cc;font-size:15px;margin-top:2px}
.nt{color:var(--mut);font-size:13px}
.ari{margin:0;text-align:right;flex:0 1 auto;max-width:50%}
.it .frl+.nt{margin-top:2px}
.sl{color:var(--red);font-weight:700}
.pb{flex:none;width:32px;height:32px;border-radius:50%;border:0;background:var(--blue);color:#fff;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 0 0 2px}
.pb.sm{width:26px;height:26px;font-size:10px}
.pb.on,.all.on,.fi.on{background:var(--green)!important;color:#111}
.fi{color:#8fb4ff;font-weight:600;border-bottom:1px dashed #5d7fc4;cursor:pointer;unicode-bidi:isolate;border-radius:4px;padding:0 2px}
.rule{background:#1f2c48;border:1px solid #33497a;border-radius:14px;padding:10px 12px;margin:0 0 10px;font-weight:600}
.rl{display:inline-block;background:var(--blue);color:#fff;border-radius:8px;font-size:12px;padding:0 8px;margin-left:8px}
.note{background:#3a3222;border-right:4px solid var(--gold);border-radius:10px;padding:8px 12px;margin:0 0 10px;font-size:15px;color:#eadcb8}
.dlg{background:var(--card);border-radius:14px;padding:10px;margin:0 0 10px}
.dh{display:flex;gap:8px;align-items:center;color:var(--mut);font-size:14px;margin-bottom:6px}
.bub{border-radius:12px;padding:7px 10px;margin:5px 0;max-width:92%}
.b1{background:var(--card2)}
.b2{background:#2a3a5c;margin-right:auto}
.conj{background:var(--card);border-radius:16px;margin:0 0 12px;overflow:hidden}
.ch{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--card2);flex-wrap:wrap}
.ch b{font-size:19px}
.cm{color:#c8c8cc;font-size:14px;flex:1}
.all{border:0;background:#2a3a5c;color:#cfe0ff;border-radius:20px;padding:3px 12px;font:inherit;font-size:13px;cursor:pointer}
.cg{direction:ltr;grid-auto-flow:column;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:10px}
.cg .frl{background:#29292d;border-radius:10px;padding:6px 8px}
.cg .ft{font-size:16px}
@media(max-width:360px){.cg{grid-template-columns:1fr;grid-auto-flow:row}}
figure{margin:0 0 12px;background:var(--card);border-radius:14px;overflow:hidden}
figure img{width:100%;display:block;cursor:zoom-in}
figcaption{font-size:13px;color:var(--mut);padding:6px 12px}
.ex{background:var(--card);border-radius:14px;padding:10px 12px;margin:0 0 8px}
.q{font-weight:600}
.rv{margin-top:6px;border:1px solid #444;background:transparent;color:var(--mut);border-radius:20px;padding:2px 14px;font:inherit;font-size:13px;cursor:pointer}
.ans{display:none;margin-top:6px;color:var(--green);font-weight:600}
.ex.open .ans{display:block}.ex.open .rv{display:none}
#lb{position:fixed;inset:0;background:rgba(0,0,0,.92);display:none;z-index:9;overflow:auto;cursor:zoom-out}
#lb img{width:100%;max-width:1100px;display:block;margin:auto}
#lb.on{display:block}
footer{color:var(--mut);font-size:13px;text-align:center;margin-top:40px}
"""

JS = r"""
const HAVE=new Set(__HAVE__);let rate=1,cur=null,curBtn=null,frVoice=null;
function pickVoice(){const v=speechSynthesis.getVoices().filter(x=>/^fr/i.test(x.lang));frVoice=v.find(x=>/fr-FR/i.test(x.lang)&&/google|natural|online/i.test(x.name))||v.find(x=>/fr-FR/i.test(x.lang))||v[0]||null}
if('speechSynthesis'in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let tok=0;
function stop(){tok++;if(cur){cur.pause();cur=null}if('speechSynthesis'in window)speechSynthesis.cancel();if(curBtn)curBtn.classList.remove('on');curBtn=null}
function one(id,t,cb){const k=tok;const fin=()=>{if(k===tok)cb()};
 if(HAVE.has(id)){cur=new Audio('audio/'+id+'.mp3');cur.playbackRate=rate;cur.onended=fin;cur.onerror=()=>tts(t,fin);cur.play().catch(()=>tts(t,fin));return}
 tts(t,fin)}
function tts(t,done){if(!('speechSynthesis'in window)){done();return}const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(frVoice)u.voice=frVoice;u.rate=0.95*rate;u.onend=done;u.onerror=done;speechSynthesis.speak(u)}
function speak(el){const same=curBtn===el;stop();if(same)return;curBtn=el;el.classList.add('on');
 const end=()=>{el.classList.remove('on');if(curBtn===el)curBtn=null};
 if(el.dataset.seq){const ids=el.dataset.seq.split(',');let i=0;const nx=()=>{if(i>=ids.length)return end();const id=ids[i++];const src=document.querySelector('[data-a="'+id+'"]');one(id,src?src.dataset.t:'',()=>setTimeout(nx,350))};nx();return}
 one(el.dataset.a,el.dataset.t,end)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-seq]');if(b){e.preventDefault();speak(b);return}
 const r=e.target.closest('.rv');if(r){r.parentElement.classList.add('open');return}
 const im=e.target.closest('figure img');if(im){lb.querySelector('img').src=im.src;lb.classList.add('on');return}
 if(e.target.closest('#lb'))lb.classList.remove('on')});
const sp=document.getElementById('spd');sp.onclick=()=>{rate=rate===1?0.7:1;sp.textContent=rate===1?'🐇 سرعة عادية':'🐢 بطيء'};
"""

TEMPLATE = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · {sub}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap">
<style>{css}</style></head><body><div class="wrap">
<header><a class="bk" href="index.html">→ كل الحصص</a><h1>{title}: {sub}</h1><div class="sub">Level A1 · Group 120 · {date}</div></header>
<div class="bar"><nav class="chips">{chips}</nav><button class="spd" id="spd">🐇 سرعة عادية</button></div>
<div class="legend">▶ دوس على أي زرار أزرق أو كلمة فرنساوي ملونة عشان تسمعها · الحروف <b class="sl">الحمرا</b> مبتتنطقش</div>
{body}
<footer>sousi. · Séances A1</footer></div>
<div id="lb"><img alt=""></div>
<script>{js}</script></body></html>"""

INDEX = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Séances A1</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap">
<style>body{{margin:0;background:#242426;color:#ececec;font-family:Cairo,system-ui,sans-serif}}.w{{max-width:640px;margin:auto;padding:28px 14px}}
h1{{margin:0}}p{{color:#9a9aa0;margin:4px 0 20px}}a{{display:block;background:#2f2f33;border-radius:16px;padding:16px;margin:0 0 10px;color:#ececec;text-decoration:none}}
a b{{font-size:19px}}a span{{display:block;color:#9a9aa0;font-size:14px}}</style></head><body><div class="w">
<h1>حصص A1</h1><p>Level A1 · Group 120 · كل حصة في صفحة واحدة، بالشرح والنطق والتمارين</p>{items}</div></body></html>"""

if __name__ == "__main__":
    ns = sorted(int(re.search(r"\d+", p.stem).group()) for p in SRC.glob("seance-*.txt"))
    (OUT / "elevenlabs").mkdir(parents=True, exist_ok=True)
    items = []
    for n in ns:
        lines_fr.clear(); seen.clear()
        t, s, d = build(n)
        items.append(f'<a href="seance-{n}.html"><b>{html.escape(t)}: {html.escape(s)}</b><span>{html.escape(d)}</span></a>')
        (OUT / "elevenlabs" / f"seance-{n}.txt").write_text("\n".join(x[1] for x in lines_fr) + "\n", encoding="utf-8")
        (OUT / "elevenlabs" / f"ids-{n}.json").write_text(json.dumps(lines_fr, ensure_ascii=False, indent=0), encoding="utf-8")
        print(f"seance-{n}: {len(lines_fr)} French lines")
    (OUT / "index.html").write_text(INDEX.format(items="".join(items)), encoding="utf-8")
