// Add only a deferred public script. Keep the original response on failure.
export async function onRequest(context){
 const res=await context.next();
 const req=context.request;
 if(req.method!=='GET'||new URL(req.url).hostname!=='paktai.huakathi.com'||res.status!==200||!res.headers.get('content-type')?.includes('text/html'))return res;
 try{return new HTMLRewriter().on('head',{element(e){e.append('<script defer referrerpolicy="origin" src="https://huakathi.com/brand-live.js"></script>',{html:true})}}).transform(res)}catch{return res}
}
