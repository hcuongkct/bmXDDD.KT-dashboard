// Mã hóa dữ liệu dashboard: AES-GCM với khóa dữ liệu K; mỗi tài khoản giữ K bọc bằng khóa sinh từ mật khẩu (PBKDF2-SHA256).
import {webcrypto as c} from 'crypto';
export const b64=u=>Buffer.from(u).toString('base64'), ub=s=>new Uint8Array(Buffer.from(s,'base64'));
export const ITER=310000;
export async function encJSON(rawKey,obj){const k=await c.subtle.importKey('raw',rawKey,'AES-GCM',false,['encrypt']);const iv=c.getRandomValues(new Uint8Array(12));
  const ct=await c.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(obj)));return{iv:b64(iv),ct:b64(new Uint8Array(ct))}}
export async function wrap(rawKey,password){const salt=c.getRandomValues(new Uint8Array(16));const base=await c.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
  const kek=await c.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt']);
  const iv=c.getRandomValues(new Uint8Array(12));const ct=await c.subtle.encrypt({name:'AES-GCM',iv},kek,rawKey);return{salt:b64(salt),iv:b64(iv),ct:b64(new Uint8Array(ct)),iter:ITER}}
