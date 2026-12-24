// Tạo khóa dữ liệu (nếu chưa có), tài khoản + mật khẩu cho từng GV, ghi users.json (công khai, chỉ chứa khóa đã bọc) và tai-khoan.csv (BÍ MẬT, gửi Trưởng BM).
import fs from 'fs';import {webcrypto as c} from 'crypto';import {wrap,b64,ub} from './crypto.mjs';
const [gvFile,keyFile,outUsers,outCsv]=process.argv.slice(2);
let key;if(fs.existsSync(keyFile))key=ub(fs.readFileSync(keyFile,'utf8').trim());else{key=c.getRandomValues(new Uint8Array(32));fs.writeFileSync(keyFile,b64(key))}
const gv=JSON.parse(fs.readFileSync(gvFile));const A='abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const pw=()=>Array.from(c.getRandomValues(new Uint8Array(12)),b=>A[b%A.length]).join('');
const strip=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const users={},csv=['Ho ten,Ten dang nhap,Mat khau'];const seen=new Set();
for(const [id,g] of Object.entries(gv)){const w=strip(g.ten).split(/\s+/);let u=w.at(-1)+w.slice(0,-1).map(x=>x[0]).join('');while(seen.has(u))u+='2';seen.add(u);
  const p=pw();users[u]={gv:id,...await wrap(key,p)};csv.push(`${g.ten},${u},${p}`)}
fs.writeFileSync(outUsers,JSON.stringify(users));fs.writeFileSync(outCsv,'\ufeff'+csv.join('\n'));console.log(Object.keys(users).length,'tài khoản');
