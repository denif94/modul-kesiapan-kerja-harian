// ===== TAMPILAN (otomatis dari Index.src.html) =====
const HTML = "<!DOCTYPE html>\n<html lang=\"id\"><head><base target=\"_top\"><meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"><meta name=\"theme-color\" content=\"#2F5BFF\"><title>Kesiapan Kerja Harian</title>\n<style>\n:root{color-scheme:light dark;--bg:#F4F6FF;--cd:#fff;--ink:#0B1020;--mu:#5A6385;--bd:#E0E5FA;--pr:#2F5BFF;--cy:#00D4FF;--li:#B6FF2E;--am:#FFC400;--rd:#FF3B6E;--on:#fff;--sf:#EAF0FF;--gy:#AEB6D9;--sh:0 6px 20px rgba(47,91,255,.10)}\n@media (prefers-color-scheme:dark){:root{--bg:#0B1020;--cd:#151B33;--ink:#EEF1FF;--mu:#A5ADD6;--bd:#27305A;--pr:#5C86FF;--on:#0B1020;--sf:#1C2549;--gy:#4A5486;--sh:0 6px 20px rgba(0,0,0,.45)}}\n*{box-sizing:border-box}[hidden]{display:none!important}\nbody{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}\na{color:var(--pr);font-weight:700}h1,h2,h3{margin:0;font-weight:800;letter-spacing:-.01em}h2{font-size:20px}h3{font-size:16px}.mu{color:var(--mu);font-size:13px}b{font-weight:700}\n.ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#pb{position:fixed;top:0;left:0;right:0;height:3px;z-index:50;display:none;background:linear-gradient(90deg,var(--cy),var(--li),var(--pr),var(--cy));background-size:200% 100%;animation:pb 1s linear infinite}#pb.on{display:block}@keyframes pb{to{background-position:-200% 0}}\n#toast{position:fixed;left:12px;right:12px;bottom:84px;max-width:480px;margin:auto;padding:12px 14px;border-radius:14px;display:none;z-index:60;font-weight:600;color:#0B1020;box-shadow:var(--sh)}#toast.ok{background:var(--li)}#toast.bad{background:var(--rd)}\n.side{display:none}.col{min-width:0}\n.top{display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--pr);color:var(--on);padding-top:calc(12px + env(safe-area-inset-top))}\n.top .t{flex:1;font-weight:800}.top small{display:block;font-weight:500;opacity:.9;font-size:12px}\n.mk{width:38px;height:38px;border-radius:11px;background:var(--li);color:#0B1020;display:grid;place-items:center;font-weight:900;font-size:13px;letter-spacing:-.02em;flex:none}\n.main{padding:14px 14px 100px;max-width:800px;margin:0 auto}\n.tab{position:fixed;left:0;right:0;bottom:0;display:flex;gap:4px;background:var(--cd);border-top:1px solid var(--bd);padding:6px 8px calc(6px + env(safe-area-inset-bottom));z-index:20}\n.tab button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;color:var(--mu);font:inherit;font-size:11px;font-weight:600;padding:6px 2px;border-radius:12px;position:relative}\n.tab button.on{background:var(--li);color:#0B1020}\nem.nb{font-style:normal;background:var(--rd);color:#0B1020;border-radius:99px;font-size:11px;font-weight:800;padding:0 6px;min-width:18px;text-align:center}\n.tab em.nb{position:absolute;top:2px;right:18%}\n.card{background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:14px;box-shadow:var(--sh);margin:12px 0}\n.grid{display:grid;gap:12px}.k5{grid-template-columns:repeat(2,1fr)}.two{grid-template-columns:1fr}\n.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tp{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 18px;border:0;border-radius:12px;background:var(--pr);color:var(--on);font:inherit;font-weight:700;cursor:pointer;margin:8px 8px 0 0;text-decoration:none}\n.btn:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:none;box-shadow:0 0 0 4px rgba(0,212,255,.55)}\n.btn.g{background:var(--cd);color:var(--ink);border:1.5px solid var(--bd)}.btn.ok{background:var(--li);color:#0B1020}.btn.wa{background:var(--am);color:#0B1020}.btn.no{background:var(--rd);color:#0B1020}.btn.cy{background:var(--cy);color:#0B1020}\n.btn.big{width:100%;min-height:56px;font-size:17px}\ninput,select,textarea{width:100%;min-height:46px;padding:10px 12px;border:1.5px solid var(--bd);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit;font-size:16px}\nlabel{display:block;margin-top:10px;font-size:13px;font-weight:600;color:var(--mu)}\n.b{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:800;color:#0B1020;white-space:nowrap}.b.ok{background:var(--li)}.b.wa{background:var(--am)}.b.no{background:var(--rd)}.b.in{background:var(--cy)}.b.gy{background:var(--sf);color:var(--ink)}\n.chips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.chip{flex:none;border:1.5px solid var(--bd);background:var(--cd);color:var(--ink);border-radius:99px;padding:7px 14px;font:inherit;font-size:13px;font-weight:700}.chip.on{background:var(--cy);border-color:var(--cy);color:#0B1020}\n.stp{display:flex;gap:4px;margin:10px 0}.stp span{flex:1;text-align:center;border-top:4px solid var(--bd);padding-top:3px;font-size:11px;color:var(--mu);font-weight:600}.stp .d{border-color:var(--li);color:var(--ink)}.stp .c{border-color:var(--cy);color:var(--ink);font-weight:800}\n.bar{height:9px;border-radius:9px;background:var(--bd);overflow:hidden}.bar i{display:block;height:100%;border-radius:9px}\n.sbr{display:grid;grid-template-columns:56px 1fr 28px;gap:8px;align-items:center;font-size:12px;margin:5px 0}.sbr b{text-align:right}\n.kpi{border-left:7px solid var(--c);padding:12px 14px;margin:0}.kpi b{display:block;font-size:30px;line-height:1.1;font-weight:900}.kpi span{font-size:12px;color:var(--mu);font-weight:600}\n.note{padding:10px 12px;border-radius:12px;background:var(--sf);font-size:13px;margin:10px 0}.note.no{background:rgba(255,59,110,.14)}.note.wa{background:rgba(255,196,0,.18)}\nimg{max-width:100%;border-radius:10px;border:1px solid var(--bd);background:#fff;margin-top:6px}\ncanvas{width:100%;aspect-ratio:5/2;border:2px dashed var(--gy);border-radius:12px;background:#fff;touch-action:none;display:block}\nsummary{cursor:pointer;color:var(--pr);font-weight:700;margin-top:8px}\n.n{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--li);color:#0B1020;font-size:12px;font-weight:900;margin-right:8px}\n/* wizard */\n.seg{display:flex;gap:6px;margin:8px 0 14px}.seg i{flex:1;height:6px;border-radius:9px;background:var(--bd)}.seg .d{background:var(--li)}.seg .c{background:var(--cy)}\n.q{margin:16px 0}.qt{font-weight:700;margin-bottom:8px}\n.ch{display:grid;gap:8px}.c4{grid-template-columns:repeat(2,1fr)}.c9{grid-template-columns:repeat(9,1fr);gap:5px}\n.ch button{min-height:48px;padding:6px 8px;border:1.5px solid var(--bd);background:var(--bg);color:var(--ink);border-radius:12px;font:inherit;font-size:14px;font-weight:600;line-height:1.2}\n.ch button.on{background:var(--cy);border-color:var(--cy);color:#0B1020;font-weight:800;box-shadow:0 0 0 3px rgba(0,212,255,.3)}\n.kl{display:flex;justify-content:space-between;margin-top:4px;font-size:11px}\n/* login */\n.lg{min-height:calc(100vh / var(--z,1));display:grid;align-content:start}.hero{position:relative;overflow:hidden;background:var(--pr);color:var(--on);padding:34px 24px 40px}.hero p{max-width:380px;opacity:.95}.hero ul{padding:0;list-style:none;margin:18px 0 0;display:none}\n.blob{position:absolute;border-radius:50%}.b1{width:180px;height:180px;background:var(--cy);right:-50px;top:-50px;opacity:.9}.b2{width:90px;height:90px;background:var(--li);right:40px;bottom:-30px}\n.hero .mk{width:48px;height:48px;font-size:16px;margin-bottom:14px}.hero h1{font-size:28px;position:relative}.hero p,.hero .mk{position:relative}\n.lc{padding:22px 18px;max-width:440px;width:100%;margin:0 auto}\n/* tes */\n#ov{position:fixed;inset:0;background:var(--bg);z-index:40;display:none;place-items:center;padding:16px}#ov.on{display:grid}.tw{width:100%;max-width:440px}\n.tq{font-size:38px;font-weight:900;text-align:center;margin:18px 0}.to{display:grid;grid-template-columns:1fr 1fr;gap:10px}.to.g3{grid-template-columns:repeat(3,1fr)}\n.to button{min-height:68px;font-size:24px;font-weight:800;background:var(--cd);border:2.5px solid var(--bd);border-radius:16px;color:var(--ink);display:grid;place-items:center}.to button:active{border-color:var(--cy);background:var(--sf)}\n#ar{position:relative;width:100%;height:min(calc(58vh / var(--z,1)),420px);background:var(--sf);border-radius:20px;overflow:hidden;margin-top:10px}\n.dot{position:absolute;width:58px;height:58px;border-radius:50%;border:0;background:var(--rd);box-shadow:0 0 0 7px rgba(255,59,110,.28)}\n.rbtn{width:100%;height:min(calc(52vh / var(--z,1)),360px);border:0;border-radius:20px;font-size:24px;font-weight:900;color:#0B1020;margin-top:10px}.rbtn.wait{background:var(--am)}.rbtn.go{background:var(--li)}\n.sk{height:90px;border-radius:16px;background:linear-gradient(90deg,var(--sf),var(--bd),var(--sf));background-size:200% 100%;animation:pb 1.2s linear infinite;margin:12px 0}\n.tbl{display:grid;gap:0}.tbl>div{display:grid;grid-template-columns:1.6fr repeat(4,.6fr);gap:6px;padding:9px 0;border-bottom:1px solid var(--bd);align-items:center;font-size:13px}.tbl .h{font-weight:800;color:var(--mu);font-size:12px}\n.lg4{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--mu);margin-top:6px}.lg4 i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}\n.f3{display:grid;grid-template-columns:1fr 1fr;gap:10px}.f3>:first-child{grid-column:1/-1}.k5>.kpi:first-child{grid-column:1/-1}\n.w6 .f3{grid-template-columns:repeat(3,1fr)}.w6 .f3>:first-child,.w6 .k5>.kpi:first-child{grid-column:auto}\n.w6 .k5{grid-template-columns:repeat(3,1fr)}.w6 .hero ul{display:block}\n.dk .shell{display:grid;grid-template-columns:260px 1fr}.dk .top,.dk .tab{display:none}\n.dk .side{display:flex;flex-direction:column;gap:6px;position:sticky;top:0;height:100vh;background:var(--pr);color:var(--on);padding:22px 14px}\n.dk .side .brand{display:flex;gap:10px;align-items:center;font-weight:900;font-size:17px;margin:0 6px 18px}\n.dk .nv{display:flex;gap:12px;align-items:center;border:0;background:none;color:inherit;font:inherit;font-weight:700;padding:12px 14px;border-radius:12px;text-align:left}.dk .nv:hover{background:rgba(255,255,255,.14)}.dk .nv.on{background:var(--li);color:#0B1020}.dk .nv em.nb{margin-left:auto}\n.dk .me{margin-top:auto;padding:12px;border-radius:14px;background:rgba(0,0,0,.18);font-weight:700}.dk .me small{display:block;font-weight:500;opacity:.9}.dk .me button{margin-top:8px;margin-right:6px;border:0;border-radius:9px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;background:var(--cd);color:var(--ink)}\n.dk .main{max-width:1320px;padding:28px 34px 40px;margin:0}.dk .k5{grid-template-columns:repeat(5,1fr)}.dk .two{grid-template-columns:1fr 1fr}.dk .dw{grid-template-columns:2fr 1fr}.dk .cw{grid-template-columns:repeat(2,1fr)}.dk .cw3{grid-template-columns:repeat(3,1fr)}\n.dk .lg{grid-template-columns:1.1fr 1fr;align-items:stretch;align-content:stretch}.dk .hero{padding:60px 56px}.dk .hero h1{font-size:40px}.dk .lc{align-self:center;padding:40px}\n.dk #toast{bottom:24px}.dk .c9{gap:8px}\n</style></head><body>\n<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs>\n<symbol id=\"i-dash\" viewBox=\"0 0 24 24\"><path d=\"M4 20V11M10 20V4M16 20v-6M22 20H2\"/></symbol>\n<symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/></symbol>\n<symbol id=\"i-edit\" viewBox=\"0 0 24 24\"><path d=\"M4 20h4L19 9l-4-4L4 16z\"/></symbol>\n<symbol id=\"i-hist\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></symbol>\n<symbol id=\"i-users\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20c0-4 3-6 7-6s7 2 7 6M16 5a3.5 3.5 0 010 6M18 14c3 .5 4 3 4 6\"/></symbol>\n</defs></svg>\n<div id=\"pb\"></div><div id=\"app\"><div class=\"main\"><div class=\"sk\"></div><div class=\"sk\"></div></div></div><div id=\"ov\"></div><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<script>\nconst $=s=>document.querySelector(s);\nconst e=s=>String(s==null?'':s).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst dt=t=>new Date(t).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});\nconst fd=d=>d.slice(8)+'/'+d.slice(5,7);\nconst HP=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),WAJIB_HP=true;   // false = izinkan foto validasi dari laptop\nconst SA={SIAP:['Siap bekerja','ok'],ISTIRAHAT_1:['Istirahat 1 jam','wa'],ISTIRAHAT_2:['Istirahat 2 jam','wa'],TIDAK:['Tidak diizinkan','no']};\nconst ST={VAL_KELUARGA:'Menunggu keluarga',VAL_SUPERVISOR:'Menunggu supervisor',ISTIRAHAT:'Istirahat',SELESAI:'Selesai',BATAL:'Dibatalkan'};\nconst LB={tidur:'Tidur',fisik:'Fisik',mental:'Mental',reaksi:'Reaksi'};\nconst bd=k=>`<span class=\"b ${SA[k][1]}\">${SA[k][0]}</span>`;\nconst colr=p=>p<=25?'var(--li)':p<=45?'var(--am)':'var(--rd)';\nlet NS=false,tok='',U=null,Q=[],MS={jobsite:[],departemen:[]},D=[],DS=null,TP=null,UL=[],tab='home',mode=null,W={},IM={},FOTO='',FT='',signed=false,busy=0,day='',tm;\nlet FL={st:'ALL',q:''},DF={day:'',js:'',dp:''};\ntry{tok=localStorage.getItem('kkh_tok')||''}catch(_){}\nconst sup=()=>U.role!='KARYAWAN',mgr=()=>U.role=='MANAGER'||U.role=='ADMIN';\nconst call=async(a,p)=>{let r;try{r=await fetch('/api',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+tok},body:JSON.stringify({act:a,p:p||{}})})}catch(x){throw new Error('Gagal terhubung. Periksa koneksi internet Anda.')}\n const j=await r.json().catch(()=>({err:'Respons server tidak valid.'}));if(j.err)throw new Error(j.err);return j.r};\nfunction toast(m,bad){const t=$('#toast');t.textContent=m;t.className=bad?'bad':'ok';t.style.display='block';clearTimeout(tm);tm=setTimeout(()=>t.style.display='none',4200)}\nconst run=async(f,quiet)=>{if(busy)return;busy=1;if(!quiet)$('#pb').className='on';\n try{await f()}catch(x){const m=String(x&&x.message||x).replace(/^(Error|Exception):\\s*/,'');if(/Sesi habis|tidak aktif/.test(m))keluar();if(!quiet||!/Sesi/.test(m))toast(m,1)}\n finally{busy=0;$('#pb').className=''}};\nconst apply=r=>{if(r.list)D=r.list;if(r.tp)TP=r.tp;return r.r};\nfunction setBoot(r){U=r.me;Q=r.form;MS=r.master;D=r.list;TP=r.tp;DS=r.dash||null;day=r.time.slice(0,10);DF.day=day;tab=sup()?'dash':'home';mode=null}\n\nasync function masuk(){await run(async()=>{const r=await call('login',{nik:$('#ln').value,pin:$('#lp').value});tok=r.tok;try{localStorage.setItem('kkh_tok',tok)}catch(_){}setBoot(r);draw()})}\nfunction keluar(){tok='';U=null;mode=null;IM={};try{localStorage.removeItem('kkh_tok')}catch(_){}draw()}\nfunction go(t){tab=t;mode=null;if(t=='users'&&!UL.length)run(async()=>{UL=await call('users');draw()});else draw()}\nasync function refresh(){if(sup()&&tab=='dash')DS=await call('dash',{tanggal:DF.day,jobsite:DF.js,departemen:DF.dp,fresh:1});else D=await call('list',{tanggal:day});draw()}\n\n/* ---------- komponen ---------- */\nfunction head(c){return `<div class=\"tp\"><div><b>${e(c.nama)}</b> <span class=\"mu\">${e(c.nik)}</span><div class=\"mu\">${e(c.js)} · ${e(c.dp)} · ${c.tanggal} · ${e(c.shift)} · tidur ${c.hrs} jam</div></div><span class=\"b ${c.status=='SELESAI'?'ok':c.status=='ISTIRAHAT'?'wa':c.status=='BATAL'?'gy':'in'}\">${ST[c.status]}</span></div>`}\nfunction stp(c){const cur={VAL_KELUARGA:1,VAL_SUPERVISOR:2,ISTIRAHAT:2,SELESAI:4,BATAL:-1}[c.status],lb=['Isi','Keluarga',c.status=='ISTIRAHAT'?'Istirahat':'Supervisor','Hasil'];return cur<0?'':`<div class=\"stp\">${lb.map((s,i)=>`<span class=\"${i<cur?'d':i==cur?'c':''}\">${s}</span>`).join('')}</div>`}\nfunction sbars(sc){return sc?['tidur','fisik','mental','reaksi'].map(k=>`<div class=\"sbr\"><span>${LB[k]}</span><div class=\"bar\"><i style=\"width:${sc[k]}%;background:${colr(sc[k])}\"></i></div><b>${sc[k]}</b></div>`).join(''):''}\nconst ansv=(q,v)=>v===undefined?'-':q.o?q.o[v]:v;\nfunction detail(c,m){return `<details><summary>Jawaban dan tes</summary>${Q.map(q=>m.ans[q.k]===undefined?'':`<div class=\"mu\">${q.t}: <b style=\"color:var(--ink)\">${ansv(q,m.ans[q.k])}</b></div>`).join('')}${m.tes?`<div class=\"mu\">Tes ${(TT[m.tes.t]||{}).nm||m.tes.t}: benar ${m.tes.ok}/${m.tes.n} · rata-rata ${m.tes.rt} ms</div>`:''}${m.essay?`<div class=\"mu\">Catatan: ${e(m.essay)}</div>`:''}</details>`}\nfunction decs(c){return c.kp.map(p=>`<div class=\"mu\">Keputusan ke-${p.r}${p.j=='EDIT'?' (diubah)':''}: ${bd(p.d)} oleh ${e(p.by)}, ${dt(p.at)}${p.note?' — '+e(p.note):''}</div>`).join('')}\nfunction card(c){\n const m=c.ms[c.ms.length-1],k=c.kp[c.kp.length-1];\n let x=`<div class=\"card\" data-s=\"${c.status}\" data-n=\"${e((c.nama+' '+c.nik+' '+c.js+' '+c.dp).toLowerCase())}\">${head(c)}${stp(c)}<div class=\"tp\"><div>Saran otomatis: ${bd(m.rec)}</div><b>${m.pct}%</b></div>${sbars(m.sc)}${m.crit?'<div class=\"note no\">Indikator kritis (tidur &lt; 4 jam / sangat mengantuk / alkohol).</div>':''}${c.warn?'<div class=\"note wa\"><b>Pola buruk 3 hari berturut-turut.</b> Pertimbangkan tindak lanjut.</div>':''}`;\n if(c.val)x+=`<div class=\"mu\">Validasi keluarga: <b style=\"color:var(--ink)\">${e(c.val.by)}</b> (${e(c.val.rel)}) — ${e(c.val.ok)}${c.val.note?' · '+e(c.val.note):''}</div>`;\n x+=detail(c,m)+decs(c);\n if(c.status=='ISTIRAHAT'&&k&&sup()&&!c.own){const t=new Date(k.rest),s=Math.ceil((t-Date.now())/60000);x+=s<=0?`<button class=\"btn cy\" onclick=\"openWiz('${c.id}')\">Ukur ulang</button>`:`<div class=\"note\">Istirahat sisa ± ${s} menit (pukul ${dt(t).slice(-5)}).</div>`}\n if(c.status=='VAL_SUPERVISOR')x+=c.own?'<div class=\"note\">Isian Anda sendiri: harus divalidasi orang lain.</div>':sv(c,m);\n if(mgr()&&!c.own&&(c.status=='SELESAI'||c.status=='ISTIRAHAT'))x+=`<details><summary>Ubah keputusan (manager)</summary><label>Keputusan baru<select id=\"ek${c.id}\">${Object.keys(SA).map(k=>`<option value=\"${k}\">${SA[k][0]}</option>`).join('')}</select></label><label>Alasan perubahan (wajib)<textarea id=\"en${c.id}\" rows=\"2\"></textarea></label><button class=\"btn wa\" onclick=\"ubah('${c.id}')\">Simpan perubahan</button></details>`;\n if(U.role=='ADMIN'&&c.status!='SELESAI'&&c.status!='BATAL')x+=`<details><summary>Batalkan isian (admin)</summary><label>Alasan<input id=\"bx${c.id}\"></label><button class=\"btn no\" onclick=\"batal('${c.id}')\">Batalkan</button></details>`;\n return x+'</div>'}\nfunction sv(c,m){const i=IM[c.id];\n return (i?`<div class=\"row\"><div><div class=\"mu\">Foto · ${dt(i.waktu)}</div><img src=\"${i.foto}\" alt=\"Foto validasi\"></div><div><div class=\"mu\">Tanda tangan</div><img src=\"${i.ttd}\" alt=\"Tanda tangan\"></div></div>`:`<button class=\"btn g\" onclick=\"bukti('${c.id}')\">Lihat foto dan tanda tangan</button>`)\n +`<label>Catatan tindak lanjut (wajib bila lebih longgar dari saran: ${SA[m.rec][0]})<textarea id=\"n${c.id}\" rows=\"2\"></textarea></label>`+Object.keys(SA).map(k=>`<button class=\"btn ${SA[k][1]}\" onclick=\"putus('${c.id}','${k}')\">${SA[k][0]}</button>`).join('')}\nconst setupAdmin=()=>run(async()=>{await call('setup',{kunci:$('#sk').value,pin:$('#sp').value});NS=false;toast('Admin dibuat. Masuk dengan NIK: admin.');draw()});\nconst bukti=id=>run(async()=>{IM[id]=await call('img',{id:id});if(!IM[id])throw new Error('Bukti tidak ditemukan.');draw()});\nconst putus=(id,k)=>run(async()=>{apply(await call('decide',{id:id,keputusan:k,catatan:$('#n'+id).value,tanggal:day}));IM={};toast('Keputusan tersimpan.');draw()});\nconst ubah=id=>run(async()=>{apply(await call('editDecision',{id:id,keputusan:$('#ek'+id).value,catatan:$('#en'+id).value,tanggal:day}));toast('Keputusan diubah.');draw()});\nconst batal=id=>run(async()=>{apply(await call('batal',{id:id,alasan:$('#bx'+id).value,tanggal:day}));toast('Isian dibatalkan.');draw()});\n\n/* ---------- beranda karyawan / isi saya ---------- */\nfunction vhome(){const m=D.filter(c=>c.own).sort((a,b)=>a.at<b.at?1:-1),t=m.find(c=>c.tanggal==day&&c.status!='BATAL');\n let x=`<div class=\"tp\"><div><h2>Halo, ${e(U.nama.split(' ')[0])}</h2><div class=\"mu\">${e(U.jobsite=='*'?'Semua jobsite':U.jobsite)} · ${e(U.departemen=='*'?'Semua departemen':U.departemen)}</div></div></div>`;\n if(!t)x+=`<div class=\"card\" style=\"background:var(--pr);color:var(--on)\"><h3>Siap mulai bekerja hari ini?</h3><p style=\"margin:6px 0 0;opacity:.95\">4 langkah singkat: tidur, fisik, mental, lalu tes reaksi kilat (± 2 menit).</p><button class=\"btn ok big\" style=\"margin-top:14px\" onclick=\"openWiz()\">Mulai cek kesiapan</button></div>`;\n else x+=`<div class=\"card\"><h3>Status hari ini</h3>${cardMini(t)}</div>`;\n const rest=m.filter(c=>c!==t);\n return x+`<div class=\"tp\" style=\"margin-top:18px\"><h3>Riwayat</h3><button class=\"btn g\" style=\"min-height:36px;margin:0\" onclick=\"run(refresh)\">Muat ulang</button></div>`+(rest.map(c=>`<div class=\"card\" style=\"padding:12px\">${cardMini(c)}</div>`).join('')||'<p class=\"mu\">Belum ada riwayat.</p>')}\nfunction cardMini(c){const m=c.ms[c.ms.length-1],k=c.kp[c.kp.length-1];\n let x=`${head(c)}${stp(c)}<div class=\"tp\"><div>Saran otomatis: ${bd(m.rec)}</div><b>${m.pct}%</b></div>${sbars(m.sc)}${decs(c)}`;\n if(c.own&&c.status=='VAL_KELUARGA')x+=`<div class=\"note\">Langkah berikutnya: minta istri/keluarga/kerabat memvalidasi.</div><button class=\"btn big\" onclick=\"openVal('${c.id}')\">Minta validasi keluarga</button>`;\n if(c.status=='ISTIRAHAT'&&k&&c.own){const t=new Date(k.rest),s=Math.ceil((t-Date.now())/60000);x+=s<=0?`<button class=\"btn big cy\" onclick=\"openWiz('${c.id}')\">Ukur ulang sekarang</button>`:`<div class=\"note wa\">Istirahat dulu ± ${s} menit. Ukur ulang mulai pukul ${dt(t).slice(-5)}.</div>`}\n return x}\n\n/* ---------- wizard pengisian ---------- */\nconst STEPS=[['tidur','Tidur dan kantuk'],['fisik','Kondisi fisik'],['mental','Kondisi mental'],['tes','Tes reaksi kilat']];\nfunction openWiz(re){if(!TP){toast('Muat ulang halaman dulu.',1);return}W={k:0,re:re||null,ans:{},sh:'Pagi',t1:'',t2:'',essay:'',tes:null};mode='wiz';draw();scrollTo(0,0)}\nfunction qh(q){return q.kss?`<div class=\"q\"><div class=\"qt\">${q.t}</div><div class=\"ch c9\">${[1,2,3,4,5,6,7,8,9].map(i=>`<button class=\"${W.ans.kss===i?'on':''}\" onclick=\"pk('kss',${i})\">${i}</button>`).join('')}</div><div class=\"mu kl\"><span>1 Segar</span><span>5 Biasa</span><span>9 Nyaris tertidur</span></div></div>`\n :`<div class=\"q\"><div class=\"qt\">${q.t}</div><div class=\"ch c4\">${q.o.map((o,i)=>`<button class=\"${W.ans[q.k]===i?'on':''}\" onclick=\"pk('${q.k}',${i})\">${o}</button>`).join('')}</div></div>`}\nconst pk=(k,i)=>{W.ans[k]=i;draw()};\nfunction vwiz(){const re=!!W.re,st=STEPS[W.k][0];\n let x=`<div class=\"card\"><div class=\"tp\"><b>${re?'Ukur ulang':'Cek kesiapan'}</b><span class=\"mu\">Langkah ${W.k+1} dari 4</span></div><div class=\"seg\">${STEPS.map((s,i)=>`<i class=\"${i<W.k?'d':i==W.k?'c':''}\"></i>`).join('')}</div><h2>${STEPS[W.k][1]}</h2>`;\n if(st=='tidur'&&!re)x+=`<div class=\"qt\" style=\"margin-top:6px\">Shift</div><div class=\"ch\" style=\"grid-template-columns:repeat(3,1fr)\">${['Pagi','Siang','Malam'].map(s=>`<button class=\"${W.sh==s?'on':''}\" onclick=\"W.sh='${s}';draw()\">${s}</button>`).join('')}</div><div class=\"row\"><label>Mulai tidur<input type=\"time\" value=\"${W.t1}\" oninput=\"W.t1=this.value\"></label><label>Bangun<input type=\"time\" value=\"${W.t2}\" oninput=\"W.t2=this.value\"></label></div>`;\n if(st=='tes'){const t=TT[TP.t];x+=W.tes?`<div class=\"note\"><b>Tes selesai.</b> ${t.nm}: benar ${W.tes.ok}/${W.tes.n} · rata-rata ${W.tes.rt} ms</div>`:`<div class=\"note\"><b>${t.nm}</b><br>${t.ds} Sekitar 20 detik, hanya satu kali.</div><button class=\"btn cy big\" onclick=\"startTest()\">Mulai tes</button>`}\n else x+=Q.filter(q=>q.g==st&&!(re&&q.f)).map(qh).join('');\n if(st=='mental')x+=`<label>Catatan / kendala (wajib bila ada jawaban “Sulit”, “Mengganggu”, atau “Cemas/marah”)<textarea rows=\"3\" maxlength=\"300\" oninput=\"W.essay=this.value\">${e(W.essay)}</textarea></label>`;\n return x+`<div style=\"margin-top:14px\">${W.k>0?'<button class=\"btn g\" onclick=\"wBack()\">Kembali</button>':'<button class=\"btn g\" onclick=\"mode=null;draw()\">Batal</button>'}${W.k<3?'<button class=\"btn\" onclick=\"wNext()\">Lanjut</button>':'<button class=\"btn ok\" onclick=\"kirimW()\">Kirim</button>'}</div></div>`}\nfunction wOk(){const st=STEPS[W.k][0],re=!!W.re;\n if(st=='tidur'&&!re&&(!W.t1||!W.t2)){toast('Isi jam mulai tidur dan bangun.',1);return 0}\n if(st=='tes'){if(!W.tes){toast('Selesaikan tes reaksi dulu.',1);return 0}return 1}\n const miss=Q.filter(q=>q.g==st&&!(re&&q.f)).find(q=>W.ans[q.k]===undefined);if(miss){toast('Jawab: '+miss.t,1);return 0}\n if(st=='mental'&&Q.some(q=>q.g=='mental'&&W.ans[q.k]>=2)&&!W.essay.trim()){toast('Tulis singkat kendala Anda di kolom catatan.',1);return 0}\n return 1}\nconst wNext=()=>{if(wOk()){W.k++;draw();scrollTo(0,0)}},wBack=()=>{W.k--;draw()};\nconst kirimW=()=>run(async()=>{if(!wOk())return;const p={tanggal:day,ans:W.ans,essay:W.essay,tes:W.tes,seed:TP.seed};let r;\n if(W.re){p.id=W.re;r=await call('remeasure',p)}else{p.shift=W.sh;p.t1=W.t1;p.t2=W.t2;r=await call('submit',p)}\n apply(r);mode=null;tab=sup()?'home':'home';toast('Terkirim. Lanjutkan validasi keluarga.');draw();scrollTo(0,0)});\n\n/* ---------- tes reaksi (template ringan; jenis tes + seed dipilih server) ---------- */\nconst rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};\nconst ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)),shuf=(r,a)=>{for(let i=a.length-1;i>0;i--){const j=ri(r,0,i);[a[i],a[j]]=[a[j],a[i]]}return a};\nconst med=a=>{a=[...a].sort((x,y)=>x-y);return a.length?a[a.length>>1]:0};\nconst COL=[['MERAH','#FF2E5B'],['BIRU','#2F5BFF'],['HIJAU','#00B96B'],['KUNING','#F2A900']],SN=['Lingkaran','Kotak','Segitiga','Belah ketupat'];\nconst SHP=['<circle cx=\"20\" cy=\"20\" r=\"15\"/>','<rect x=\"6\" y=\"6\" width=\"28\" height=\"28\" rx=\"3\"/>','<path d=\"M20 5L36 34H4z\"/>','<path d=\"M20 3L37 20L20 37L3 20z\"/>'];\nconst shp=(s,c)=>`<svg width=\"46\" height=\"46\" viewBox=\"0 0 40 40\" fill=\"${c}\" aria-hidden=\"true\">${SHP[s]}</svg>`;\nconst TT={\n math:{nm:'Hitung cepat',ds:'Pilih hasil yang benar secepat mungkin.',n:6,mk(r){const a=ri(r,12,68),b=ri(r,3,29),p=r()<.5,x=p?a+b:a-b,o=new Set([x]);while(o.size<4)o.add(x+ri(r,-9,9));return{q:`${a} ${p?'+':'−'} ${b} = ?`,o:shuf(r,[...o]).map(v=>({id:v,h:v})),a:x}}},\n stroop:{nm:'Warna tulisan',ds:'Pilih WARNA tinta tulisan, bukan arti katanya.',n:6,mk(r){const w=ri(r,0,3);let c=ri(r,0,3);if(c==w)c=(c+1)%4;return{q:`<span style=\"color:${COL[c][1]}\">${COL[w][0]}</span>`,o:COL.map((x,i)=>({id:i,h:x[0]})),a:c}}},\n pick:{nm:'Cari gambar',ds:'Ketuk gambar yang sesuai perintah.',n:6,mk(r){const t=[ri(r,0,3),ri(r,0,3)],k=ri(r,0,8),o=[];for(let i=0;i<9;i++){let s,c;do{s=ri(r,0,3);c=ri(r,0,3)}while(i!=k&&s==t[0]&&c==t[1]);if(i==k){s=t[0];c=t[1]}o.push({id:i,h:shp(s,COL[c][1])})}return{q:`<span style=\"font-size:24px\">Ketuk: ${SN[t[0]]} ${COL[t[1]][0].toLowerCase()}</span>`,o:o,a:k,g:1}}},\n dot:{nm:'Titik berpindah',ds:'Ketuk titik merah secepat mungkin setiap kali muncul.',n:8},\n rt:{nm:'Reaksi kilat',ds:'Ketuk layar begitu berubah hijau. Jangan terlalu cepat.',n:5}};\nfunction startTest(){const t=TP.t,sp=TT[t],r=rng(TP.seed),res={t:t,ok:0,err:0,n:sp.n},rts=[],ov=$('#ov');\n ov.className='on';\n const fin=()=>{res.rt=Math.round(med(rts));ov.className='';ov.innerHTML='';W.tes=res;draw()};\n const intro=f=>{ov.innerHTML=`<div class=\"tw card\"><h2>${sp.nm}</h2><p class=\"mu\">${sp.ds}</p><button class=\"btn cy big\" id=\"go\">Mulai</button></div>`;$('#go').onclick=f};\n if(t=='dot'){let i=0;const spawn=()=>{if(i>=sp.n)return fin();i++;$('#tc').textContent=i;const ar=$('#ar'),d=document.createElement('button');d.className='dot';d.setAttribute('aria-label','Titik');d.style.left=ri(r,3,78)+'%';d.style.top=ri(r,3,78)+'%';ar.appendChild(d);const t0=performance.now();let hit=0;const end=()=>{d.remove();setTimeout(spawn,ri(r,300,800))};d.onclick=()=>{hit=1;rts.push(performance.now()-t0);res.ok++;end()};setTimeout(()=>{if(!hit){res.err++;end()}},1500)};\n  intro(()=>{ov.innerHTML=`<div class=\"tw\"><div class=\"mu\">Titik <span id=\"tc\">0</span>/${sp.n}</div><div id=\"ar\"></div></div>`;spawn()});return}\n if(t=='rt'){let i=0;const go=()=>{if(i>=sp.n||res.err>=5)return fin();ov.innerHTML=`<div class=\"tw\"><div class=\"mu\">Percobaan ${i+1}/${sp.n}</div><button id=\"rb\" class=\"rbtn wait\">Tunggu hijau…</button></div>`;const b=$('#rb');let rdy=0,t0,to=setTimeout(()=>{rdy=1;b.className='rbtn go';b.textContent='KETUK!';t0=performance.now()},ri(r,1200,3200));b.onclick=()=>{if(!rdy){clearTimeout(to);res.err++;b.onclick=null;b.textContent='Terlalu cepat! Ulangi…';setTimeout(go,900);return}rts.push(performance.now()-t0);res.ok++;i++;go()}};\n  intro(go);return}\n let i=0;const next=()=>{if(i>=sp.n)return fin();const q=sp.mk(r);i++;\n  ov.innerHTML=`<div class=\"tw\"><div class=\"mu\">${sp.nm} · ${i}/${sp.n}</div><div class=\"tq\">${q.q}</div><div class=\"to ${q.g?'g3':''}\">${q.o.map(o=>`<button data-i=\"${o.id}\">${o.h}</button>`).join('')}</div></div>`;\n  const t0=performance.now();ov.querySelectorAll('button').forEach(b=>b.onclick=()=>{rts.push(performance.now()-t0);b.dataset.i==q.a?res.ok++:res.err++;next()})};\n intro(next)}\n\n/* ---------- validasi keluarga ---------- */\nconst openVal=id=>{FOTO='';FT='';signed=false;mode={t:'val',id:id};draw();scrollTo(0,0)};\nfunction vval(){const c=D.find(x=>x.id==mode.id);\n return `<div class=\"card\"><h2>Validasi keluarga</h2><p class=\"mu\">Untuk: <b style=\"color:var(--ink)\">${e(c.nama)}</b>. Serahkan HP ke validator (istri/suami, keluarga, atau kerabat), lalu ikuti 3 langkah.</p>`+(WAJIB_HP&&!HP?'<div class=\"note no\">Buka dari HP agar foto bisa diambil langsung dengan kamera.</div>':'')\n +`<p><span class=\"n\">1</span><b>Data validator</b></p><label>Nama validator<input id=\"vn\"></label><div class=\"row\"><label>Hubungan<select id=\"vr\"><option>Istri/Suami<option>Keluarga<option>Kerabat</select></label><label>Isian karyawan<select id=\"vo\"><option>Sesuai<option>Sebagian sesuai<option>Tidak sesuai</select></label></div><label>Catatan<textarea id=\"vc\" rows=\"2\"></textarea></label>`\n +`<p><span class=\"n\">2</span><b>Foto langsung (kamera)</b></p><label class=\"btn cy\" id=\"fl\" for=\"ft\" style=\"margin:0\">Ambil foto</label><input id=\"ft\" type=\"file\" accept=\"image/*\" capture=\"user\" hidden onchange=\"foto(this)\"><div id=\"pv\"></div>`\n +`<p><span class=\"n\">3</span><b>Tanda tangan validator</b> · <a href=\"#\" onclick=\"sigInit();return false\">hapus</a></p><canvas id=\"sg\"></canvas>`\n +`<button class=\"btn ok\" onclick=\"kirimVal()\">Kirim validasi</button><button class=\"btn g\" onclick=\"mode=null;draw()\">Batal</button></div>`}\nconst foto=i=>run(async()=>{const f=i.files[0];if(!f)return;\n if(WAJIB_HP&&!HP){i.value='';throw new Error('Foto validasi harus diambil dari HP.')}\n if(f.lastModified>86400000&&Date.now()-f.lastModified>300000){i.value='';throw new Error('Foto harus diambil langsung sekarang, bukan dari galeri.')}\n FT=await call('time');const im=new Image(),u=URL.createObjectURL(f);im.src=u;await im.decode();\n const s=Math.min(1,1024/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;\n const g=c.getContext('2d'),k=D.find(x=>x.id==mode.id);g.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);\n g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,h-30,w,30);g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(FT.slice(0,19).replace('T',' ')+' · '+k.nama+' · '+k.id,8,h-10);\n FOTO=c.toDataURL('image/jpeg',.7);$('#pv').innerHTML=`<img src=\"${FOTO}\" alt=\"Pratinjau foto\">`;$('#fl').textContent='Ulangi foto';i.value=''},1);\nfunction sigInit(){const c=$('#sg');c.width=600;c.height=240;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,600,240);g.lineWidth=4;g.lineCap='round';g.strokeStyle='#000';signed=false;let d=false;\n const pt=v=>{const r=c.getBoundingClientRect();return[(v.clientX-r.left)*600/r.width,(v.clientY-r.top)*240/r.height]};\n c.onpointerdown=v=>{d=true;const[x,y]=pt(v);g.beginPath();g.moveTo(x,y);c.setPointerCapture(v.pointerId)};\n c.onpointermove=v=>{if(!d)return;signed=true;const[x,y]=pt(v);g.lineTo(x,y);g.stroke()};c.onpointerup=()=>{d=false}}\nconst kirimVal=()=>run(async()=>{if(!FOTO)throw new Error('Ambil foto langsung dengan kamera.');if(!signed)throw new Error('Validator belum menandatangani.');\n apply(await call('validateFamily',{id:mode.id,validator:$('#vn').value,hubungan:$('#vr').value,kesesuaian:$('#vo').value,catatan:$('#vc').value,foto:FOTO,ttd:$('#sg').toDataURL('image/png'),fotoWaktu:FT,ua:navigator.userAgent.slice(0,120),tanggal:day}));\n mode=null;FOTO='';toast('Validasi terkirim ke supervisor.');draw();scrollTo(0,0)});\n\n/* ---------- antrean validasi (supervisor+) ---------- */\nfunction vq(){const l=D.filter(c=>!c.own||c.status!='BATAL').sort((a,b)=>(b.status=='VAL_SUPERVISOR')-(a.status=='VAL_SUPERVISOR')||(a.at<b.at?1:-1)),n=s=>l.filter(c=>c.status==s&&!c.own).length;\n const ch=[['ALL','Semua',l.length],['VAL_SUPERVISOR','Perlu validasi',n('VAL_SUPERVISOR')],['VAL_KELUARGA','Tunggu keluarga',n('VAL_KELUARGA')],['ISTIRAHAT','Istirahat',n('ISTIRAHAT')],['SELESAI','Selesai',n('SELESAI')]];\n return `<div class=\"tp\"><h2>Validasi</h2><div class=\"mu\">diperbarui ${new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}</div></div><div class=\"row\"><label>Tanggal<input type=\"date\" value=\"${day}\" onchange=\"setDay(this.value)\"></label><label>Cari nama / NIK<input id=\"qs\" value=\"${e(FL.q)}\" oninput=\"FL.q=this.value;applyF()\" placeholder=\"Cari…\"></label></div>`\n +`<div class=\"chips\">${ch.map(c=>`<button class=\"chip\" data-f=\"${c[0]}\" onclick=\"FL.st='${c[0]}';applyF()\">${c[1]} (${c[2]})</button>`).join('')}</div><div class=\"grid cw\">${l.map(card).join('')||'<p class=\"mu\">Belum ada data untuk tanggal ini.</p>'}</div>`}\nfunction applyF(){const q=FL.q.toLowerCase();document.querySelectorAll('[data-s]').forEach(el=>{el.hidden=!((FL.st=='ALL'||el.dataset.s==FL.st)&&el.dataset.n.includes(q))});document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.f==FL.st))}\nconst setDay=v=>run(async()=>{day=v;D=await call('list',{tanggal:v});draw()});\n\n/* ---------- dashboard (supervisor+) ---------- */\nfunction opts(list,cur,all,scope){const l=scope&&scope!='*'?[scope]:list;return (scope&&scope!='*'?'':`<option value=\"\">${all}</option>`)+l.map(s=>`<option ${s==cur?'selected':''}>${e(s)}</option>`).join('')}\nconst setDF=(k,v)=>run(async()=>{DF[k]=v;DS=await call('dash',{tanggal:DF.day,jobsite:DF.js,departemen:DF.dp});draw()});\nfunction donut(p,c){const r=42,L=2*Math.PI*r;return `<svg viewBox=\"0 0 100 100\" width=\"120\" height=\"120\" role=\"img\" aria-label=\"Kepatuhan ${p}%\"><circle cx=\"50\" cy=\"50\" r=\"${r}\" fill=\"none\" stroke=\"var(--bd)\" stroke-width=\"12\"/><circle cx=\"50\" cy=\"50\" r=\"${r}\" fill=\"none\" stroke=\"${c}\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-dasharray=\"${L*p/100} ${L}\" transform=\"rotate(-90 50 50)\"/><text x=\"50\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"var(--ink)\">${p}%</text></svg>`}\nfunction trend(t){const mx=Math.max(1,...t.map(d=>d.siap+d.ist+d.tidak+d.pend)),H=110,C=[['siap','var(--li)'],['ist','var(--am)'],['tidak','var(--rd)'],['pend','var(--gy)']];\n return `<svg viewBox=\"0 0 300 140\" width=\"100%\" style=\"max-height:230px\" role=\"img\" aria-label=\"Tren 7 hari\">${t.map((d,i)=>{let y=H;const x=i*42+8;return C.map(([k,c])=>{const h=d[k]/mx*H;y-=h;return h?`<rect x=\"${x}\" y=\"${y}\" width=\"30\" height=\"${h}\" rx=\"3\" fill=\"${c}\"/>`:''}).join('')+`<text x=\"${x+15}\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mu)\">${fd(d.d)}</text>`}).join('')}</svg><div class=\"lg4\"><span><i style=\"background:var(--li)\"></i>Siap</span><span><i style=\"background:var(--am)\"></i>Istirahat</span><span><i style=\"background:var(--rd)\"></i>Tidak</span><span><i style=\"background:var(--gy)\"></i>Menunggu</span></div>`}\nfunction vdash(){if(!DS)return '<div class=\"sk\"></div><div class=\"sk\"></div>';const d=DS,k=d.kpi,pc=d.wajib?Math.round(100*d.terisi/d.wajib):(d.terisi?100:0);\n const kp=[['Terisi',d.terisi+(d.wajib?' / '+d.wajib:''),'var(--cy)'],['Siap',k.siap,'var(--li)'],['Istirahat',k.ist,'var(--am)'],['Tidak diizinkan',k.tidak,'var(--rd)'],['Menunggu',k.pend,'var(--gy)']];\n return `<div class=\"tp\"><h2>Dashboard</h2><button class=\"btn g\" style=\"margin:0;min-height:40px\" onclick=\"run(refresh)\">Segarkan</button></div>`\n +`<div class=\"f3\"><label>Tanggal<input type=\"date\" value=\"${DF.day}\" onchange=\"setDF('day',this.value)\"></label><label>Jobsite<select onchange=\"setDF('js',this.value)\">${opts(MS.jobsite,DF.js,'Semua',U.jobsite)}</select></label><label>Departemen<select onchange=\"setDF('dp',this.value)\">${opts(MS.departemen,DF.dp,'Semua',U.departemen)}</select></label></div>`\n +(d.telat?`<div class=\"note wa\"><b>${d.telat} isian</b> menunggu validasi supervisor lebih dari 30 menit. <a href=\"#\" onclick=\"go('val');return false\">Buka antrean</a></div>`:'')\n +`<div class=\"grid k5\" style=\"margin-top:12px\">${kp.map(x=>`<div class=\"card kpi\" style=\"--c:${x[2]}\"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>`\n +`<div class=\"grid dw\"><div class=\"card\"><h3>Tren 7 hari</h3>${trend(d.trend)}</div><div class=\"card\" style=\"text-align:center\"><h3>Kepatuhan pengisian</h3>${donut(pc,'var(--li)')}<div class=\"mu\">${d.belumN} karyawan belum mengisi</div></div></div>`\n +`<div class=\"grid two\"><div class=\"card\"><h3>Rata-rata skor (makin rendah makin baik)</h3>${d.av.tidur==null?'<p class=\"mu\">Belum ada data.</p>':sbars(d.av)}</div><div class=\"card\"><h3>Per jobsite / departemen</h3><div class=\"tbl\"><div class=\"h\"><span>Kelompok</span><span>Isi</span><span>Siap</span><span>Istirahat</span><span>Tidak</span></div>${d.grp.map(g=>`<div><span>${e(g.g)}</span><b>${g.n}</b><span>${g.siap}</span><span>${g.ist}</span><span>${g.tidak}</span></div>`).join('')||'<p class=\"mu\">Belum ada isian.</p>'}</div></div></div>`\n +`<div class=\"grid two\"><div class=\"card\"><h3>Belum mengisi (${d.belumN})</h3><div class=\"chips\" style=\"flex-wrap:wrap;overflow:visible\">${d.belum.map(u=>`<span class=\"b gy\" title=\"${e(u.js+' / '+u.dp)}\">${e(u.nama)}</span>`).join('')||'<span class=\"mu\">Semua sudah mengisi.</span>'}</div></div><div class=\"card\"><h3>Pola buruk 3 hari (${d.pola.length})</h3><div class=\"chips\" style=\"flex-wrap:wrap;overflow:visible\">${d.pola.map(u=>`<span class=\"b no\" title=\"${e(u.js+' / '+u.dp)}\">${e(u.nama)}</span>`).join('')||'<span class=\"mu\">Tidak ada.</span>'}</div></div></div>`}\n\n/* ---------- pengguna & master (manager+) ---------- */\nfunction vusers(){const adm=U.role=='ADMIN',jo=(l,s)=>(s&&s!='*'?'':'<option value=\"\">Pilih…</option><option value=\"*\">Semua</option>')+(s&&s!='*'?[s]:l).map(x=>`<option>${e(x)}</option>`).join('');\n return `<h2>Pengguna</h2><div class=\"grid two\"><div class=\"card\"><h3>Tambah / ubah pengguna</h3><div class=\"row\"><label>NIK<input id=\"un\" autocapitalize=\"off\"></label><label>Nama<input id=\"um\"></label><label>Peran<select id=\"ur\">${['KARYAWAN','SUPERVISOR'].concat(adm?['MANAGER','ADMIN']:[]).map(r=>`<option>${r}</option>`).join('')}</select></label><label>Status<select id=\"ua\"><option value=\"Y\">Aktif<option value=\"T\">Nonaktif</select></label><label>Jobsite<select id=\"uj\">${jo(MS.jobsite,U.jobsite)}</select></label><label>Departemen<select id=\"ud\">${jo(MS.departemen,U.departemen)}</select></label></div><label>PIN 6 angka (kosongkan jika tidak diubah)<input id=\"up\" inputmode=\"numeric\" maxlength=\"6\"></label><button class=\"btn\" onclick=\"simpanU()\">Simpan</button></div>`\n +`<div class=\"card\"><h3>Jobsite dan departemen</h3><div class=\"mu\">Jobsite</div><div class=\"chips\" style=\"flex-wrap:wrap;overflow:visible\">${MS.jobsite.map(x=>`<span class=\"b in\">${e(x)}</span>`).join('')}</div><div class=\"row\"><input id=\"mj\" placeholder=\"Jobsite baru\"><button class=\"btn g\" style=\"margin:0\" onclick=\"addM('JOBSITE','mj')\">Tambah</button></div><div class=\"mu\" style=\"margin-top:10px\">Departemen</div><div class=\"chips\" style=\"flex-wrap:wrap;overflow:visible\">${MS.departemen.map(x=>`<span class=\"b in\">${e(x)}</span>`).join('')}</div><div class=\"row\"><input id=\"md\" placeholder=\"Departemen baru\"><button class=\"btn g\" style=\"margin:0\" onclick=\"addM('DEPARTEMEN','md')\">Tambah</button></div></div></div>`\n +`<label>Cari pengguna<input id=\"us\" oninput=\"fu()\"></label><div class=\"mu\">${UL.length} pengguna</div><div class=\"grid cw3\">${UL.map(u=>`<div class=\"card\" data-u=\"${e((u.nama+' '+u.nik+' '+u.js+' '+u.dp).toLowerCase())}\" onclick=\"isiU('${e(u.nik)}')\" style=\"cursor:pointer\"><div class=\"tp\"><b>${e(u.nama)}</b><span class=\"b ${u.role=='ADMIN'?'no':u.role=='MANAGER'?'wa':u.role=='SUPERVISOR'?'in':'gy'}\">${u.role}</span></div><div class=\"mu\">${e(u.nik)} · ${e(u.js||'-')} / ${e(u.dp||'-')} · ${u.aktif=='Y'?'aktif':'nonaktif'}</div></div>`).join('')}</div>`}\nconst fu=()=>{const q=$('#us').value.toLowerCase();document.querySelectorAll('[data-u]').forEach(el=>el.hidden=!el.dataset.u.includes(q))};\nfunction isiU(n){const u=UL.find(x=>x.nik==n);$('#un').value=u.nik;$('#um').value=u.nama;$('#ur').value=u.role;$('#ua').value=u.aktif;if(u.js)$('#uj').value=u.js;if(u.dp)$('#ud').value=u.dp;$('#up').value='';scrollTo(0,0)}\nconst simpanU=()=>run(async()=>{const r=await call('userSave',{nik:$('#un').value,nama:$('#um').value,role:$('#ur').value,aktif:$('#ua').value,jobsite:$('#uj').value,departemen:$('#ud').value,pin:$('#up').value});UL=r.r;toast('Pengguna tersimpan.');draw()});\nconst addM=(j,id)=>run(async()=>{const r=await call('masterSave',{jenis:j,nama:$('#'+id).value});MS=r.r;toast('Ditambahkan.');draw()});\nfunction vpin(){return `<div class=\"card\" style=\"max-width:420px\"><h2>Ganti PIN</h2><label>PIN lama<input id=\"op\" type=\"password\" inputmode=\"numeric\" maxlength=\"6\"></label><label>PIN baru (6 angka)<input id=\"np\" type=\"password\" inputmode=\"numeric\" maxlength=\"6\"></label><button class=\"btn\" onclick=\"simpanPin()\">Simpan</button><button class=\"btn g\" onclick=\"mode=null;draw()\">Batal</button></div>`}\nconst simpanPin=()=>run(async()=>{await call('pin',{old:$('#op').value,pin:$('#np').value});mode=null;toast('PIN diganti.');draw()});\n\n/* ---------- kerangka halaman ---------- */\nfunction vlogin(){return `<div class=\"lg\"><section class=\"hero\"><div class=\"blob b1\"></div><div class=\"blob b2\"></div><div class=\"mk\">KKH</div><h1>Kesiapan Kerja Harian</h1><p>Cek tidur, kondisi fisik, dan fokus sebelum mulai bekerja. Cepat, jelas, dan aman.</p><ul><li>Pertanyaan singkat dan tes reaksi kilat</li><li>Validasi keluarga dengan foto langsung</li><li>Keputusan supervisor tercatat rapi</li></ul></section><section class=\"lc\"><h2>Masuk</h2><label>NIK<input id=\"ln\" autocapitalize=\"off\" autocomplete=\"username\"></label><label>PIN (6 angka)<input id=\"lp\" type=\"password\" inputmode=\"numeric\" maxlength=\"6\" autocomplete=\"current-password\" onkeydown=\"if(event.key=='Enter')masuk()\"></label><button class=\"btn big\" style=\"margin-top:16px\" onclick=\"masuk()\">Masuk</button><p class=\"mu\">Lupa PIN? Hubungi admin.</p>${NS?`<div class=\"card\"><h3>Pemasangan pertama</h3><p class=\"mu\">Belum ada admin. Masukkan kode setup (dari pengaturan Cloudflare) dan PIN admin baru.</p><label>Kode setup<input id=\"sk\" autocapitalize=\"off\"></label><label>PIN admin (6 angka)<input id=\"sp\" type=\"password\" inputmode=\"numeric\" maxlength=\"6\"></label><button class=\"btn ok\" onclick=\"setupAdmin()\">Buat admin</button></div>`:''}</section></div>`}\nfunction navItems(){const n=[],p=D.filter(c=>c.status=='VAL_SUPERVISOR'&&!c.own).length;\n if(sup()){n.push(['dash','Dashboard','i-dash']);n.push(['val','Validasi','i-check',p||'']);n.push(['home','Isi saya','i-edit'])}else n.push(['home','Beranda','i-edit']);\n if(mgr())n.push(['users','Pengguna','i-users']);return n}\nfunction draw(){const a=$('#app'),y=scrollY;\n if(!U){a.innerHTML=vlogin();return}\n const nv=navItems(),sc=(U.jobsite=='*'?'Semua jobsite':U.jobsite)+' · '+(U.departemen=='*'?'Semua dept':U.departemen);\n const pg=mode=='wiz'?vwiz():mode=='pin'?vpin():mode&&mode.t=='val'?vval():tab=='dash'?vdash():tab=='val'?vq():tab=='users'?vusers():vhome();\n a.innerHTML=`<div class=\"shell\"><aside class=\"side\"><div class=\"brand\"><div class=\"mk\">KKH</div>Kesiapan Kerja</div>${nv.map(n=>`<button class=\"nv ${tab==n[0]?'on':''}\" onclick=\"go('${n[0]}')\"><svg class=\"ic\"><use href=\"#${n[2]}\"/></svg>${n[1]}${n[3]?`<em class=\"nb\">${n[3]}</em>`:''}</button>`).join('')}<div class=\"me\">${e(U.nama)}<small>${U.role} · ${e(sc)}</small><button onclick=\"mode='pin';draw()\">Ganti PIN</button><button onclick=\"keluar()\">Keluar</button></div></aside>`\n +`<div class=\"col\"><header class=\"top\"><div class=\"mk\">KKH</div><div class=\"t\">${e(U.nama)}<small>${U.role} · ${e(sc)}</small></div><button class=\"chip\" onclick=\"mode='pin';draw()\">PIN</button><button class=\"chip\" onclick=\"keluar()\">Keluar</button></header><main class=\"main\">${pg}</main></div>`\n +(nv.length>1&&!mode?`<nav class=\"tab\">${nv.map(n=>`<button class=\"${tab==n[0]?'on':''}\" onclick=\"go('${n[0]}')\"><svg class=\"ic\"><use href=\"#${n[2]}\"/></svg>${n[1]}${n[3]?`<em class=\"nb\">${n[3]}</em>`:''}</button>`).join('')}</nav>`:'')+`</div>`;\n if(mode&&mode.t=='val')sigInit();\n if(!mode&&tab=='val')applyF();\n scrollTo(0,y)}\n/* Pengaman: bila peramban memakai lebar virtual (± 980 px) padahal layar HP sempit, perbesar halaman agar sesuai lebar layar */\nlet LW=0;function fit(){const d=document.documentElement,ua=/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent),mn=Math.min(screen.width,screen.height),mx=Math.max(screen.width,screen.height),ref=innerHeight>=innerWidth?mn:mx,iw=innerWidth;let z=1;\n if(ua&&ref&&iw>ref*1.25)z=iw/ref;d.style.zoom=z>1?z:'';d.style.setProperty('--z',z);const eff=iw/z;d.className=(eff>=900?'dk ':'')+(eff>=640?'w6':'');LW=iw}\nfit();addEventListener('resize',()=>{if(innerWidth!=LW){fit();draw()}});\n(async()=>{if(tok)try{setBoot(await call('boot'))}catch(_){tok='';U=null}if(!U)try{NS=(await call('status')).setup}catch(_){}draw()})();\nsetInterval(()=>{if(U&&!mode&&!busy&&tab!='users'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))run(refresh,1)},60000);\n</script></body></html>\n";

