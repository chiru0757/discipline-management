const config = env => ({upstream:env.SUPABASE_URL?.replace(/\/$/,''),publishable:env.SUPABASE_PUBLISHABLE_KEY})
const routes=new Map([['/auth/v1/health','GET'],['/auth/v1/token?grant_type=password','POST'],['/auth/v1/token?grant_type=refresh_token','POST'],['/auth/v1/logout','POST'],['/auth/v1/user','PUT'],['/auth/v1/recover','POST'],['/functions/v1/dm-staff','POST'],['/rest/v1/rpc/dm_access','POST'],['/rest/v1/rpc/discitrack','POST']])
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
 const error=(message,status)=>Response.json({message},{status,headers})
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==url.origin)return error('Wrong origin',403)
 const {upstream,publishable}=config(env)
 if(!upstream?.startsWith('https://')||!publishable?.startsWith('sb_publishable_'))return error('Configure Supabase in Cloudflare Pages.',503)
 let path=url.pathname.slice(4)+url.search
 if(routes.get(path)!==req.method)return error('Unsupported route',404)
 if(req.method!=='GET'&&!req.headers.get('Content-Type')?.startsWith('application/json'))return error('JSON required',415)
 if(path==='/auth/v1/recover')path+='?redirect_to='+encodeURIComponent(url.origin+'/')
 const out={apikey:publishable,'Content-Type':'application/json'}
 if(req.headers.has('Authorization'))out.Authorization=req.headers.get('Authorization')
 try{
 const response=await fetch(upstream+path,{method:req.method,headers:out,body:req.body,redirect:'error',signal:AbortSignal.timeout(24000)})
 if(response.status===204)return new Response(null,{status:204,headers})
 if(!response.headers.get('Content-Type')?.includes('json'))return error('Service temporarily unavailable. Try again.',503)
 return new Response(response.body,{status:response.status,headers})
 }catch{return error('Unable to contact Supabase. Try again shortly.',503)}
}}