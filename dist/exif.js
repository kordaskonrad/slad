/* Local bounded JPEG/TIFF metadata reader; no network and no dependencies. */
(function(root){
function readExif(buffer){
 const d=new DataView(buffer); const size=d.byteLength; const result={}; let base=0,end=size;
 if(size<8)return result;
 if(d.getUint16(0)===0xffd8){let p=2,found=false;while(p+4<=size){if(d.getUint8(p)!==255)break;while(p<size&&d.getUint8(p)===255)p++;if(p>=size)break;const m=d.getUint8(p++);if(m===0xda||m===0xd9)break;if(m===1||(m>=0xd0&&m<=0xd7))continue;if(p+2>size)break;const n=d.getUint16(p);if(n<2||p+n>size)break;if(m===0xe1&&n>=8&&d.getUint32(p+2)===0x45786966&&d.getUint16(p+6)===0){base=p+8;end=p+n;found=true;break;}p+=n;}if(!found)return result;}
 if(base+8>end)return result;
 const order=d.getUint16(base);if(order!==0x4949&&order!==0x4d4d)return result;const le=order===0x4949;const valid=(p,n)=>Number.isSafeInteger(p)&&p>=base&&n>=0&&p+n<=end;const u16=p=>d.getUint16(p,le),u32=p=>d.getUint32(p,le);if(u16(base+2)!==42)return result;
 const dirs=new Set();function dir(off){const p=base+off;if(!valid(p,2)||dirs.has(p))return {};dirs.add(p);const n=u16(p);if(n>512||!valid(p+2,n*12))return{};const tags={};for(let i=0;i<n;i++){const e=p+2+i*12,t=u16(e),type=u16(e+2),count=u32(e+4),unit=({1:1,2:1,3:2,4:4,5:8,7:1})[type];if(!unit||!count||count>4096)continue;const bytes=unit*count,at=bytes<=4?e+8:base+u32(e+8);if(!valid(at,bytes))continue;if(type===2){let str='';for(let j=0;j<count&&d.getUint8(at+j);j++)str+=String.fromCharCode(d.getUint8(at+j));tags[t]=str.slice(0,200).trim();}else if(type===3||type===4){tags[t]=type===3?u16(at):u32(at);}else if(type===5&&count<=4){tags[t]=Array.from({length:count},(_,j)=>{const a=at+j*8,den=u32(a+4);return den?u32(a)/den:NaN;});}}return tags;}
 const main=dir(u32(base+4));const ex=Number.isInteger(main[0x8769])?dir(main[0x8769]):{};const gps=Number.isInteger(main[0x8825])?dir(main[0x8825]):{};
 for(const [key,value] of Object.entries({make:main[0x10f],model:main[0x110],date:ex[0x9003]||main[0x132],offset:ex[0x9011]}))if(typeof value==='string'&&value)result[key]=value;
 function coord(a,ref,max){if(!Array.isArray(a)||a.length!==3||!a.every(Number.isFinite)||a[0]>max||a[1]>=60||a[2]>=60||!['N','S','E','W'].includes(ref))return null;const v=a[0]+a[1]/60+a[2]/3600;return v<=max?v*(['S','W'].includes(ref)?-1:1):null;}
 const lat=coord(gps[2],gps[1],90),lon=coord(gps[4],gps[3],180);if(lat!==null&&lon!==null&&['N','S'].includes(gps[1])&&['E','W'].includes(gps[3]))result.gps={lat,lon};
 return result;
}
root.readExif=readExif;if(typeof module!=='undefined')module.exports=readExif;
})(globalThis);
