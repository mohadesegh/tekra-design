import nextEnv from '@next/env';
import pg from 'pg';
import seed from '../data/seed.json' with {type:'json'};

nextEnv.loadEnvConfig(process.cwd());
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,max:1});
const client=await pool.connect();
try{
  await client.query('BEGIN');
  await client.query('CREATE TABLE IF NOT EXISTS catalog_backups (id bigserial PRIMARY KEY, data jsonb NOT NULL, revision integer NOT NULL, created_at timestamptz NOT NULL DEFAULT now())');
  await client.query('INSERT INTO catalog_backups(data,revision) SELECT data,revision FROM catalog WHERE id=1');
  await client.query('INSERT INTO catalog(id,data,revision) VALUES(1,$1,0) ON CONFLICT(id) DO UPDATE SET data=$1,revision=catalog.revision+1',[JSON.stringify(seed)]);
  await client.query('COMMIT');
  console.log(`Backup saved; catalog migrated with ${seed.products.length} products.`);
}catch(error){
  await client.query('ROLLBACK');
  throw error;
}finally{
  client.release();
  await pool.end();
}
