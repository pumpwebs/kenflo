import {render} from "./_seo.js";
// Trang chủ render phía server (SSR). Nếu có lỗi, tự động quay về index.html cũ để web không bị sập.
export const onRequestGet=async c=>{
 try{return await render(c,"home")}catch(e){return c.next()}
};