/**
 * KESIAPAN KERJA HARIAN — Cloudflare Worker + D1 (v4)
 * Satu Worker melayani tampilan (HTML) dan API. Data di D1; foto/tanda tangan sementara di D1,
 * lalu diarsipkan ke Google Drive oleh arsip-drive.gs (Apps Script) tiap malam.
 * Rahasia (Settings > Variables and Secrets): TOKEN_SECRET, ARSIP_KEY, SETUP_KEY. Binding D1: DB.
 */
const UTC_OFFSET = 8;      // WITA = 8 (WIB = 7, WIT = 9)
const PBKDF2_ITER = 3000;  // turunkan ke 1000 jika muncul error "CPU limit" saat login
const TOKEN_JAM = 12;      // masa berlaku sesi (jam)
const TZL = (UTC_OFFSET >= 0 ? '+' : '-') + String(Math.abs(UTC_OFFSET)).padStart(2, '0') + ':00';

const QS = [
  { k: 'tdr', g: 'tidur', f: 1, t: 'Kualitas tidur', o: ['Nyenyak', 'Terganggu', 'Buruk', 'Nyaris nol'] },
  { k: 'kss', g: 'tidur', t: 'Kantuk sekarang', kss: 1 },
  { k: 'fis', g: 'fisik', t: 'Badan lelah / pegal', o: ['Tidak', 'Ringan', 'Sedang', 'Berat'] },
  { k: 'kes', g: 'fisik', t: 'Pusing, mual, demam', o: ['Tidak', 'Ringan', 'Sedang', 'Berat'] },
  { k: 'zat', g: 'fisik', f: 1, t: 'Alkohol / obat kantuk (24 jam)', o: ['Tidak', 'Obat ringan', 'Obat kantuk', 'Alkohol'] },
  { k: 'kon', g: 'mental', t: 'Fokus', o: ['Baik', 'Agak turun', 'Sulit', 'Tak bisa'] },
  { k: 'men', g: 'mental', t: 'Beban pikiran', o: ['Tidak', 'Sedikit', 'Mengganggu', 'Berat'] },
  { k: 'moo', g: 'mental', t: 'Emosi', o: ['Tenang', 'Gelisah', 'Cemas/marah', 'Tertekan'] }
];
const LV = { KARYAWAN: 0, SUPERVISOR: 1, MANAGER: 2, ADMIN: 3 };
const JAM = { SIAP: 0, ISTIRAHAT_1: 1, ISTIRAHAT_2: 2, TIDAK: 0 };
const RANK = { SIAP: 0, ISTIRAHAT_1: 1, ISTIRAHAT_2: 2, TIDAK: 3 };
const TESTS = ['math', 'stroop', 'pick', 'dot', 'rt'];
const TN = { math: 6, stroop: 6, pick: 6, dot: 8, rt: 5 };
const TH = { math: [3000, 9000], stroop: [1200, 3500], pick: [1800, 5000], dot: [500, 1400], rt: [300, 700] };
const WRITE = ['submit', 'validateFamily', 'decide', 'editDecision', 'remeasure', 'userSave', 'masterSave', 'pin', 'batal'];
const NOSYNC = ['userSave', 'masterSave', 'pin'];
const LOGGED = ['decide', 'editDecision', 'batal', 'userSave', 'masterSave', 'pin'];
const MAXR = 3;
const SIMPAN_FOTO_HARI = 14;   // foto tetap bisa dilihat di aplikasi selama N hari setelah diarsipkan

