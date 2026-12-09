import pg from 'pg';
const {Pool}=pg;
export const db=globalThis.tekraPool||new Pool({connectionString:process.env.DATABASE_URL,max:10});
if(process.env.NODE_ENV!=='production')globalThis.tekraPool=db;
export async function transaction(fn){const c=await db.connect();try{await c.query('BEGIN');const result=await fn(c);await c.query('COMMIT');return result}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}}
