"""Build the study-sheet pages (dense cards, French LTR + Arabic RTL, dorée palette)
from web/src/seance-N.txt  ->  web/book/seance-N.html  (+ index.html, elevenlabs lists).
Audio: web/book/audio/<id>.mp3 if present, else device fr-FR voice.
"""
import html, re, json, hashlib, pathlib

ROOT = pathlib.Path(__file__).parent
SRC, OUT = ROOT / "src", ROOT / "book"
AUDIO = OUT / "audio"
LATIN = re.compile(r"([A-Za-zÀ-ÿŒœ][A-Za-zÀ-ÿŒœ0-9'’\-\s,.!?;:]*[A-Za-zÀ-ÿŒœ0-9.!?])|([A-Za-zÀ-ÿŒœ])")
lines_fr, seen = [], {}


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


def fr_span(text):
    i, t = sid(text)
    return f'<span class="s" dir="ltr" data-a="{i}" data-t="{html.escape(t)}">{silent(text)}</span>'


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


CSS = r"""
:root{--gold:#a8843c;--navy:#14213d;--paper:#fbf8f1;--card:#fbf6ea;--bd:#e3d8bf;--head:#f1e8d3;--soft:#f4ecda;--sl:#c0392b}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{scroll-behavior:smooth}
body{margin:0;background:#e9e4d8;font-family:"Source Sans 3",Cairo,sans-serif;color:var(--navy);font-size:18px;line-height:1.55}
.sheet{max-width:780px;margin:18px auto;background:var(--paper);padding:26px 24px 40px;box-shadow:0 8px 30px rgba(60,45,10,.15)}
.ar{font-family:Cairo,sans-serif;direction:rtl;unicode-bidi:isolate}
.t{background:linear-gradient(90deg,#f6efdc,#fbf8f1);border:1px solid var(--bd);border-radius:12px;text-align:center;padding:14px 10px;margin-bottom:12px}
.t h1{margin:0;font-size:25px;color:var(--gold)}
.t .sub{font-family:Cairo;direction:rtl;font-size:18px;color:var(--navy)}
.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0 0}
.chips a{font:600 13.5px Cairo;color:var(--navy);text-decoration:none;background:#fff;border:1px solid var(--bd);border-radius:20px;padding:1px 11px}
.tools{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;color:#7a735f;margin:6px 2px 4px}
.spd{border:1px solid var(--bd);background:#fff;border-radius:20px;font:600 13.5px Cairo;padding:1px 12px;cursor:pointer;color:var(--navy)}
.intro{font-family:Cairo;direction:rtl;text-align:right;font-size:17px;color:#5a5441;margin:8px 0 4px}
h2{font-size:23px;color:var(--gold);margin:30px 0 10px;border-bottom:1.5px solid var(--gold);padding-bottom:3px;direction:rtl;font-family:Cairo;display:flex;gap:8px;align-items:center}
.c{background:var(--card);border:1px solid var(--bd);border-right:3px solid var(--gold);border-radius:6px 0 0 6px;padding:10px 14px;margin:0 0 14px}
.pill{display:flex;width:fit-content;margin:0 0 8px auto;font:600 17px Cairo;direction:rtl;border:1px solid #c8b98f;border-radius:20px;padding:1px 14px;background:#fff;color:var(--gold);align-items:center;gap:7px}
.pill b{display:inline-flex;width:24px;height:24px;border:1.4px solid var(--gold);border-radius:50%;align-items:center;justify-content:center;font:700 13px "Source Sans 3"}
.rw{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;padding:8px 0;border-bottom:1px dotted #d6cbb0;font-size:22px}
.rw:last-child{border-bottom:0}
.rw .s{font-weight:600}
.rw .tag{font-size:14px;color:var(--gold);font-weight:600}
.rw .m{margin-left:auto;direction:rtl;text-align:right;font:400 19px Cairo;color:#6b5a2a}
.s{cursor:pointer;border-radius:4px;direction:ltr;unicode-bidi:isolate}
.s:hover{background:#efe3c4}
.s.on,.all.on,.seqb.on{background:#f3df9c!important}
.sl{color:var(--sl);font-weight:700}
.rule{background:#fff;border:1px solid #c8b98f;border-right:5px solid var(--navy);padding:8px 14px;margin:8px 0;direction:rtl;font:600 17.5px Cairo;text-align:right}
.note{background:var(--soft);border-right:3px solid var(--gold);padding:8px 14px;margin:8px 0;direction:rtl;font:400 17px Cairo;text-align:right;color:#4a4537}
.dlg{background:#fff;border:1px solid var(--bd);border-radius:8px;padding:4px 12px;margin:8px 0}
.dh{display:flex;justify-content:flex-end;align-items:center;gap:8px;font:600 14px Cairo;color:var(--gold);direction:rtl;padding-top:4px}
.seqb{border:1px solid var(--bd);background:var(--head);border-radius:20px;font:600 13px Cairo;padding:0 12px;cursor:pointer;color:var(--navy)}
.dlg .rw{font-size:21px}
.dlg .who{font-weight:700;color:var(--gold);font-size:15px;width:16px}
.conj{background:#fff;border:1px solid var(--bd);border-radius:8px;margin:10px 0;overflow:hidden}
.ch{display:flex;align-items:baseline;gap:12px;background:var(--head);padding:6px 12px;flex-wrap:wrap}
.ch .v{font-size:23px;font-weight:700}
.ch .m{font:400 17px Cairo;color:#6b5a2a;direction:rtl;margin-left:auto}
.all{border:1px solid var(--bd);background:#fff;border-radius:20px;font:600 13px Cairo;padding:0 12px;cursor:pointer;color:var(--navy)}
.cg{display:grid;grid-auto-flow:column;grid-template-columns:1fr 1fr;padding:4px 10px;direction:ltr}
.cg .p{padding:5px 4px;border-bottom:1px dotted #e1d6bb;font-size:21px}
.ex{padding:8px 0;border-bottom:1px dotted #d6cbb0;font:400 19px Cairo;direction:rtl}
.ex .q{display:block;margin-bottom:4px}
.rv{border:1px solid #c8b98f;background:#fff;border-radius:20px;font:600 14px Cairo;padding:0 14px;cursor:pointer;color:var(--gold)}
.ans{display:none;color:#1a7f45;font-weight:600}
.ex.open .ans{display:inline}.ex.open .rv{display:none}
footer{text-align:center;color:#9a917a;font-size:13px;margin-top:30px}
@media(max-width:600px){body{background:var(--paper);font-size:17px}.sheet{margin:0;padding:16px 12px 30px;box-shadow:none}
.rw{display:grid;grid-template-columns:1fr;font-size:21px;gap:0}.rw .tag{font-size:13px}
.rw .m{margin:2px 0 0;background:var(--soft);border-radius:6px;padding:0 10px;text-align:right;font-size:18px}
.cg{grid-template-columns:1fr 1fr}.cg .p{font-size:19px}}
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
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-seq]');if(b){e.preventDefault();speak(b);return}
 const r=e.target.closest('.rv');if(r)r.parentElement.classList.add('open')});
const sp=document.getElementById('spd');sp.onclick=()=>{rate=rate===1?.7:1;sp.textContent=rate===1?'🐇 عادي':'🐢 بطيء'};
"""

