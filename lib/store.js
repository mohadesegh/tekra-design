import {db,transaction} from './db';
import seed from '../data/seed.json';
export const base=()=>process.env.SITE_URL||'http://localhost:3000';
export async function locked(c){const initial=structuredClone(seed);initial.products=initial.products.map(p=>({...p,published:p.published??false,stock:p.stock||Object.fromEntries(p.sizes.split(',').map(s=>[s,0]))}));await c.query('INSERT INTO catalog(id,data) VALUES(1,$1) ON CONFLICT DO NOTHING',[JSON.stringify(initial)]);const {rows:[r]}=await c.query('SELECT data,revision FROM catalog WHERE id=1 FOR UPDATE');return {...r.data,revision:r.revision}}
export async function read(){const {rows:[r]}=await db.query('SELECT data,revision FROM catalog WHERE id=1');return r?{...r.data,revision:r.revision}:transaction(locked)}
export async function write(c,d){const {revision,...data}=d;await c.query('UPDATE catalog SET data=$1,revision=revision+1 WHERE id=1',[JSON.stringify(data)])}
export async function save(d){return transaction(async c=>{const old=await locked(c);if(old.revision!==d.revision)return false;await write(c,d);return true})}
