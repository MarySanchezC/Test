/* [1] DISEÑO Y COLORES. Las variables de color están al inicio (:host). */
export const HUB_CSS: string = `
:host{--ink:#06363c;--text:#14262b;--teal:#00514b;--teal-d:#003f3b;--line:#d9dfec;--bg:#fbfcfd;--card:#fff;--focus:#0b63ce;
--blue:#0b57c2;--blue-t:#cbe3fd;--green:#0a6b58;--green-t:#d2f8dc;--violet:#5a21c9;--violet-t:#e6d8fc;--amber:#e08300;--amber-t:#fde3a5}
*{box-sizing:border-box}
:host{display:block}
.hub,.toast{text-align:start;background:var(--bg);color:var(--text);font-family:"Segoe UI","Segoe UI Web (West European)",-apple-system,BlinkMacSystemFont,Roboto,Arial,sans-serif;font-size:16px;line-height:1.4}
a{color:inherit;text-decoration:none}
button,input,textarea{font:inherit;color:inherit}
h1,h2,h3,p{margin:0}
h1,h2,h3{color:var(--ink);line-height:1.18;text-wrap:balance}
svg.i{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
[data-act],[data-lang]{cursor:pointer}
.ph.own img{object-fit:cover}.ph.own .play{left:50%;top:50%}
.hub{container:hub/inline-size;overflow:hidden}

.bar{background:#fff;display:flex;align-items:center;gap:12px clamp(16px,3cqw,50px);padding:9px 30px 9px 46px}
.brand{display:flex;align-items:center;gap:13px;font-size:23px;font-weight:700;color:var(--ink);white-space:nowrap}
.brand svg{font-size:44px;stroke-width:1.15}
.brand span{border-inline-start:1px solid #8aa5a8;padding-inline-start:13px}
nav{display:flex;gap:8px 20px;flex:1}
nav a{padding:6px 20px;border-radius:6px;font-size:17px;white-space:nowrap}
nav a:hover{background:#e7f2f0}
nav a.on{background:linear-gradient(#006058,var(--teal-d));color:#fff;font-weight:600}
.lang{display:flex;align-items:center;gap:15px;border-inline-start:1px solid #8aa5a8;padding-inline-start:18px}
.lang>svg{font-size:35px;color:var(--ink);stroke-width:1.2}
.seg{display:flex;border:1px solid #a9b9cc;border-radius:7px}
.seg a{padding:5px 17px;min-height:33px;border-inline-start:1px solid #c5d0dd;white-space:nowrap;text-align:center}
.seg a:first-child{border:0;border-radius:6px 0 0 6px}.seg a:last-child{border-radius:0 6px 6px 0}
.seg a:hover{background:#e7f2f0}
.seg a.on{background:linear-gradient(#006058,var(--teal-d));color:#fff;font-weight:600}
.seg abbr{display:none;text-decoration:none}

.hero{position:relative;min-height:252px;isolation:isolate;overflow:hidden}
.hero .bg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.hin{max-width:1240px;min-height:252px;margin:auto;padding:4px 40px;display:grid;grid-template-columns:32.5% 1fr;align-items:center}
.wheel{width:250px;max-width:100%;height:auto;justify-self:center;display:block}
.hero .copy{padding-inline-start:12px;margin-top:-20px}
.hero h1{font-size:clamp(30px,3.7cqw,46px);font-weight:700}
.hero p{font-size:clamp(17px,2.05cqw,24px);margin-top:4px;color:#10242a}

.main{padding:28px 40px 44px;max-width:1240px;margin:auto}
.st{display:flex;align-items:center;gap:15px;font-size:28px;font-weight:700;margin:0 0 20px 12px}
.st svg{font-size:38px;color:var(--green);stroke-width:1.3}
.g3,.g2,.mid{display:grid;gap:17px;margin-bottom:18px}
.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.g2,.mid{grid-template-columns:repeat(2,minmax(0,1fr))}
.end{margin-bottom:36px}
.card{background:#fdfdfe;border:1px solid #e3e6ee;border-radius:12px;box-shadow:0 2px 4px #2b45661f}
.blue{--c:var(--blue);--t:var(--blue-t)}.green{--c:var(--green);--t:var(--green-t)}.violet{--c:var(--violet);--t:var(--violet-t)}.amber{--c:#b86e00;--t:var(--amber-t)}
.tile{width:78px;height:76px;border-radius:12px;display:grid;place-items:center;flex:none;background:linear-gradient(160deg,color-mix(in srgb,var(--t) 50%,#fff),var(--t));color:var(--c)}
.tile svg{font-size:58px;stroke-width:1.15}
.c{display:flex;gap:20px;padding:19px 18px 17px 20px}
.c .b{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.c h3{font-size:20.5px}.c p{font-size:16px;line-height:1.3;margin:4px 0 14px;text-wrap:pretty}
.btn{margin-top:auto;display:inline-flex;align-items:center;justify-content:center;gap:12px;border-radius:99px;padding:7px 22px;min-height:40px;font-size:16.5px;font-weight:600;line-height:1.2;color:#0b1d22;background:linear-gradient(100deg,color-mix(in srgb,var(--t) 70%,#fff),var(--k,var(--t)));box-shadow:0 2px 4px #2b456633;transition:box-shadow .15s}
.btn svg{font-size:25px;color:var(--c);stroke-width:1.4}
.btn:hover{box-shadow:0 0 0 2px var(--c)}
.green .btn{--k:#a3ecbb}.violet .btn{--k:#d3bcf8;color:#3f0fa3}.amber .btn{--k:#fbd673}
.btn.solid{background:linear-gradient(#0a6cf0,#0457d0);color:#fff;border-radius:9px}.btn.solid svg{color:#fff}
.btn.line{background:#fff;border:1.5px solid var(--c);color:var(--c);box-shadow:none}
.btn.link{background:none;box-shadow:none;color:var(--c);padding-inline:2px;border-radius:5px;gap:9px}
.btn.link span{text-decoration:underline;text-underline-offset:4px}.btn.link:hover{box-shadow:none}.btn.link:hover span{text-decoration-thickness:2px}

.mid{margin-block:36px}
.vid{padding:12px 18px 20px}.vid h2{font-size:26px;margin-inline-start:4px}.vid p{font-size:18px;line-height:1.28;margin:5px 4px 12px;max-width:17em}
.ph{position:relative;display:block;border-radius:12px;overflow:hidden;aspect-ratio:438/147;background:#23333a}
.ph img{width:100%;height:100%;display:block}
.player{aspect-ratio:16/9;background:#000}.player video,.player iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.play{position:absolute;left:50.9%;top:59.9%;width:12.1%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#6d4a3c;border:4px solid #fff;display:grid;place-items:center;transition:background .15s}
.play svg{width:52%;height:52%;fill:#fff;stroke:#fff}
.ph:hover .play{background:var(--teal)}
.flu{padding:15px 18px 22px;display:flex;flex-direction:column}
.flu .st{margin:0 0 16px 4px;font-size:26px}
.lv{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:13px}
.lv a{display:flex;align-items:center;justify-content:center;gap:24px;min-height:78px;border-radius:9px;font-size:23px;font-weight:700;color:#0a1216;background:linear-gradient(100deg,color-mix(in srgb,var(--t) 70%,#fff),var(--t));padding:6px 12px;transition:box-shadow .15s}
.lv a:hover{box-shadow:0 0 0 2px var(--c)}
.lv svg{font-size:52px;color:var(--c);stroke-width:1.15}.lv .amber svg{color:var(--amber)}
.foot{background:#eceef3;border-top:1px solid #e0e3ea}
.foot div{max-width:1240px;margin:auto;padding:9px 46px;min-height:44px;display:flex;align-items:center;gap:12px;font-size:15px;color:#4a5a63}
.foot svg{font-size:27px;color:var(--ink);stroke-width:1.15}.foot b{color:var(--ink);font-weight:600;border-inline-end:1px solid #8b9aa3;padding-inline-end:20px;margin-inline-end:8px}

@container hub (max-width:1180px){
 .bar{padding-inline:24px;gap:12px 18px}nav{gap:4px}nav a{padding-inline:12px;font-size:16px}
 .brand{font-size:21px}.brand svg{font-size:38px}.lang{gap:10px;padding-inline-start:12px}.lang>svg{font-size:28px}.seg a{padding-inline:11px;font-size:15px}
 .c{gap:14px;padding-inline:15px}.tile{width:68px;height:68px}.tile svg{font-size:50px}.c h3{font-size:19px}.c p{font-size:15.5px}
 .btn{padding-inline:13px;gap:8px;font-size:15px}.btn svg{font-size:23px}
}
@container hub (max-width:960px){
 .bar{flex-wrap:wrap}nav{order:3;flex-basis:100%}.lang{margin-inline-start:auto}
 .main{padding-inline:24px}.g3{grid-template-columns:repeat(2,minmax(0,1fr))}.g3>:last-child{grid-column:1/-1}
 .lv a{gap:12px;font-size:20px}.lv svg{font-size:42px}.flu .st,.vid h2{font-size:22px}.hin{padding-inline:24px}.hero .copy{padding-inline-start:20px;margin:0}
}
@container hub (max-width:700px){

 .bar,.main{padding-inline:16px}.g3,.g2,.mid{grid-template-columns:minmax(0,1fr);gap:13px}.g2,.g3{margin-bottom:13px}.end{margin-bottom:28px}.mid{margin-block:28px}
 .st{font-size:23px;gap:11px;margin:0 0 14px 2px}.st svg{font-size:32px;flex:none}.main{padding-top:22px}
 .btn{min-height:44px}.vid{padding-inline:14px}.flu{padding-inline:14px}
}
@container hub (max-width:560px){
 .lang{flex-basis:100%;border:0;padding:0;margin:0}.lang>svg{font-size:30px}.seg{flex:1}.seg a{flex:1 1 auto;padding:10px 6px;min-height:44px}
 nav a{flex:1 1 auto;text-align:center;padding:10px 6px}
 .hin{grid-template-columns:1fr;text-align:center;padding:12px 18px 24px}.wheel{width:200px}.hero .copy{padding:8px 0 0}.hero h1{font-size:29px}
 .lv{gap:10px}.lv a{flex-direction:column;gap:4px;padding:12px 6px}
}
@container hub (max-width:380px){nav{flex-wrap:wrap}.seg span{display:none}.seg abbr{display:inline}}

/* modo edición */
.editing [data-edit]{outline:2px dashed #b4009e;outline-offset:2px;cursor:pointer}
.editing a:not([href]),.editing [data-edit]{cursor:pointer}
.editing [data-edit]:hover,.editing [data-edit].sel{outline-style:solid;outline-width:3px}
.toast{position:fixed;inset-inline:16px;inset-block-end:32px;margin:auto;width:fit-content;max-width:460px;background:#12282d;color:#fff;border-radius:9px;padding:12px 18px;z-index:40;box-shadow:0 5px 20px #0005}
.toast:empty{display:none}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}

`;
