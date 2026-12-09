import Store from './Store';
import {read} from '../lib/store';
export const dynamic='force-dynamic';
export async function generateMetadata(){const {content}=await read();return {title:content.title,description:content.description,alternates:{canonical:'/'},openGraph:{locale:'fa_IR',title:content.title,description:content.description,images:[content.hero]}}}
export default async function Page(){const {products,content}=await read();return <Store products={products.filter(p=>p.published)} content={content}/>}
