import CSS from "./_css.js";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fdate=(s,en)=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(s||""));if(!m)return esc(s);return en?`${+m[3]} ${MON[+m[2]-1]} ${m[1]}`:`${m[3]}/${m[2]}/${m[1]}`};
const strip=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const cut=(s,n)=>s.length>n?s.slice(0,s.lastIndexOf(" ",n-1))+"…":s;
const cutm=(s,n)=>{if(s.length<=n)return s;const se=s.slice(0,n).search(/[.!?](?=[^.!?]*$)/);if(se>=70)return s.slice(0,se+1);const t=s.slice(0,s.lastIndexOf(" ",n-1)).replace(/[,;:\-–\s.]+$/,"");return t?t+".":s.slice(0,n)};
function clean(h){
 h=String(h||"");
 if(/Mso|mso-|<o:p>/.test(h)){
  let first=true;
  h=h.replace(/<p[^>]*>\s*<(?:b|strong)>\s*<span[^>]*?font-size:\s*(\d+)(?:\.\d+)?pt[^>]*>([\s\S]*?)<\/span>\s*<\/(?:b|strong)>\s*(?:<o:p>\s*<\/o:p>)?\s*<\/p>/gi,(m,sz,t)=>{
   const txt=t.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
   if(!txt)return "";
   if(sz=="20"){if(first){first=false;return ""}return "<h2>"+txt+"</h2>"}
   if(sz=="15")return "<h2>"+txt+"</h2>";
   if(sz=="13")return "<h3>"+txt+"</h3>";
   return m;
  });
  h=h.replace(/<o:p>\s*<\/o:p>/gi,"").replace(/<\/?o:p>/gi,"");
  h=h.replace(/<(p|li|ul|ol|h2|h3|b|strong|i|em|table|tr|td|th)\b([^>]*)>/gi,(m,tag,a)=>{
   const keep=(a.match(/\b(colspan|rowspan|align)="[^"]*"/gi)||[]).join(" ");
   return "<"+tag.toLowerCase()+(keep?" "+keep:"")+">";
  });
  for(let i=0;i<4;i++)h=h.replace(/<span[^>]*>([\s\S]*?)<\/span>/gi,"$1");
  h=h.replace(/<p>\s*(&nbsp;|\s)*<\/p>/gi,"");
  h=h.replace(/<table>([\s\S]*?)<\/table>/gi,(m,tb)=>{
   if(/<th\b/i.test(tb))return m;
   return "<table>"+tb.replace(/<tr>([\s\S]*?)<\/tr>/i,(rm,row)=>"<tr>"+row.replace(/<td([^>]*)>([\s\S]*?)<\/td>/gi,(cm,ca,ct)=>"<th"+ca+">"+ct.replace(/<\/?p[^>]*>/gi,"").trim()+"</th>")+"</tr>")+"</table>";
  });
 }
 return h;
}
function prepBody(h,title,Q){
 h=clean(h);
 h=h.replace(/href=(["'])(?:\/?#contact)\1/gi,`href="${Q("/lien-he")}"`).replace(/href=(["'])(?:\/?#about)\1/gi,`href="${Q("/gioi-thieu")}"`);
 h=h.replace(/<img\b([^>]*)>/gi,(m,a)=>{
  let out=a;
  if(!/\balt\s*=\s*["'][^"']+["']/i.test(out))out=out.replace(/\balt\s*=\s*["']\s*["']/gi,"")+` alt="${esc(title)}"`;
  if(!/\bloading\s*=/i.test(out))out+=' loading="lazy"';
  return "<img"+out+">";
 });
 h=h.replace(/(<div class="tbl">\s*)?<table\b[\s\S]*?<\/table>(\s*<\/div>)?/gi,(m,pre,post)=>pre&&post?m:`<div class="tbl">${m.replace(/^<div class="tbl">\s*/i,"").replace(/\s*<\/div>$/i,"")}</div>`);
 return h;
}
const SEC={"tin-tuc":{t:"news",vi:"Tin tức",en:"News"},"san-pham":{t:"product",vi:"Sản phẩm",en:"Products"},"ung-dung":{t:"application",vi:"Ứng dụng",en:"Applications"},"gioi-thieu":{t:"about",vi:"Giới thiệu",en:"About Us"},"lien-he":{t:"contact",vi:"Liên hệ",en:"Contact Us"}};
export const SECOF={news:"tin-tuc",product:"san-pham",pgroup:"san-pham",application:"ung-dung"};
const T={vi:{home:"Trang chủ",about:"Giới thiệu",contact:"Liên hệ",all:"Tất cả",more:"Xem thêm »",rel:"Bài viết liên quan",relp:"Sản phẩm cùng nhóm",cta:"Cần tư vấn lựa chọn thiết bị?",ctab:"Liên hệ ngay",lang:"🌐 English",cat:"Danh mục",adv:"Tư vấn ngay",nf:"Không tìm thấy trang",qk:"Liên kết nhanh",pc:"Danh mục sản phẩm",grp:"Nhóm sản phẩm",hrs:"Giờ làm việc",mail:"Gửi email cho chúng tôi",ctInfo:"Thông tin liên hệ",ctForm:"Gửi yêu cầu cho chúng tôi",ctSteps:"Quy trình làm việc",ctFaq:"Câu hỏi thường gặp",addr:"Địa chỉ",name:"Họ tên",phone:"Điện thoại",email:"Email",msg:"Nội dung",send:"Gửi yêu cầu",thanks:"Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm.",none:"Chưa có nội dung.",viewP:"Xem danh mục sản phẩm"},
en:{home:"Home",about:"About Us",contact:"Contact Us",all:"All",more:"Read More »",rel:"Related articles",relp:"More products in this group",cta:"Need help choosing equipment?",ctab:"Contact us",lang:"🌐 Tiếng Việt",cat:"Categories",adv:"Find Advisor",nf:"Page not found",qk:"Quick Links",pc:"Product Category",grp:"Product group",hrs:"Working Hours",mail:"Send Your Mail At",ctInfo:"Contact Information",ctForm:"Send Us a Message",ctSteps:"How We Work",ctFaq:"Frequently Asked Questions",addr:"Address",name:"Name",phone:"Phone",email:"Email",msg:"Message",send:"Submit",thanks:"Thank you! We will contact you soon.",none:"No content yet.",viewP:"Browse products"}};
const CTD={ct_title:"Hãy kết nối với chúng tôi",ct_title_en:"Let's Get in Touch",ct_intro:"Bạn đang cần chọn bơm chân không vòng nước, bơm ly tâm hay máy nén phù hợp cho nhà máy? Đội ngũ kỹ thuật của chúng tôi sẵn sàng lắng nghe, tính toán và đề xuất giải pháp theo đúng điều kiện làm việc thực tế.",ct_intro_en:"Looking for the right liquid ring vacuum pump, centrifugal pump or compressor for your plant? Our technical team is ready to advise and size equipment for your operating conditions.",ct_points:[{i:"⚡",t:"Phản hồi nhanh",t_en:"Fast Response",d:"Tiếp nhận yêu cầu và phản hồi trong thời gian sớm nhất, thường trong 24 giờ làm việc.",d_en:"We receive your request and reply as soon as possible, usually within 24 business hours."},{i:"🛠️",t:"Tư vấn kỹ thuật chuyên sâu",t_en:"In-depth Technical Advice",d:"Tính chọn thiết bị theo lưu lượng, áp suất, môi chất và điều kiện vận hành thực tế.",d_en:"Equipment sizing based on flow, pressure, medium and real operating conditions."},{i:"📦",t:"Phụ tùng & dịch vụ",t_en:"Spare Parts & Service",d:"Hỗ trợ phụ tùng thay thế, đại tu và bảo trì để thiết bị vận hành ổn định lâu dài.",d_en:"Spare parts, overhaul and maintenance support for long, stable operation."},{i:"🤝",t:"Đồng hành lâu dài",t_en:"Long-term Partnership",d:"Từ lựa chọn thiết bị, lắp đặt, chạy thử đến hỗ trợ trong suốt quá trình sử dụng.",d_en:"From selection, installation and commissioning to ongoing lifecycle support."}],ct_steps:[{t:"Gửi yêu cầu",t_en:"Send Your Request",d:"Cho chúng tôi biết loại thiết bị, thông số và điều kiện làm việc.",d_en:"Tell us the equipment type, parameters and operating conditions."},{t:"Tư vấn & tính chọn",t_en:"Consultation & Sizing",d:"Kỹ sư đề xuất model phù hợp và giải đáp mọi thắc mắc.",d_en:"Our engineers recommend the right model and answer your questions."},{t:"Báo giá",t_en:"Quotation",d:"Nhận báo giá chi tiết cùng thời gian giao hàng và điều kiện thương mại.",d_en:"Receive a detailed quotation with delivery lead time and terms."},{t:"Giao hàng & hỗ trợ",t_en:"Delivery & Support",d:"Giao hàng, hướng dẫn lắp đặt, vận hành và hỗ trợ sau bán hàng.",d_en:"Delivery, installation guidance, commissioning and after-sales support."}],ct_faq:[{q:"Tôi cần cung cấp thông tin gì để được báo giá?",q_en:"What information do I need to provide for a quotation?",a:"Lưu lượng, áp suất (hoặc độ chân không), loại môi chất, nhiệt độ, điện áp nguồn và ứng dụng. Nếu có sơ đồ hoặc thông tin bơm đang dùng thì càng tốt.",a_en:"Flow rate, pressure (or vacuum level), medium, temperature, power supply and application. A system sketch or existing pump nameplate details also help."},{q:"Bao lâu tôi nhận được phản hồi?",q_en:"How soon will I get a reply?",a:"Chúng tôi cố gắng phản hồi trong vòng 24 giờ làm việc kể từ khi nhận được yêu cầu.",a_en:"We aim to reply within 24 business hours of receiving your request."},{q:"Có hỗ trợ thay thế bơm của hãng khác không?",q_en:"Can you help replace a pump from another brand?",a:"Có. Hãy gửi model và thông số bơm hiện tại; chúng tôi đối chiếu đường đặc tính và kích thước lắp đặt để đề xuất phương án phù hợp.",a_en:"Yes. Send us the model and specifications of your current pump and we will compare performance curves and dimensions to propose a suitable option."},{q:"Có cung cấp phụ tùng và dịch vụ bảo trì không?",q_en:"Do you supply spare parts and maintenance services?",a:"Có hỗ trợ phụ tùng thay thế và tư vấn bảo trì. Vui lòng liên hệ để biết chi tiết theo từng model.",a_en:"We support spare parts and maintenance guidance. Please contact us for model-specific availability."}],ct_cta_t:"Cần hỗ trợ tư vấn kỹ thuật?",ct_cta_t_en:"Need technical support?",ct_cta_d:"Gửi thông số làm việc hoặc gọi điện/email để được kỹ sư phản hồi nhanh nhất.",ct_cta_d_en:"Send your operating parameters or email/call us for prompt technical support."};
export async function render({request,env,params},sec){
 const url=new URL(request.url),O=url.origin,en=url.searchParams.get("lang")=="en",x=T[en?"en":"vi"],db=env.DB;
 const slug=[].concat((params&&params.slug)||[]).join("/"),muc=url.searchParams.get("muc")||"";
 const sr=await db.prepare("SELECT v FROM settings WHERE k='main'").first(),S=sr?JSON.parse(sr.v):{};
 const pk=(r,k)=>(en?(r[k+"_en"]||r[k]):(r[k]||r[k+"_en"]))||"";
 const br=S.brand||"KENFLO",Q=p=>p+(en?(p.includes("?")?"&":"?")+"lang=en":"");
 const all=(await db.prepare("SELECT id,slug,type,title,title_en,excerpt,excerpt_en,cover,cat,cat_en,created,sort FROM posts WHERE published=1 ORDER BY sort ASC,created DESC,id DESC").all()).results;
 const G=t=>all.filter(r=>r.type==t),groups=G("pgroup"),U=r=>Q("/"+SECOF[r.type]+"/"+r.slug);
 const fg=p=>groups.find(g=>g.slug==p.cat||g.title==p.cat),CT=t=>[...new Map(G(t).filter(r=>r.cat).map(r=>[r.cat,r])).values()];
 const im=r=>r.cover?`<img src="${esc(r.cover)}" alt="${esc(pk(r,"title"))}" loading="lazy">`:esc(pk(r,"title"));
 const card=r=>`<a class="card" href="${U(r)}"><div class="im">${im(r)}</div><h3>${esc(pk(r,"title"))}</h3><p>${esc(cut(strip(pk(r,"excerpt")),110))}</p></a>`;
 const nw=r=>`<a class="nw card" href="${U(r)}"><div class="im">${r.cover?`<img src="${esc(r.cover)}" alt="${esc(pk(r,"title"))}" loading="lazy">`:""}</div><div class="b"><small>${fdate(r.created,en)}</small><h3>${esc(pk(r,"title"))}</h3><p style="font-size:14px">${esc(cut(strip(pk(r,"excerpt")),150))}</p></div><div class="m">${x.more}</div></a>`;
 const abs=u=>!u?"":u.startsWith("http")?u:O+u;
 const lk=(href,t)=>`<a href="${href}">${esc(t)}</a>`;
 const org={"@type":"Organization",name:br,url:O+"/",...(S.logo_img?{logo:abs(S.logo_img)}:{}),...(S.email?{email:S.email}:{}),...(S.phone?{telephone:S.phone}:{})};
 function shell(o){
  const viU=O+o.path,alt=viU+(o.path.includes("?")?"&":"?")+"lang=en",canon=en?alt:viU;
  const dd=(l,f)=>l.length?`<div class="dd">${l.map(f).join("")}</div>`:"";
  const li=(k,h,d)=>`<li><a href="${h}" class="${o.sec==k?"on":""}">${esc(x[k]||(SEC[k]&&SEC[k][en?"en":"vi"]))}</a>${d||""}</li>`;
  const nav=`<li><a href="${Q("/")}">${x.home}</a></li><li><a href="${Q("/gioi-thieu")}" class="${o.sec=="gioi-thieu"?"on":""}">${x.about}</a></li>`+li("san-pham",Q("/san-pham"),dd(groups,g=>`<a href="${Q("/san-pham/"+g.slug)}">${esc(pk(g,"title"))}</a>`))+li("ung-dung",Q("/ung-dung"),dd(CT("application"),c=>`<a href="${Q("/ung-dung?muc="+encodeURIComponent(c.cat))}">${esc(pk(c,"cat"))}</a>`))+li("tin-tuc",Q("/tin-tuc"),dd(CT("news"),c=>`<a href="${Q("/tin-tuc?muc="+encodeURIComponent(c.cat))}">${esc(pk(c,"cat"))}</a>`))+`<li><a href="${Q("/lien-he")}" class="${o.sec=="lien-he"?"on":""}">${x.contact}</a></li>`;
  const logo=S.logo_img?`<img src="${esc(S.logo_img)}" alt="${esc(br)}">`:esc(br);
  const flogo=S.footer_logo?`<img src="${esc(S.footer_logo)}" style="height:64px" alt="${esc(br)}">`:S.logo_img?`<img src="${esc(S.logo_img)}" style="height:56px;background:#fff;padding:6px;border-radius:4px" alt="${esc(br)}">`:esc(br);
  const crumbs=[[x.home,Q("/")],...(o.crumbs||[])];
  const ld=[{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c[0],item:O+c[1]}))},...(o.ld||[])];
  const contact=Array.isArray(S.contacts)&&S.contacts.length?S.contacts.map(r=>`<p>${esc(pk(r,"l"))}: ${esc(r.v)}</p>`).join(""):`${S.phone?`<p>${esc(S.phone)}</p>`:""}${S.email?`<p>${esc(S.email)}</p>`:""}`;
  const topBar=(pk(S,"welcome")||S.phone)?`<div class="top"><div class="wrap">${esc(pk(S,"welcome"))}</div><div class="hot">${esc(pk(S,"hotline"))} ${esc(S.phone)}</div></div>`:"";
  return `<!DOCTYPE html><html lang="${en?"en":"vi"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc)}"><link rel="canonical" href="${canon}"><link rel="alternate" hreflang="vi" href="${viU}"><link rel="alternate" hreflang="en" href="${alt}"><link rel="alternate" hreflang="x-default" href="${viU}"><meta property="og:type" content="${o.og||"website"}"><meta property="og:locale" content="${en?"en_US":"vi_VN"}"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${canon}"><meta property="og:site_name" content="${esc(br)}">${(o.img||S.hero_img)?`<meta property="og:image" content="${esc(abs(o.img||S.hero_img))}">`:""}<meta name="twitter:card" content="summary_large_image">${o.noindex?'<meta name="robots" content="noindex">':""}${S.favicon?`<link rel="icon" href="${esc(S.favicon)}">`:""}<style>${CSS}</style><script type="application/ld+json">${JSON.stringify(ld.length>1?ld:ld[0]).replace(/</g,"\\u003c")}</script></head><body>
${topBar}<div class="hdr"><div class="wrap"><a class="logo" href="${Q("/")}">${logo}</a><div class="info"><b>${x.mail}</b><span>${esc(S.email)}</span></div><div class="info"><b>${x.hrs}</b><span>${esc(pk(S,"hours"))}</span></div></div></div>
<nav><div class="wrap"><button class="burger" style="display:none" onclick="document.getElementById('mn').classList.toggle('open')" aria-label="menu">☰</button><ul id="mn">${nav}</ul><button onclick="location.href='${en?viU+(viU.includes("?")?"&":"?")+"lang=vi":alt}'">${x.lang}</button><a class="cta" href="${Q("/lien-he")}">${x.adv} →</a></div></nav>
<main>${o.body}</main>
<footer><div class="wrap"><div class="cols"><div><div class="logo">${flogo}</div><p style="margin-top:12px">${esc(pk(S,"intro"))}</p></div><div><h4>${x.pc}</h4><ul>${groups.map(g=>`<li><a href="${Q("/san-pham/"+g.slug)}">▸ ${esc(pk(g,"title"))}</a></li>`).join("")}</ul></div><div><h4>${x.qk}</h4><ul><li><a href="${Q("/gioi-thieu")}">${x.about}</a></li><li><a href="${Q("/san-pham")}">${SEC["san-pham"][en?"en":"vi"]}</a></li><li><a href="${Q("/ung-dung")}">${SEC["ung-dung"][en?"en":"vi"]}</a></li><li><a href="${Q("/tin-tuc")}">${SEC["tin-tuc"][en?"en":"vi"]}</a></li><li><a href="${Q("/lien-he")}">${x.contact}</a></li></ul></div><div><h4>${x.contact}</h4>${contact}</div></div><div class="cp">© ${new Date().getFullYear()} ${esc(br)}</div></div></footer>
<script>(function(){try{var q=new URLSearchParams(location.search).get("lang"),l=localStorage.lang;if(q&&q!=l)localStorage.lang=q;else if(!q&&l=="en"&&!${o.noindex?"true":"false"})location.replace(location.pathname+location.search+(location.search?"&":"?")+"lang=en")}catch(e){}})()</script></body></html>`}
 const LD={
  "san-pham":{vi:"Danh mục sản phẩm KENFLO: bơm ly tâm, bơm chân không vòng chất lỏng, máy nén vòng chất lỏng. Xem từng dòng sản phẩm và nhận tư vấn chọn thiết bị.",en:"KENFLO product range: centrifugal pumps, liquid ring vacuum pumps and liquid ring compressors. Browse each series and get selection advice."},
  "ung-dung":{vi:"Ứng dụng bơm và máy nén KENFLO trong hóa chất, dầu khí, nhiệt điện, dược phẩm, thực phẩm, cấp thoát nước: nguyên lý, cách chọn thiết bị và lưu ý vận hành.",en:"Applications of KENFLO pumps and compressors in chemicals, oil and gas, power, pharma, food and water: principles, equipment selection and operating notes."},
  "tin-tuc":{vi:"Tin tức và kiến thức kỹ thuật về bơm ly tâm, bơm chân không vòng nước, máy nén, cùng hoạt động và sự kiện của KENFLO.",en:"News and technical know-how on centrifugal pumps, liquid ring vacuum pumps and compressors, plus KENFLO company updates."},
  "gioi-thieu":{vi:"Giới thiệu thương hiệu bơm công nghiệp KENFLO từ năm 1954: bơm ly tâm, bơm chân không vòng chất lỏng, máy nén vòng chất lỏng và chứng nhận chất lượng.",en:"About KENFLO industrial pumps since 1954: centrifugal pumps, liquid ring vacuum pumps, compressors and quality certifications."},
  "lien-he":{vi:"Liên hệ tư vấn kỹ thuật và báo giá bơm chân không vòng nước, bơm ly tâm và máy nén vòng chất lỏng KENFLO tại Việt Nam.",en:"Contact KENFLO Vietnam for technical consultation and quotation on liquid ring vacuum pumps, centrifugal pumps and compressors."}
 };
 /* ---- trang chủ (SSR) ---- */
 if(sec=="home"){
   const H={vi:{ourP:["Sản phẩm ","của chúng tôi"],band:["Chúng tôi cung cấp ","thiết bị và giải pháp đáng tin cậy."],start:"BẮT ĐẦU DỰ ÁN",latest:["Tin ","mới nhất"],h1d:"KENFLO Việt Nam – Bơm chân không vòng nước, bơm ly tâm, máy nén",descd:"Đại lý Kenflo tại Việt Nam: bơm chân không vòng nước, bơm ly tâm, máy nén. Tư vấn kỹ thuật, báo giá nhanh."},en:{ourP:["Our ","Products"],band:["We provide reliable ","fluid equipment and solutions."],start:"START A PROJECT",latest:["Latest ","News"],h1d:"KENFLO Vietnam – Liquid ring vacuum pump, centrifugal pump, compressor",descd:"Kenflo dealer in Vietnam: liquid ring vacuum pumps, centrifugal pumps and compressors. Technical advice and fast quotation."}}[en?"en":"vi"];
   const cT=(v,fb)=>v&&v.split(",").length<=4?v:fb,cD=(v,fb)=>v&&v.split(",").length<=5?v:fb;
   const h1t=cT(pk(S,"seo_title"),H.h1d),subt=cD(pk(S,"seo_desc"),pk(S,"products_intro")||H.descd);
   const bnr=[S.hero_img,S.hero_img2,S.hero_img3].filter(Boolean);
   const BALT=en?[`${br} product range: centrifugal pumps, liquid ring vacuum pumps and compressors`,`${br} double-suction centrifugal pump and vacuum pump package`,`${br} industrial pumps and vacuum systems for Vietnam`]:[`Dải sản phẩm ${br}: bơm ly tâm, bơm chân không vòng chất lỏng, máy nén`,`Bơm ly tâm hai cửa hút và tổ hợp bơm chân không ${br}`,`Thiết bị bơm công nghiệp và hệ chân không ${br} tại Việt Nam`];
   const slider=bnr.length?`<section style="position:relative;overflow:hidden"><div id="sltr" style="display:flex;transition:transform .6s ease">${bnr.map((u,i)=>`<img src="${esc(u)}" style="width:100%;flex:none;display:block" width="1920" height="700" alt="${esc(BALT[i]||BALT[0])}"${i?' loading="lazy"':' fetchpriority="high"'}>`).join("")}</div></section>${bnr.length>1?`<script>(function(){var i=0,n=${bnr.length},e=document.getElementById("sltr");setInterval(function(){i=(i+1)%n;e.style.transform="translateX(-"+i*100+"%)"},4000)})()</script>`:""}`:"";
   const feat=groups.flatMap(g=>G("product").filter(p=>p.cat==g.slug||p.cat==g.title).slice(0,2)).slice(0,6);
   const body=`<script>(function(){var m={"#products":"/san-pham","#news":"/tin-tuc","#application":"/ung-dung","#about":"/gioi-thieu","#contact":"/lien-he"},h=location.hash.split("/")[0];if(m[h])location.replace(m[h]+location.search)})()</script>${slider}<div class="wrap" style="text-align:center;padding:30px 15px 0"><h1 style="font-size:28px;color:#0a2540;line-height:1.35">${esc(h1t)}</h1><p style="max-width:860px;margin:10px auto 0;font-size:16px">${esc(subt)}</p></div>
   <section class="sec"><div class="wrap"><h2><em>${H.ourP[0]}</em>${H.ourP[1]}</h2><div class="bar"></div><div class="tabs">${groups.map(g=>`<a href="${Q("/san-pham/"+g.slug)}"><button><span>${esc(pk(g,"title"))}</span></button></a>`).join("")}</div><div class="grid">${feat.map(card).join("")||x.none}</div><p style="text-align:center;margin-top:24px"><a class="btn" href="${Q("/san-pham")}">${x.viewP}</a></p></div></section>
   <section class="band"><div class="wrap"><p>${H.band[0]}<b>${H.band[1]}</b></p><a class="btn" href="${Q("/lien-he")}">${H.start}</a></div></section>
   <section class="sec"><div class="wrap"><h2><em>${H.latest[0]}</em>${H.latest[1]}</h2><div class="bar"></div><div class="grid">${G("news").slice(0,3).map(nw).join("")||x.none}</div></div></section>`;
   return new Response(shell({title:h1t,desc:cutm(strip(subt),155),path:"/",body,sec,og:"website",img:S.hero_img,crumbs:[],ld:[{"@context":"https://schema.org","@type":"WebSite",name:br,url:O+"/",inLanguage:en?"en":"vi"},{...org,"@context":"https://schema.org"}]}),{headers:{"content-type":"text/html;charset=utf-8","cache-control":"public, max-age=300"}});
 }
 const secN=SEC[sec][en?"en":"vi"],secPath="/"+sec;
 const ban=(a,c,h1)=>`<div class="ban"><div class="wrap">${h1?`<h1 style="font:inherit;text-transform:inherit;color:inherit;margin:0">${esc(a)}</h1>`:esc(a)}</div></div><div class="crumb"><div class="wrap">${c}</div></div>`;
 const crumb=(items)=>[`<a href="${Q("/")}">${x.home}</a>`,...items].join(" › ");
 const html=(b,s)=>new Response(b,{status:s||200,headers:{"content-type":"text/html;charset=utf-8","cache-control":"public, max-age=300"}});
 const cta=`<div style="background:var(--grey);padding:26px;margin-top:36px;text-align:center"><p style="font-size:20px;color:#000;margin-bottom:12px">${x.cta}</p><a class="btn" href="${Q("/lien-he")}">${x.ctab}</a></div>`;
 /* ---- trang Giới thiệu ---- */
 if(sec=="gioi-thieu"){
  const ab=(await db.prepare("SELECT * FROM posts WHERE type='about' AND published=1 ORDER BY sort ASC,id ASC").all()).results;
  const h1a=en?`${secN} ${br} – Industrial Pump Brand`:`${secN} ${br} – Thương hiệu bơm công nghiệp`;
   const body=ban(h1a,crumb([esc(secN)]),1)+(ab.length?ab.map(o=>{
   let hb=prepBody(pk(o,"body"),pk(o,"title")||br,Q);
   if(!/<h2\b/i.test(hb))hb=hb.replace(/<(\/?)h3\b/gi,"<$1h2");
   return `<section class="sec"><div class="wrap ${o.cover?"two":""}">${o.cover?`<img src="${esc(o.cover)}" style="width:100%" alt="${esc(pk(o,"title"))}" loading="lazy">`:""}<div class="c"><h2 style="margin-bottom:14px">${esc(pk(o,"title"))}</h2>${hb}</div></div></section>`;
  }).join(""):`<section class="sec"><div class="wrap"><p>${x.none}</p></div></section>`)+`<section class="sec" style="padding-top:0"><div class="wrap" style="text-align:center"><a class="btn" href="${Q("/san-pham")}" style="margin:6px">${x.viewP}</a><a class="btn" href="${Q("/lien-he")}" style="margin:6px">${x.ctab}</a></div></section>`;
  const desc=cutm(ab[0]?strip(pk(ab[0],"body")):LD["gioi-thieu"][en?"en":"vi"],155);
  return html(shell({title:en?`About ${br} – Industrial Pump Brand | ${br} Vietnam`:`Giới thiệu ${br} – Thương hiệu bơm công nghiệp | ${br} Việt Nam`,desc,path:secPath,body,sec,crumbs:[[secN,Q(secPath)]],ld:[{"@context":"https://schema.org","@type":"AboutPage",name:secN,url:O+secPath,description:desc,mainEntity:org}]}));
 }
 /* ---- trang Liên hệ ---- */
 if(sec=="lien-he"){
  const T2=k=>{const sv=S[k],se=S[k+"_en"];return en?(se||(sv?sv:CTD[k+"_en"])||""):(sv||(se?se:CTD[k])||"")};
  const A=k=>Array.isArray(S[k])&&S[k].length?S[k]:(CTD[k]||[]);
  const ico=r=>{const v=String(r.v||""),l=(r.l||"")+(r.l_en||"");return r.i||(/@/.test(v)?"✉️":/zalo/i.test(l+v)?"💬":/giờ|hour|time/i.test(l)?"🕒":/^[+\d][\d\s().-]{6,}$/.test(v)||/điện thoại|phone|hotline|tel/i.test(l)?"📞":"📍")};
  const val=v=>/@/.test(v)?`<a href="mailto:${esc(v)}" style="color:var(--blue)">${esc(v)}</a>`:/^[+\d][\d\s().-]{6,}$/.test(v)?`<a href="tel:${esc(v.replace(/[^+\d]/g,""))}" style="color:var(--blue)">${esc(v)}</a>`:esc(v);
  const rows=(Array.isArray(S.contacts)&&S.contacts.length?S.contacts:[{l:x.addr,l_en:"Address",v:pk(S,"address")},{l:x.phone,l_en:"Phone",v:S.phone},{l:"Email",l_en:"Email",v:S.email},{l:x.hrs,l_en:"Working hours",v:pk(S,"hours")}]).filter(r=>String(r.v||"").trim());
  const pts=A("ct_points"),stp=A("ct_steps"),faq=A("ct_faq"),ph=S.phone,em=S.email;
  const fm=`<form onsubmit="return sendC(this)"><input name="name" placeholder="* ${x.name}" required><input name="phone" placeholder="* ${x.phone}" required><input name="email" type="email" placeholder="* ${x.email}" required><input name="country" placeholder="* ${x.addr}"><textarea name="message" rows="4" placeholder="* ${x.msg}" required></textarea><button>${x.send}</button></form><script>function sendC(f){fetch("/api/contact",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(f)))}).then(r=>{if(!r.ok)throw 0;alert(${JSON.stringify(x.thanks)});f.reset()}).catch(()=>alert("Error"));return false}</script>`;
  const body=ban(secN,crumb([esc(secN)]),1)+
  `<section class="sec"><div class="wrap"><div style="text-align:center;max-width:820px;margin:0 auto 40px"><h2><em>${esc(T2("ct_title"))}</em></h2><div class="bar"></div><p class="c" style="font-size:18px">${esc(T2("ct_intro"))}</p></div>${pts.length?`<div class="ctc">${pts.map(p=>`<div><i>${esc(p.i||"⭐")}</i><h3>${esc(pk(p,"t"))}</h3><p>${esc(pk(p,"d"))}</p></div>`).join("")}</div>`:""}</div></section>
  <section class="sec" style="background:var(--grey)"><div class="wrap two" style="align-items:flex-start"><div><h2 style="font-size:26px;color:#000;margin-bottom:22px;text-align:left">${x.ctInfo}</h2>${rows.map(r=>`<div class="ci"><i>${esc(ico(r))}</i><div><b>${esc(pk(r,"l"))}</b>${val(String(r.v))}</div></div>`).join("")}${S.map?`<iframe src="${esc(S.map)}" title="Map" style="width:100%;height:280px;border:0;border-radius:8px;margin-top:10px" loading="lazy"></iframe>`:""}</div><div><h2 style="font-size:26px;color:#000;margin-bottom:22px;text-align:left">${x.ctForm}</h2>${fm}</div></div></section>
  ${stp.length?`<section class="sec"><div class="wrap"><h2><em>${x.ctSteps}</em></h2><div class="bar"></div><div class="stp">${stp.map(p=>`<div><h3>${esc(pk(p,"t"))}</h3><p>${esc(pk(p,"d"))}</p></div>`).join("")}</div></div></section>`:""}
  ${faq.length?`<section class="sec qa" style="background:var(--grey)"><div class="wrap" style="max-width:860px"><h2><em>${x.ctFaq}</em></h2><div class="bar"></div>${faq.map(q=>`<details><summary>${esc(pk(q,"q"))}</summary><p>${esc(pk(q,"a"))}</p></details>`).join("")}</div></section>`:""}
  <section class="cta2"><div class="wrap"><h2>${esc(T2("ct_cta_t"))}</h2><p>${esc(T2("ct_cta_d"))}</p>${ph?`<a class="btn" href="tel:${esc(String(ph).replace(/[^+\d]/g,""))}">📞 ${esc(ph)}</a>`:""}${em?`<a class="btn" href="mailto:${esc(em)}">✉️ ${esc(em)}</a>`:""}</div></section>`;
  const ld=[{"@context":"https://schema.org","@type":"ContactPage",name:secN,url:O+secPath,description:LD["lien-he"][en?"en":"vi"],mainEntity:org}];
  if(faq.length)ld.push({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(q=>({"@type":"Question",name:pk(q,"q"),acceptedAnswer:{"@type":"Answer",text:pk(q,"a")}}))});
  return html(shell({title:en?`Contact ${br} Vietnam – Technical Advice & Quotation`:`Liên hệ ${br} Việt Nam – Tư vấn kỹ thuật và báo giá bơm`,desc:LD["lien-he"][en?"en":"vi"],path:secPath,body,sec,crumbs:[[secN,Q(secPath)]],ld}));
 }
 /* ---- trang danh sách ---- */
 if(!slug){
  let body,title,desc=(LD[sec]&&LD[sec][en?"en":"vi"])||cutm(strip(pk(S,"seo_desc")||pk(S,"products_intro")),155),path=secPath+(muc?"?muc="+encodeURIComponent(muc):"");
  if(sec=="san-pham"){
   title=en?`${br} Products: Centrifugal Pumps, Liquid Ring Vacuum Pumps & Compressors`:`Sản phẩm ${br}: Bơm ly tâm, bơm chân không vòng nước, máy nén`;
   const used=new Set();
   body=ban(secN,crumb([esc(secN)]),1)+`<section class="sec"><div class="wrap"><p class="c" style="margin-bottom:30px">${esc(pk(S,"products_intro"))}</p>`+groups.map(g=>{const l=G("product").filter(p=>p.cat==g.slug||p.cat==g.title);l.forEach(p=>used.add(p.id));return `<h2 style="text-align:left;margin:30px 0 20px"><a href="${Q("/san-pham/"+g.slug)}">${esc(pk(g,"title"))}</a></h2><div class="grid">${l.map(card).join("")}</div>`}).join("")+(G("product").filter(p=>!used.has(p.id)).length?`<div class="grid" style="margin-top:30px">${G("product").filter(p=>!used.has(p.id)).map(card).join("")}</div>`:"")+`</div></section>`;
  }else{
   const t=SEC[sec].t,cats=CT(t),list=G(t).filter(r=>!muc||r.cat==muc);
   const mucObj=muc?cats.find(c=>c.cat==muc):null,mucN=mucObj?pk(mucObj,"cat"):muc;
   title=(sec=="ung-dung"?(en?`${br} Pump & Compressor Applications`:`Ứng dụng bơm chân không, bơm ly tâm, máy nén ${br}`):(en?`${br} News & Pump Technical Knowledge`:`Tin tức và kiến thức kỹ thuật bơm công nghiệp ${br}`))+(mucN?" – "+mucN:"")+" | "+br;
   if(mucN)desc=cutm(`${secN} ${mucN} – ${br}: ${list.slice(0,3).map(r=>pk(r,"title")).join(", ")}`,155);
   body=ban(secN,crumb([esc(secN)]),1)+`<section class="sec"><div class="wrap"><div class="tabs"><a href="${Q(secPath)}"><button class="${muc?"":"on"}"><span>${x.all}</span></button></a>${cats.map(c=>`<a href="${Q(secPath+"?muc="+encodeURIComponent(c.cat))}"><button class="${c.cat==muc?"on":""}"><span>${esc(pk(c,"cat"))}</span></button></a>`).join("")}</div><h2 style="text-align:left;font-size:22px;margin-bottom:20px">${esc(mucN||x.all)}</h2><div class="grid">${list.map(nw).join("")}</div></div></section>`;
  }
  return html(shell({title,desc:desc||title,path,body,sec,crumbs:[[secN,Q(secPath)]]}));
 }
 /* ---- trang chi tiết ---- */
 const r=await db.prepare("SELECT * FROM posts WHERE slug=?1 AND published=1").bind(slug).first();
 if(!r){return html(shell({title:x.nf+" | "+br,desc:x.nf,path:secPath+"/"+slug,sec,noindex:1,body:ban(secN,crumb([]))+`<section class="sec"><div class="wrap"><h1>${x.nf}</h1><p><a href="${Q("/")}">${x.home}</a></p></div></section>`}),404)}
 if(!SECOF[r.type])return Response.redirect(O+Q("/"),301);
 if(SECOF[r.type]!=sec)return Response.redirect(O+Q("/"+SECOF[r.type]+"/"+r.slug),301);
 const title=pk(r,"title"),desc=cutm(strip(pk(r,"excerpt"))||strip(pk(r,"body")),155),path=secPath+"/"+r.slug;
 let body0=prepBody(pk(r,"body"),title,Q);
 if(r.type=="pgroup"){
  if(!/<h2\b/i.test(body0))body0=body0.replace(/<(\/?)h3\b/gi,"<$1h2");
  const prods=G("product").filter(p=>p.cat==r.slug||p.cat==r.title);
  const gt=`${title} ${br} – ${secN}`;
  const body=ban(title,crumb([lk(Q(secPath),secN),esc(title)]))+`<section class="sec"><div class="wrap"><h1 style="font-size:34px;color:#000;text-align:center;margin-bottom:24px">${esc(title)}</h1><div class="grid">${prods.map(card).join("")}</div><div class="c" style="margin-top:46px">${body0}</div>${cta}</div></section>`;
  return html(shell({title:gt,desc:desc||gt,path,body,sec,img:r.cover,crumbs:[[secN,Q(secPath)],[title,Q(path)]],ld:[{"@context":"https://schema.org","@type":"CollectionPage",name:title,url:O+path,description:desc,hasPart:prods.map(p=>({"@type":"Product",name:pk(p,"title"),url:O+Q("/san-pham/"+p.slug)}))}]}));
 }
 const g=r.type=="product"?fg(r):null;
 const rel=(r.type=="product"?G("product").filter(p=>p.id!=r.id&&g&&(p.cat==g.slug||p.cat==g.title)):G(r.type).filter(p=>p.id!=r.id&&(!r.cat||p.cat==r.cat))).slice(0,r.type=="news"?6:8);
 const ldItem=r.type=="product"?{"@context":"https://schema.org","@type":"Product",name:title,description:desc,image:r.cover?[abs(r.cover)]:undefined,url:O+path,sku:r.slug,brand:{"@type":"Brand",name:br},category:g?pk(g,"title"):undefined}:{"@context":"https://schema.org","@type":"Article",headline:cut(title,110),description:desc,image:r.cover?[abs(r.cover)]:undefined,datePublished:r.created,dateModified:r.created,inLanguage:en?"en":"vi",author:org,publisher:org,mainEntityOfPage:O+path};
 const body=ban(secN,crumb([lk(Q(secPath),secN),...(g?[lk(Q("/san-pham/"+g.slug),pk(g,"title"))]:[]),esc(cut(title,50))]))+`<section class="sec"><div class="wrap art"><h1>${esc(title)}</h1><small>${esc(g?pk(g,"title"):pk(r,"cat"))} ${["news","application"].includes(r.type)?"· "+fdate(r.created,en):""}</small>${r.cover?`<img src="${esc(r.cover)}" style="width:100%;margin:20px 0" alt="${esc(title)}">`:""}<div class="c">${body0}</div>${cta}</div></section>${rel.length?`<section class="sec rel"><div class="wrap"><h2><em>${r.type=="product"?x.relp:x.rel}</em></h2><div class="bar"></div><div class="grid">${rel.map(r.type=="product"?card:nw).join("")}</div></div></section>`:""}`;
 return html(shell({title:`${title} | ${br}`,desc:desc||title,path,body,sec,og:r.type=="product"?"website":"article",img:r.cover,crumbs:[[secN,Q(secPath)],[title,Q(path)]],ld:[ldItem]}));
}