TEMPLATE = """<!doctype html><html lang="fr" dir="ltr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · {sub}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<style>{css}</style></head><body><div class="sheet">
<div class="t"><h1>{title} · A1.2 · {date}</h1><div class="sub">{sub}</div><div class="chips">{chips}</div></div>
<div class="tools"><a href="index.html" style="color:inherit">← كل الحصص</a><button class="spd" id="spd">🐇 عادي</button></div>
{body}
<footer>sousi. · Level A1 · Group 120</footer></div>
<script>{js}</script></body></html>"""


def row(fr_, ar, note=""):
    tag = f'<span class="tag">{html.escape(note)}</span>' if note else ""
    m = f'<span class="m">{inline(ar)}</span>' if ar else ""
    return f'<div class="rw">{fr_span(fr_)}{tag}{m}</div>'


def build(n):
    src = (SRC / f"seance-{n}.txt").read_text(encoding="utf-8").splitlines()
    h = [x.strip() for x in src[0][2:].split("|")]
    title, sub, date = h[0], h[1], (h[2] if len(h) > 2 else "")
    body, toc, card_open, intro = [], [], False, []
    pill_n = 0

    def close():
        nonlocal card_open
        if card_open:
            body.append("</div>")
            card_open = False

    def ensure():
        nonlocal card_open
        if not card_open:
            body.append('<div class="c">')
            card_open = True

    for ln in src[1:]:
        s = ln.strip()
        if not s:
            continue
        if s.startswith("## "):
            close()
            icon, _, name = s[3:].partition("|")
            k = f"s{len(toc)+1}"
            toc.append((k, icon.strip(), name.strip()))
            body.append(f'<h2 id="{k}"><span>{icon.strip()}</span>{inline(name.strip())}</h2>')
        elif s.startswith("### "):
            close()
            pill_n += 1
            body.append('<div class="c">')
            card_open = True
            body.append(f'<div class="pill"><b>{pill_n}</b>{inline(s[4:])}</div>')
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
            rows = "".join(f'<div class="rw"><span class="who">{"AB"[j % 2]}</span>{fr_span(p)}</div>' for j, p in enumerate(parts))
            body.append(f'<div class="dlg"><div class="dh"><button class="seqb" data-seq="{seq}">▶ اسمع الحوار</button></div>{rows}</div>')
        elif s.startswith("= "):
            ensure()
            verb, meaning, forms = [p.strip() for p in s[2:].split("|", 2)]
            fl = [f.strip() for f in forms.split(";")]
            seq = ",".join(sid(f)[0] for f in fl)
            cells = "".join(f'<div class="p">{fr_span(f)}</div>' for f in fl)
            body.append(f'<div class="conj"><div class="ch"><span class="v">{fr_span(verb)}</span><button class="all" data-seq="{seq}">▶ الكل</button><span class="m">{inline(meaning)}</span></div>'
                        f'<div class="cg" style="grid-template-rows:repeat({(len(fl)+1)//2},auto)">{cells}</div></div>')
        elif s.startswith("@ "):
            continue  # no images
        elif s.startswith("? "):
            ensure()
            q, _, a = s[2:].partition("|")
            body.append(f'<div class="ex"><span class="q">{inline(q.strip())}</span><button class="rv">اظهر الإجابة</button><span class="ans">✅ {inline(a.strip())}</span></div>')
        else:
            if not toc:
                intro.append(s)
            else:
                ensure(); body.append(f'<div class="note" style="border-right-color:#c8b98f">{inline(s)}</div>')
    close()
    if intro:
        body.insert(0, f'<div class="intro">{inline(" ".join(intro))}</div>')
    chips = "".join(f'<a href="#{k}">{ic} {html.escape(re.sub(r"^.*?،","",nm) if False else nm)}</a>' for k, ic, nm in toc)
    have = sorted(p.stem for p in AUDIO.glob("*.mp3")) if AUDIO.exists() else []
    page = TEMPLATE.format(title=html.escape(title), sub=html.escape(sub), date=html.escape(date), chips=chips,
                           body="\n".join(body), css=CSS, js=JS.replace("__HAVE__", json.dumps(have)))
    (OUT / f"seance-{n}.html").write_text(page, encoding="utf-8")
    return title, sub, date, toc


