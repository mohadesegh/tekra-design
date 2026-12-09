import {createHmac,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
export function equal(a,b){const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)}
export function token(exp){return exp+'.'+createHmac('sha256',process.env.ADMIN_SECRET).update(exp).digest('hex')}
export async function authorized(){if(!process.env.ADMIN_SECRET)return false;const value=(await cookies()).get('tekra_session')?.value||'';const exp=value.split('.')[0];return Number(exp)>Date.now()&&equal(value,token(exp))}