class E extends Error {}
const fail = m => { throw new E(m); };
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const enc = new TextEncoder();
const fmt = ms => new Date(ms + UTC_OFFSET * 3600e3).toISOString().slice(0, 19) + TZL;
const now = () => fmt(Date.now());
const addDays = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const b64u = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

/* ---------- database ---------- */
const q = (env, sql, ...a) => env.DB.prepare(sql).bind(...a);
const all = async (env, sql, ...a) => (await q(env, sql, ...a).all()).results;
const one = (env, sql, ...a) => q(env, sql, ...a).first();
const run = (env, sql, ...a) => q(env, sql, ...a).run();
const log = (env, nik, aksi, detail) => run(env, 'INSERT INTO log(waktu,nik,aksi,detail) VALUES(?,?,?,?)', now(), nik, aksi, String(detail || '').slice(0, 200));

/* ---------- keamanan ---------- */
async function hashPin(pin, salt) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  return b64u(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: PBKDF2_ITER }, k, 256));
}
async function hmac(data, secret) {
  if (!secret) throw new Error('TOKEN_SECRET belum diatur');
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
async function mkTok(nik, env) { const d = nik + '|' + (Date.now() + TOKEN_JAM * 3600e3); return b64u(enc.encode(d)) + '.' + await hmac(d, env.TOKEN_SECRET); }
async function readTok(t, env) {
  const [a, s] = String(t || '').split('.'); if (!a || !s) return null;
  let d; try { d = atob(a.replace(/-/g, '+').replace(/_/g, '/')); } catch (x) { return null; }
  if (await hmac(d, env.TOKEN_SECRET) !== s) return null;
  const [nik, exp] = d.split('|'); return Number(exp) > Date.now() ? nik : null;
}
const meOf = u => { const wide = LV[u.role] >= 1; return { nik: u.nik, nama: u.nama, role: u.role, jobsite: u.role == 'ADMIN' ? '*' : (u.jobsite || (wide ? '*' : '')), departemen: u.role == 'ADMIN' ? '*' : (u.departemen || (wide ? '*' : '')) }; };
async function auth(env, tok) {
  const nik = await readTok(tok, env); if (!nik) fail('Sesi habis, silakan masuk lagi.');
  const u = await one(env, 'SELECT * FROM users WHERE nik=? AND aktif=1', nik); if (!u) fail('Akun tidak aktif. Hubungi admin.');
  return meOf(u);
}
const need = (me, min) => { if (LV[me.role] < LV[min]) fail('Tidak diizinkan untuk peran Anda.'); };
const inScope = (me, x) => (me.jobsite == '*' || me.jobsite == x.jobsite) && (me.departemen == '*' || me.departemen == x.departemen);
const guard = (me, c) => { if (c.nik == me.nik) fail('Tidak dapat memvalidasi isian milik sendiri.'); if (!inScope(me, c)) fail('Isian ini di luar jobsite/departemen Anda.'); };
const getCheck = async (env, id) => (await one(env, 'SELECT * FROM pemeriksaan WHERE id=?', String(id || ''))) || fail('Data tidak ditemukan.');

/* ---------- penilaian ---------- */
function score(ans, hrs, tes, re) {
  const g = { tidur: [], fisik: [], mental: [] }, a = {};
  QS.forEach(x => {
    if (re && x.f) return;
    const v = ans ? ans[x.k] : undefined, lo = x.kss ? 1 : 0, hi = x.kss ? 9 : 3;
    if (v === undefined || v === null || v === '' || !Number.isInteger(Number(v)) || Number(v) < lo || Number(v) > hi) fail('Lengkapi semua pertanyaan.');
    a[x.k] = Number(v); g[x.g].push(x.kss ? (a[x.k] - 1) / 8 : a[x.k] / 3);
  });
  if (hrs != null) g.tidur.push(hrs >= 7 ? 0 : hrs >= 6 ? 1 / 3 : hrs >= 4.5 ? 2 / 3 : 1);
  const m = x => Math.round(100 * x.reduce((s, y) => s + y, 0) / x.length);
  const sc = { tidur: m(g.tidur), fisik: m(g.fisik), mental: m(g.mental), reaksi: tes.R };
  const W = { tidur: .3, fisik: .2, mental: .25, reaksi: .25 };
  let ws = 0, t = 0; Object.keys(W).forEach(k => { ws += W[k]; t += W[k] * sc[k]; });
  const pct = Math.round(t / ws), crit = (hrs != null && hrs < 4) || a.kss >= 8 || a.zat == 3;
  let r = pct > 60 ? 3 : pct > 45 ? 2 : pct > 25 ? 1 : 0;
  if (Math.max(sc.tidur, sc.fisik, sc.mental, sc.reaksi) >= 70 && r < 3) r++;
  if (crit) r = 3;
  return { a, sc, pct, crit, rec: ['SIAP', 'ISTIRAHAT_1', 'ISTIRAHAT_2', 'TIDAK'][r], needEssay: a.kon >= 2 || a.men >= 2 || a.moo >= 2 };
}
async function cekTes(env, me, t, seed) {
  const tp = await one(env, 'SELECT t,seed,exp FROM tp WHERE nik=?', me.nik); t = t || {};
  if (!tp || tp.exp < Date.now() || tp.seed != seed || tp.t != t.t) fail('Sesi tes kedaluwarsa. Muat ulang halaman.');
  const n = TN[t.t], ok = Number(t.ok), er = Number(t.err), g = TH[t.t][0], b = TH[t.t][1], rt = ok > 0 ? Number(t.rt) : b;
  if (![ok, er, rt].every(Number.isFinite) || ok < 0 || er < 0 || ok > n || ok + er > n + (t.t == 'rt' ? 5 : 0) || (ok > 0 && (rt < 120 || rt > 20000))) fail('Hasil tes tidak valid. Ulangi tes.');
  return { t: t.t, ok, n, err: er, rt: Math.round(rt), R: Math.round(100 * (.6 * (1 - ok / n) + .4 * Math.min(1, Math.max(0, (rt - g) / (b - g))))) };
}
function pola(rows) {   // 3 hari berurutan dengan skor total > 45 atau tidur < 6 jam
  const by = {}, out = {}; rows.forEach(r => { if (r.status != 'BATAL') (by[r.nik] = by[r.nik] || []).push(r); });
  Object.keys(by).forEach(n => {
    const a = by[n].sort((x, y) => x.tanggal < y.tanggal ? -1 : 1).slice(-3);
    if (a.length == 3 && addDays(a[0].tanggal, 1) == a[1].tanggal && addDays(a[1].tanggal, 1) == a[2].tanggal && a.every(r => Number(r.s_total) > 45 || (r.durasi != null && Number(r.durasi) < 6))) out[n] = 1;
  });
  return out;
}
const insUkur = (env, id, r, s, essay, by, tes) => q(env, 'INSERT INTO pengukuran(id,id_pem,ronde,jawaban,esai,skor,kritis,saran,diisi_oleh,waktu,tes_json,skor_json) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
  id + '-' + r, id, r, JSON.stringify(s.a), String(essay || '').trim().slice(0, 600), s.pct, s.crit ? 1 : 0, s.rec, by, now(), JSON.stringify(tes), JSON.stringify(s.sc));

/* ---------- aksi ---------- */
const A = {
  async status(env) { return { setup: !(await one(env, "SELECT 1 x FROM users WHERE role='ADMIN' AND aktif=1")) }; },
  async setup(env, p) {   // membuat admin pertama; juga dipakai bila PIN admin lupa (lihat panduan)
    if (!env.SETUP_KEY || String(p.kunci || '') !== env.SETUP_KEY) fail('Kode setup salah.');
    if (await one(env, "SELECT 1 x FROM users WHERE role='ADMIN' AND aktif=1")) fail('Admin sudah ada.');
    const pin = String(p.pin || ''); if (!/^\d{6}$/.test(pin)) fail('PIN harus 6 angka.');
    const salt = crypto.randomUUID(), h = await hashPin(pin, salt);
    await run(env, "INSERT INTO users(nik,nama,role,pin_hash,salt,aktif,jobsite,departemen,dibuat) VALUES('admin','Administrator','ADMIN',?,?,1,'*','*',?) ON CONFLICT(nik) DO UPDATE SET pin_hash=excluded.pin_hash,salt=excluded.salt,aktif=1,role='ADMIN'", h, salt, now());
    await run(env, "DELETE FROM gagal WHERE nik='admin'"); await log(env, 'admin', 'setup', 'admin dibuat');
    return true;
  },
  async login(env, p) {
    const nik = String(p.nik || '').trim().toLowerCase(), pin = String(p.pin || ''), t = Date.now();
    const g = await one(env, 'SELECT n,sampai FROM gagal WHERE nik=?', nik);
    if (g && g.sampai > t && g.n >= 5) fail('Terlalu banyak percobaan gagal. Coba lagi 10 menit.');
    const u = await one(env, 'SELECT * FROM users WHERE lower(nik)=? AND aktif=1', nik);
    const ok = u ? (await hashPin(pin, u.salt)) === u.pin_hash : (await hashPin(pin, 'x'), false);
    if (!ok) {
      const n = (g && g.sampai > t ? g.n : 0) + 1;
      await run(env, 'INSERT INTO gagal(nik,n,sampai) VALUES(?,?,?) ON CONFLICT(nik) DO UPDATE SET n=excluded.n,sampai=excluded.sampai', nik, n, t + 600000);
      if (n >= 5) await log(env, nik, 'terkunci', '5x salah PIN');
      fail('NIK atau PIN salah.');
    }
    await run(env, 'DELETE FROM gagal WHERE nik=?', nik);
    const me = meOf(u);
    return Object.assign({ tok: await mkTok(u.nik, env) }, await A.boot(env, me, {}));   // satu panggilan: login + semua data layar pertama
  },
  async boot(env, me) {
    const t = now(), d = t.slice(0, 10), sup = LV[me.role] >= 1;
    const [master, list, tp, dash] = await Promise.all([A.master(env), A.list(env, me, { tanggal: d }), A.tp(env, me), sup ? A.dash(env, me, { tanggal: d }) : null]);
    const o = { me, form: QS, time: t, master, list, tp }; if (dash) o.dash = dash; return o;
  },
  async me(env, me) { return me; },
  async time() { return now(); },
  async master(env) {
    const r = await all(env, 'SELECT jenis,nama FROM master ORDER BY nama');
    return { jobsite: r.filter(x => x.jenis == 'JOBSITE').map(x => x.nama), departemen: r.filter(x => x.jenis == 'DEPARTEMEN').map(x => x.nama) };
  },
  async tp(env, me) {   // tes reaksi acak untuk pengisian berikutnya (dipilih server)
    const t = Date.now(), r = await one(env, 'SELECT t,seed,exp FROM tp WHERE nik=?', me.nik);
    if (r && r.exp > t) return { t: r.t, seed: r.seed };
    const tp = { t: TESTS[Math.floor(Math.random() * TESTS.length)], seed: Math.floor(Math.random() * 1e9) };
    await run(env, 'INSERT INTO tp(nik,t,seed,exp) VALUES(?,?,?,?) ON CONFLICT(nik) DO UPDATE SET t=excluded.t,seed=excluded.seed,exp=excluded.exp', me.nik, tp.t, tp.seed, t + 7200000);
    return tp;
  },

  async list(env, me, p) {
    const sup = LV[me.role] >= 1, today = now().slice(0, 10), tgl = String(p.tanggal || '').slice(0, 10) || today;
    const open = c => c.status != 'SELESAI' && c.status != 'BATAL';
    const from = addDays(sup ? tgl : today, sup ? -7 : -30), w = sup ? '' : ' AND p.nik=?', x = sup ? [] : [me.nik];
    const [rows, pg, va, kp] = await Promise.all([
      all(env, 'SELECT * FROM pemeriksaan p WHERE p.tanggal>=?' + w + ' ORDER BY p.dibuat DESC LIMIT 1500', from, ...x),
      all(env, 'SELECT g.* FROM pengukuran g JOIN pemeriksaan p ON p.id=g.id_pem WHERE p.tanggal>=?' + w, from, ...x),
      all(env, 'SELECT v.id_pem,v.validator,v.hubungan,v.kesesuaian,v.catatan FROM validasi v JOIN pemeriksaan p ON p.id=v.id_pem WHERE p.tanggal>=?' + w, from, ...x),
      all(env, 'SELECT k.* FROM keputusan k JOIN pemeriksaan p ON p.id=k.id_pem WHERE p.tanggal>=?' + w + ' ORDER BY k.id', from, ...x)]);
    const pl = sup ? pola(rows) : {};
    const l = rows.filter(c => c.nik == me.nik || (sup && inScope(me, c) && (c.tanggal == tgl || open(c)))).slice(0, 150);
    return l.map(c => ({
      id: c.id, tanggal: c.tanggal, nik: c.nik, nama: c.nama, shift: c.shift, js: c.jobsite, dp: c.departemen, t1: c.jam_tidur, t2: c.jam_bangun, hrs: c.durasi,
      status: c.status, ronde: c.ronde, own: c.nik == me.nik, at: c.dibuat, warn: pl[c.nik] ? 1 : 0,
      ms: pg.filter(r => r.id_pem == c.id).map(r => ({ r: r.ronde, ans: JSON.parse(r.jawaban), essay: r.esai, pct: r.skor, crit: !!r.kritis, rec: r.saran, sc: JSON.parse(r.skor_json || 'null'), tes: JSON.parse(r.tes_json || 'null') })),
      val: va.filter(r => r.id_pem == c.id).map(r => ({ by: r.validator, rel: r.hubungan, ok: r.kesesuaian, note: r.catatan }))[0] || null,
      kp: kp.filter(r => r.id_pem == c.id).map(r => ({ r: r.ronde, d: r.keputusan, note: r.catatan, by: r.oleh_nama, at: r.waktu, rest: r.istirahat_sampai, j: r.jenis }))
    }));
  },

  async dash(env, me, p) {
    need(me, 'SUPERVISOR');
    const tgl = String(p.tanggal || '').slice(0, 10) || now().slice(0, 10), js = String(p.jobsite || ''), dp = String(p.departemen || '');
    const ok = r => inScope(me, r) && (!js || r.jobsite == js) && (!dp || r.departemen == dp);
    const bk = r => { const s = r.status == 'SELESAI' ? r.keputusan_akhir : r.status; return s == 'SIAP' ? 'siap' : s == 'TIDAK' ? 'tidak' : s == 'ISTIRAHAT' ? 'ist' : 'pend'; };
    const [rs, us] = await Promise.all([
      all(env, "SELECT id,tanggal,nik,nama,status,keputusan_akhir,jobsite,departemen,s_tidur,s_fisik,s_mental,s_reaksi,s_total,durasi,dibuat FROM pemeriksaan WHERE tanggal>=? AND tanggal<=? AND status!='BATAL'", addDays(tgl, -6), tgl),
      all(env, "SELECT nik,nama,jobsite,departemen FROM users WHERE role='KARYAWAN' AND aktif=1")]);
    const all7 = rs.filter(ok), td = all7.filter(r => r.tanggal == tgl), kpi = { siap: 0, ist: 0, tidak: 0, pend: 0 }, grp = {};
    td.forEach(r => { const b = bk(r), k = r.jobsite + ' / ' + r.departemen, g = grp[k] = grp[k] || { g: k, n: 0, siap: 0, ist: 0, tidak: 0, pend: 0 }; kpi[b]++; g.n++; g[b]++; });
    const trend = []; for (let i = 6; i >= 0; i--) { const d = addDays(tgl, -i), t = { d, siap: 0, ist: 0, tidak: 0, pend: 0 }; all7.filter(r => r.tanggal == d).forEach(r => t[bk(r)]++); trend.push(t); }
    const av = k => { const v = td.map(r => r['s_' + k]).filter(x => x !== null && x !== undefined).map(Number); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
    const wajib = us.filter(ok), done = {}; td.forEach(r => done[r.nik] = 1);
    const belum = wajib.filter(u => !done[u.nik]), pl = pola(all7);
    return {
      tgl, at: now(), kpi, terisi: td.length, wajib: wajib.length, belumN: belum.length,
      belum: belum.slice(0, 60).map(u => ({ nik: u.nik, nama: u.nama, js: u.jobsite, dp: u.departemen })),
      grp: Object.keys(grp).map(k => grp[k]).sort((a, b) => b.n - a.n), trend,
      av: { tidur: av('tidur'), fisik: av('fisik'), mental: av('mental'), reaksi: av('reaksi') },
      pola: Object.keys(pl).map(n => { const r = all7.find(x => x.nik == n); return { nik: n, nama: r.nama, js: r.jobsite, dp: r.departemen }; }),
      telat: td.filter(r => r.status == 'VAL_SUPERVISOR' && Date.now() - new Date(r.dibuat).getTime() > 1800000).length
    };
  },

  async submit(env, me, p) {
    if (!/^\d\d:\d\d$/.test(p.t1 || '') || !/^\d\d:\d\d$/.test(p.t2 || '')) fail('Isi jam mulai tidur dan jam bangun.');
    if (!['Pagi', 'Siang', 'Malam'].includes(p.shift)) fail('Pilih shift.');
    const tgl = now().slice(0, 10);
    if (await one(env, "SELECT id FROM pemeriksaan WHERE nik=? AND tanggal=? AND status!='BATAL'", me.nik, tgl)) fail('Anda sudah mengisi hari ini.');
    const mn = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3)), d = (mn(p.t2) - mn(p.t1) + 1440) % 1440, hrs = Math.round(d / 6) / 10;
    if (d < 30 || d > 960) fail('Periksa kembali jam tidur dan jam bangun.');
    const tes = await cekTes(env, me, p.tes, p.seed), s = score(p.ans, hrs, tes, false);
    if (s.needEssay && !String(p.essay || '').trim()) fail('Jelaskan singkat kendala Anda (kolom catatan).');
    const id = crypto.randomUUID().slice(0, 8), js = me.jobsite == '*' ? '-' : (me.jobsite || '-'), dp = me.departemen == '*' ? '-' : (me.departemen || '-');
    try {
      await env.DB.batch([
        q(env, 'INSERT INTO pemeriksaan(id,tanggal,nik,nama,shift,jam_tidur,jam_bangun,durasi,status,ronde,dibuat,jobsite,departemen,tes,s_tidur,s_fisik,s_mental,s_reaksi,s_total,saran) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
          id, tgl, me.nik, me.nama, p.shift, p.t1, p.t2, hrs, 'VAL_KELUARGA', 1, now(), js, dp, tes.t, s.sc.tidur, s.sc.fisik, s.sc.mental, s.sc.reaksi, s.pct, s.rec),
        insUkur(env, id, 1, s, p.essay, me.nik, tes)]);
    } catch (x) { if (/UNIQUE/i.test(String(x.message))) fail('Anda sudah mengisi hari ini.'); throw x; }
    await run(env, 'DELETE FROM tp WHERE nik=?', me.nik);
    return id;
  },

  async validateFamily(env, me, p) {
    const c = await getCheck(env, p.id);
    if (c.nik != me.nik) fail('Hanya pemilik isian yang dapat meminta validasi.');
    if (c.status != 'VAL_KELUARGA') fail('Isian ini tidak sedang menunggu validasi keluarga.');
    const v = String(p.validator || '').trim();
    if (!v) fail('Isi nama validator.');
    if (v.toLowerCase() == c.nama.toLowerCase()) fail('Validator tidak boleh diri sendiri.');
    if (!['Istri/Suami', 'Keluarga', 'Kerabat'].includes(p.hubungan) || !['Sesuai', 'Sebagian sesuai', 'Tidak sesuai'].includes(p.kesesuaian)) fail('Pilihan tidak valid.');
    const foto = String(p.foto || ''), ttd = String(p.ttd || '');
    if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(foto) || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(ttd)) fail('Foto langsung dan tanda tangan wajib.');
    if (foto.length > 1.5e6 || ttd.length > 4e5) fail('Ukuran foto/tanda tangan terlalu besar.');
    const dd = Math.abs(Date.now() - new Date(p.fotoWaktu).getTime());
    if (isNaN(dd) || dd > 900000) fail('Waktu foto tidak valid (maks. 15 menit). Ambil foto ulang.');
    const hs = hex(await crypto.subtle.digest('SHA-256', enc.encode(foto)));
    if (await one(env, 'SELECT 1 x FROM validasi WHERE foto_hash=?', hs)) fail('Foto ini pernah dipakai. Ambil foto baru.');
    await env.DB.batch([
      q(env, 'INSERT INTO validasi(id_pem,validator,hubungan,kesesuaian,catatan,waktu_foto,waktu_server,foto_hash,perangkat) VALUES(?,?,?,?,?,?,?,?,?)', c.id, v, p.hubungan, p.kesesuaian, String(p.catatan || '').slice(0, 500), String(p.fotoWaktu), now(), hs, String(p.ua || '').slice(0, 120)),
      q(env, "INSERT INTO media(id_pem,jenis,data) VALUES(?,'foto',?)", c.id, foto), q(env, "INSERT INTO media(id_pem,jenis,data) VALUES(?,'ttd',?)", c.id, ttd),
      q(env, "UPDATE pemeriksaan SET status='VAL_SUPERVISOR' WHERE id=?", c.id)]);
  },

  async img(env, me, p) {
    const c = await getCheck(env, p.id);
    if (c.nik != me.nik) { need(me, 'SUPERVISOR'); if (!inScope(me, c)) fail('Di luar cakupan Anda.'); }
    const m = await all(env, 'SELECT jenis,data FROM media WHERE id_pem=?', c.id), v = await one(env, 'SELECT waktu_foto FROM validasi WHERE id_pem=?', c.id);
    const f = m.find(x => x.jenis == 'foto'), t = m.find(x => x.jenis == 'ttd');
    if (!f || !t) fail('Foto sudah dipindah ke arsip Google Drive (lihat folder arsip).');
    return { foto: f.data, ttd: t.data, waktu: v ? v.waktu_foto : '' };
  },

  async decide(env, me, p) {
    need(me, 'SUPERVISOR');
    const c = await getCheck(env, p.id), note = String(p.catatan || '').trim().slice(0, 500);
    guard(me, c);
    if (c.status != 'VAL_SUPERVISOR') fail('Isian ini tidak sedang menunggu validasi supervisor.');
    if (!has(JAM, p.keputusan)) fail('Keputusan tidak valid.');
    const h = JAM[p.keputusan];
    if (h && c.ronde >= MAXR) fail('Sudah pengukuran ke-' + MAXR + ': pilih Siap atau Tidak diizinkan.');
    const m = await one(env, 'SELECT saran FROM pengukuran WHERE id=?', c.id + '-' + c.ronde), va = await one(env, 'SELECT kesesuaian FROM validasi WHERE id_pem=?', c.id);
    if (!note && ((m && RANK[p.keputusan] < RANK[m.saran]) || (va && va.kesesuaian == 'Tidak sesuai' && p.keputusan == 'SIAP'))) fail('Keputusan berbeda dari saran otomatis / validasi keluarga: catatan alasan wajib diisi.');
    await env.DB.batch([
      q(env, 'INSERT INTO keputusan(id_pem,ronde,keputusan,catatan,oleh_nik,oleh_nama,waktu,istirahat_sampai,jenis) VALUES(?,?,?,?,?,?,?,?,?)', c.id, c.ronde, p.keputusan, note, me.nik, me.nama, now(), h ? fmt(Date.now() + h * 3600e3) : '', 'KEPUTUSAN'),
      h ? q(env, "UPDATE pemeriksaan SET status='ISTIRAHAT' WHERE id=?", c.id) : q(env, "UPDATE pemeriksaan SET status='SELESAI',keputusan_akhir=? WHERE id=?", p.keputusan, c.id)]);
  },

  async editDecision(env, me, p) {   // manager/admin: ubah keputusan supervisor (riwayat lama tetap tersimpan)
    need(me, 'MANAGER');
    const c = await getCheck(env, p.id), note = String(p.catatan || '').trim().slice(0, 500);
    guard(me, c);
    if (c.status != 'SELESAI' && c.status != 'ISTIRAHAT') fail('Hanya keputusan yang sudah ditetapkan yang dapat diedit.');
    if (!note) fail('Catatan alasan perubahan wajib diisi.');
    if (!has(JAM, p.keputusan)) fail('Keputusan tidak valid.');
    const h = JAM[p.keputusan];
    if (h && c.ronde >= MAXR) fail('Sudah pengukuran ke-' + MAXR + ': pilih Siap atau Tidak diizinkan.');
    await env.DB.batch([
      q(env, 'INSERT INTO keputusan(id_pem,ronde,keputusan,catatan,oleh_nik,oleh_nama,waktu,istirahat_sampai,jenis) VALUES(?,?,?,?,?,?,?,?,?)', c.id, c.ronde, p.keputusan, note, me.nik, me.nama, now(), h ? fmt(Date.now() + h * 3600e3) : '', 'EDIT'),
      h ? q(env, "UPDATE pemeriksaan SET status='ISTIRAHAT',keputusan_akhir='',arsip=0 WHERE id=?", c.id) : q(env, "UPDATE pemeriksaan SET status='SELESAI',keputusan_akhir=?,arsip=0 WHERE id=?", p.keputusan, c.id)]);
  },

  async remeasure(env, me, p) {
    const c = await getCheck(env, p.id);
    if (c.nik != me.nik) { need(me, 'SUPERVISOR'); if (!inScope(me, c)) fail('Di luar cakupan Anda.'); }
    if (c.status != 'ISTIRAHAT') fail('Isian ini tidak dalam masa istirahat.');
    const k = await one(env, 'SELECT istirahat_sampai FROM keputusan WHERE id_pem=? AND ronde=? ORDER BY id DESC LIMIT 1', c.id, c.ronde);
    if (!k || new Date(k.istirahat_sampai) > new Date()) fail('Waktu istirahat belum selesai.');
    const tes = await cekTes(env, me, p.tes, p.seed), s = score(p.ans, null, tes, true);
    if (s.needEssay && !String(p.essay || '').trim()) fail('Jelaskan singkat kendala Anda (kolom catatan).');
    const r = c.ronde + 1;
    await env.DB.batch([insUkur(env, c.id, r, s, p.essay, me.nik, tes),
      q(env, "UPDATE pemeriksaan SET ronde=?,status='VAL_SUPERVISOR',tes=?,s_tidur=?,s_fisik=?,s_mental=?,s_reaksi=?,s_total=?,saran=? WHERE id=?", r, tes.t, s.sc.tidur, s.sc.fisik, s.sc.mental, s.sc.reaksi, s.pct, s.rec, c.id)]);
    await run(env, 'DELETE FROM tp WHERE nik=?', me.nik);
  },

  async pin(env, me, p) {
    const u = await one(env, 'SELECT * FROM users WHERE nik=?', me.nik), old = String(p.old || '');
    if ((await hashPin(old, u.salt)) !== u.pin_hash) fail('PIN lama salah.');
    if (!/^\d{6}$/.test(String(p.pin || '')) || p.pin == old) fail('PIN baru harus 6 angka dan berbeda dari yang lama.');
    const salt = crypto.randomUUID();
    await run(env, 'UPDATE users SET pin_hash=?,salt=? WHERE nik=?', await hashPin(String(p.pin), salt), salt, me.nik);
  },

  async batal(env, me, p) {
    need(me, 'ADMIN');
    const c = await getCheck(env, p.id), alasan = String(p.alasan || '').trim();
    if (!alasan) fail('Isi alasan pembatalan.');
    if (c.status == 'SELESAI' || c.status == 'BATAL') fail('Isian yang sudah selesai/batal tidak dapat dibatalkan.');
    await run(env, "UPDATE pemeriksaan SET status='BATAL' WHERE id=?", c.id);
    await log(env, me.nik, 'batal-detail', c.id + ': ' + alasan);
  },

  async users(env, me) {
    need(me, 'MANAGER');
    const r = await all(env, 'SELECT nik,nama,role,aktif,jobsite,departemen FROM users ORDER BY nama');
    return r.filter(u => me.role == 'ADMIN' || (LV[u.role] < 2 && inScope(me, u))).map(u => ({ nik: u.nik, nama: u.nama, role: u.role, aktif: u.aktif ? 'Y' : 'T', js: u.jobsite, dp: u.departemen }));
  },
  async userSave(env, me, p) {
    need(me, 'MANAGER');
    const nik = String(p.nik || '').trim(), pin = String(p.pin || ''), role = p.role, mst = await A.master(env), adm = me.role == 'ADMIN';
    let js = String(p.jobsite || '').trim(), dp = String(p.departemen || '').trim();
    if (!/^[A-Za-z0-9._-]{2,20}$/.test(nik)) fail('NIK 2–20 karakter (huruf/angka).');
    if (!String(p.nama || '').trim() || !has(LV, role)) fail('Nama dan peran wajib diisi.');
    if (!adm && LV[role] >= 2) fail('Manager hanya dapat mengelola Karyawan dan Supervisor.');
    if (pin && !/^\d{6}$/.test(pin)) fail('PIN harus 6 angka.');
    if (role == 'ADMIN') { js = '*'; dp = '*'; }
    else {
      if (role == 'MANAGER') { js = js || '*'; dp = dp || '*'; }
      if (js != '*' && !mst.jobsite.includes(js)) fail('Pilih jobsite yang terdaftar.');
      if (dp != '*' && !mst.departemen.includes(dp)) fail('Pilih departemen yang terdaftar.');
      if (role == 'KARYAWAN' && (js == '*' || dp == '*')) fail('Karyawan harus punya jobsite dan departemen tertentu.');
      if (role == 'SUPERVISOR' && js == '*') fail('Supervisor harus punya jobsite tertentu.');
      if (!adm && !inScope(me, { jobsite: js, departemen: dp })) fail('Di luar jobsite/departemen Anda.');
    }
    if (nik.toLowerCase() == me.nik.toLowerCase() && (role != me.role || p.aktif != 'Y')) fail('Tidak dapat mengubah peran/status akun sendiri.');
    const u = await one(env, 'SELECT * FROM users WHERE lower(nik)=?', nik.toLowerCase());
    if (!u) {
      if (!pin) fail('PIN wajib untuk pengguna baru.');
      const salt = crypto.randomUUID();
      await run(env, 'INSERT INTO users(nik,nama,role,pin_hash,salt,aktif,jobsite,departemen,dibuat) VALUES(?,?,?,?,?,1,?,?,?)', nik, p.nama.trim(), role, await hashPin(pin, salt), salt, js, dp, now());
    } else {
      if (!adm && LV[u.role] >= 2) fail('Akun Manager/Admin hanya dapat diubah admin.');
      await run(env, 'UPDATE users SET nama=?,role=?,aktif=?,jobsite=?,departemen=? WHERE nik=?', p.nama.trim(), role, p.aktif == 'Y' ? 1 : 0, js, dp, u.nik);
      if (pin) { const salt = crypto.randomUUID(); await run(env, 'UPDATE users SET pin_hash=?,salt=? WHERE nik=?', await hashPin(pin, salt), salt, u.nik); }
      await run(env, 'DELETE FROM gagal WHERE nik=?', nik.toLowerCase());
    }
    return A.users(env, me);
  },
  async masterSave(env, me, p) {
    need(me, 'MANAGER');
    const jenis = p.jenis == 'JOBSITE' ? 'JOBSITE' : p.jenis == 'DEPARTEMEN' ? 'DEPARTEMEN' : '', nama = String(p.nama || '').trim();
    if (!jenis || nama.length < 2 || nama.length > 40 || nama == '*') fail('Nama 2–40 karakter.');
    if (await one(env, 'SELECT 1 x FROM master WHERE jenis=? AND lower(nama)=?', jenis, nama.toLowerCase())) fail('Sudah ada.');
    await run(env, 'INSERT INTO master(jenis,nama) VALUES(?,?)', jenis, nama);
    return A.master(env);
  }
};
const PUBLIK = ['status', 'setup', 'login'];