INDEX = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>لوحة الحصص · A1</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Source+Sans+3:wght@600;700&display=swap">
<style>
:root{{--gold:#a8843c;--navy:#14213d;--paper:#fbf8f1;--card:#fbf6ea;--bd:#e3d8bf}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--paper);color:var(--navy);font-family:Cairo,sans-serif;line-height:1.6}}
.w{{max-width:720px;margin:auto;padding:22px 14px 50px}}
h1{{margin:0;font-size:28px;color:var(--gold)}}.sub{{color:#7a735f;margin:0 0 16px}}
.prog{{background:var(--card);border:1px solid var(--bd);border-right:3px solid var(--gold);padding:12px 16px;margin-bottom:18px}}
.bar{{height:10px;background:#eadfc4;border-radius:10px;overflow:hidden;margin:6px 0 4px}}.bar i{{display:block;height:100%;width:0;background:var(--gold);transition:width .3s}}
.small{{font-size:14px;color:#7a735f}}
.cd{{background:var(--card);border:1px solid var(--bd);border-right:3px solid var(--gold);padding:14px 16px;margin:0 0 12px}}
.cd.soon{{border-right-color:#cfc6ad;background:#fdfbf6;opacity:.85}}
.cd h2{{margin:0;font-size:20px;display:flex;justify-content:space-between;align-items:center;gap:8px}}
.cd h2 span{{font:700 13px "Source Sans 3";color:var(--gold);direction:ltr}}
.cd .d{{color:#7a735f;font-size:14px}}
.tp{{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}}.tp a{{font-size:13.5px;color:var(--navy);text-decoration:none;background:#fff;border:1px solid var(--bd);border-radius:20px;padding:0 10px}}
.row{{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}}
.b{{border:0;background:var(--gold);color:#fff;border-radius:20px;padding:3px 18px;font:700 15px Cairo;text-decoration:none;cursor:pointer}}
.b.o{{background:#fff;color:var(--navy);border:1px solid var(--bd)}}.b.ok{{background:#2e8b57;color:#fff;border-color:#2e8b57}}
.badge{{font-size:12.5px;border-radius:20px;padding:0 10px;font-weight:700}}.g{{background:#e1f3e8;color:#1f6b40}}.y{{background:#f6ecd0;color:#8a6a1e}}
.note{{margin-top:18px;font-size:14px;color:#7a735f}}
</style></head><body><div class="w">
<h1>لوحة حصص A1</h1><p class="sub">Level A1 · Group 120 · teacher linda safia</p>
<div class="prog"><b id="pt">0 من {total} حصص اتذاكرت</b><div class="bar"><i id="pb"></i></div><div class="small">{ready} جاهزة · {soon} مستنية ملفات المدرسة</div></div>
{items}
<div class="note">لما المدرسة تبعت ملفات حصة جديدة، بتتضاف هنا وبتتحول من "قريباً" لـ "جاهزة".</div>
</div>
<script>
const K='a1-done',D=JSON.parse(localStorage.getItem(K)||'{{}}');
function paint(){{document.querySelectorAll('[data-n]').forEach(b=>{{const n=b.dataset.n;b.classList.toggle('ok',!!D[n]);b.textContent=D[n]?'✓ اتذاكرت':'علّم إني ذاكرتها'}});
const r={ready};const c=Object.keys(D).filter(k=>D[k]).length;document.getElementById('pt').textContent=c+' من '+{total}+' حصص اتذاكرت';document.getElementById('pb').style.width=(c/{total}*100)+'%'}}
document.addEventListener('click',e=>{{const b=e.target.closest('[data-n]');if(!b)return;D[b.dataset.n]=!D[b.dataset.n];localStorage.setItem(K,JSON.stringify(D));paint()}});
paint();
</script></body></html>"""

CARD = """<div class="cd"><h2><span>SÉANCE {n}</span>{title}</h2><div class="d">{date} · <span class="badge g">جاهزة</span> · {cnt} جملة فرنساوي تتسمع</div>
<div class="tp">{chips}</div><div class="row"><a class="b" href="seance-{n}.html">افتح الحصة</a><button class="b o" data-n="{n}">علّم إني ذاكرتها</button></div></div>"""
SOON = """<div class="cd soon"><h2><span>SÉANCE {n}</span>الحصة {n}</h2><div class="d"><span class="badge y">قريباً</span> مستنية ملفات المدرسة</div></div>"""
UPCOMING = 3  # placeholder slots after the last ready séance

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True); (OUT / "elevenlabs").mkdir(exist_ok=True)
    cards, ns = [], sorted(int(re.search(r"\d+", p.stem).group()) for p in SRC.glob("seance-*.txt"))
    for n in ns:
        lines_fr.clear(); seen.clear()
        t, s_, d, toc = build(n)
        chips = "".join(f'<a href="seance-{n}.html#{k}">{ic} {html.escape(nm)}</a>' for k, ic, nm in toc)
        cards.append(CARD.format(n=n, title=html.escape(s_), date=html.escape(d), cnt=len(lines_fr), chips=chips))
        (OUT / "elevenlabs" / f"seance-{n}.txt").write_text(chr(10).join(x[1] for x in lines_fr) + chr(10), encoding="utf-8")
        (OUT / "elevenlabs" / f"ids-{n}.json").write_text(json.dumps(lines_fr, ensure_ascii=False, indent=0), encoding="utf-8")
        print(f"seance-{n}: {len(lines_fr)} French lines")
    soon = [SOON.format(n=ns[-1] + i) for i in range(1, UPCOMING + 1)]
    total = len(ns) + UPCOMING
    (OUT / "index.html").write_text(INDEX.format(items="".join(cards + soon), total=total, ready=len(ns), soon=UPCOMING), encoding="utf-8")
