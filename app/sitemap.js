import {read,base} from '../lib/store';
export const dynamic='force-dynamic';
export default async function sitemap(){const {products}=await read();return [{url:base()},...products.filter(p=>p.published).map(p=>({url:base()+'/products/'+p.slug}))]}