/* ---------- arsip ke Google Drive (dipanggil arsip-drive.gs, bukan oleh browser) ---------- */
async function arsip(req, env) {
  if (req.method !== 'POST' || !env.ARSIP_KEY || req.headers.get('x-arsip-key') !== env.ARSIP_KEY) return J({ err: 'Tidak diizinkan.' }, 401);
  const b = await req.json().catch(() => ({})), today = now().slice(0, 10);
  if (b.act === 'pending') {   // isian selesai/batal dari hari sebelumnya yang belum diarsipkan (maks. 12 per panggilan)
    const rows = await all(env, "SELECT * FROM pemeriksaan WHERE arsip=0 AND status IN ('SELESAI','BATAL') AND tanggal<? ORDER BY tanggal LIMIT 12", today);
    const out = [];
    for (const c of rows) {
      const [pg, va, kp, md] = await Promise.all([all(env, 'SELECT * FROM pengukuran WHERE id_pem=? ORDER BY ronde', c.id), one(env, 'SELECT * FROM validasi WHERE id_pem=?', c.id), all(env, 'SELECT * FROM keputusan WHERE id_pem=? ORDER BY id', c.id), all(env, 'SELECT jenis,data FROM media WHERE id_pem=?', c.id)]);
      out.push({ ...c, pengukuran: pg, validasi: va, keputusan: kp, foto: (md.find(x => x.jenis == 'foto') || {}).data || null, ttd: (md.find(x => x.jenis == 'ttd') || {}).data || null });
    }
    return J({ r: out });
  }
  if (b.act === 'done' && Array.isArray(b.items)) {
    for (const it of b.items.slice(0, 50)) {
      const id = String(it.id || '');
      if (it.foto_drive) await run(env, 'UPDATE validasi SET foto_drive=? WHERE id_pem=?', String(it.foto_drive), id);
      if (it.ttd_drive) await run(env, 'UPDATE validasi SET ttd_drive=? WHERE id_pem=?', String(it.ttd_drive), id);
      await run(env, 'UPDATE pemeriksaan SET arsip=1 WHERE id=?', id);
    }
    await run(env, 'DELETE FROM media WHERE id_pem IN (SELECT id FROM pemeriksaan WHERE arsip=1 AND tanggal<?)', addDays(today, -SIMPAN_FOTO_HARI));
    await run(env, 'DELETE FROM tp WHERE exp<?', Date.now()); await run(env, 'DELETE FROM gagal WHERE sampai<?', Date.now());
    return J({ r: true });
  }
  return J({ err: 'Aksi arsip tidak dikenal.' }, 400);
}

