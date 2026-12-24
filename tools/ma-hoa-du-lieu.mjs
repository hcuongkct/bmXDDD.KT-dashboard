// Đọc data.json (các collection của web Claude), mã hóa bằng khóa dữ liệu, ghi data.enc.json để đưa lên GitHub Pages.
import fs from 'fs';import {encJSON,ub} from './crypto.mjs';
const [inp,keyFile,out]=process.argv.slice(2);const data=JSON.parse(fs.readFileSync(inp));data.capNhat=new Date().toISOString();
fs.writeFileSync(out,JSON.stringify(await encJSON(ub(fs.readFileSync(keyFile,'utf8').trim()),data)));console.log('ok',out);
