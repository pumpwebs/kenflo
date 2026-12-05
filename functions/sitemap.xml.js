const SECOF={news:"tin-tuc",product:"san-pham",pgroup:"san-pham",application:"ung-dung"};
export async function onRequestGet({request,env}){
 const O=new URL(request.url).origin,{results}=await env.DB.prepare("SELECT slug,type,created,length(trim(coalesce(body_en,''))) AS en FROM posts WHERE published=1 AND type IN ('news','product','application','pgroup') ORDER BY created DESC").all();
 // Mỗi trang có bản tiếng Anh được liệt kê 2 địa chỉ (vi, en), khai báo chéo bằng hreflang giống thẻ trong trang.
 const u=(p,d,en)=>{const m=/^\d{4}-\d{2}-\d{2}/.test(d||"")?`<lastmod>${d.slice(0,10)}</lastmod>`:"",vi=O+p,e=vi+"?lang=en";
  const alt=en?`<xhtml:link rel="alternate" hreflang="vi" href="${vi}"/><xhtml:link rel="alternate" hreflang="en" href="${e}"/><xhtml:link rel="alternate" hreflang="x-default" href="${vi}"/>`:"";
  return (en?[vi,e]:[vi]).map(l=>`<url><loc>${l}</loc>${m}${alt}</url>`).join("")};
 const xml=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${["/","/gioi-thieu","/san-pham","/ung-dung","/tin-tuc","/lien-he"].map(p=>u(p,"",true)).join("")}${results.map(r=>u("/"+SECOF[r.type]+"/"+r.slug,r.created,r.en>0)).join("")}</urlset>`;
 return new Response(xml,{headers:{"content-type":"application/xml;charset=utf-8","cache-control":"public, max-age=600"}});
}