/* ---------- pintu masuk ---------- */
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    try {
      if (u.pathname === '/api') {
        if (req.method !== 'POST') return J({ err: 'Metode tidak didukung.' }, 405);
        const b = await req.json().catch(() => null);
        if (!b || typeof b.act !== 'string') return J({ err: 'Permintaan tidak valid.' }, 400);
        const act = b.act, p = b.p && typeof b.p === 'object' ? b.p : {};
        if (PUBLIK.includes(act)) return J({ r: await A[act](env, p) });
        if (!has(A, act)) return J({ err: 'Aksi tidak dikenal.' }, 404);
        const me = await auth(env, (req.headers.get('authorization') || '').replace(/^Bearer /, ''));
        const r = await A[act](env, me, p);
        if (!WRITE.includes(act)) return J({ r });
        if (LOGGED.includes(act)) await log(env, me.nik, act, p.id || p.nik || p.nama || '');
        return J({ r: NOSYNC.includes(act) ? { r } : { r, list: await A.list(env, me, p), tp: await A.tp(env, me) } });
      }
      if (u.pathname === '/arsip') return await arsip(req, env);
      return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY' } });
    } catch (e) {
      if (e instanceof E) return J({ err: e.message }, 400);
      console.error(e && e.stack || e);
      return J({ err: 'Terjadi kesalahan server. Coba lagi.' }, 500);
    }
  }
};
