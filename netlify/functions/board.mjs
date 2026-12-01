import { getStore } from '@netlify/blobs';
import { createHash, timingSafeEqual } from 'node:crypto';
const digest = s => createHash('sha256').update(s).digest();
const out = (body,status=200) => Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export default async req => {
  const password = process.env.CANVAS_PASSWORD;
  if (!password) return out({error:'Set CANVAS_PASSWORD in Netlify first'},503);
  const supplied = req.headers.get('authorization') || '';
  if (!timingSafeEqual(digest(supplied),digest('Bearer '+password))) return out({error:'Incorrect password'},401);
  try {
    const store = getStore({name:'idea-canvas',consistency:'strong'});
    if(req.method==='GET') return out({board:await store.get('board',{type:'json'})});
    if(req.method!=='PUT') return out({error:'Method not allowed'},405);
    const raw=await req.text(); if(raw.length>2000000)return out({error:'Board too large'},413);
    const {data,base}=JSON.parse(raw);
    if(!data||typeof data.name!=='string'||!Array.isArray(data.nodes)||!Array.isArray(data.edges))return out({error:'Invalid board'},400);
    const old=await store.getWithMetadata('board',{type:'json'});
    if((old?.data?.rev??null)!==base)return out({error:'Board changed on another device',board:old?.data},409);
    const board={data,rev:crypto.randomUUID()};
    const result=await store.setJSON('board',board,old?{onlyIfMatch:old.etag}:{onlyIfNew:true});
    if(result?.modified===false)return out({error:'Board changed on another device',board:await store.get('board',{type:'json'})},409);
    return out({board});
  } catch(e){return out({error:'Cloud storage unavailable'},500)}
};
