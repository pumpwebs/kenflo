// Chuyển hướng 301 mọi tên miền phụ (*.pages.dev, www) về tên miền chính để Google không thấy bản sao website.
const MAIN="kenflo-vn.com";
export const onRequest=async({request,next})=>{
 const u=new URL(request.url),h=u.hostname;
 if(h.endsWith(".pages.dev")||h==="www."+MAIN){
  u.protocol="https:";u.hostname=MAIN;u.port="";
  return Response.redirect(u.toString(),301);
 }
 return next();
};
