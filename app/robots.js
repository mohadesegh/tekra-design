import {base} from '../lib/store';
export default function robots(){return {rules:{userAgent:'*',allow:process.env.SITE_LIVE==='true'?'/':undefined,disallow:process.env.SITE_LIVE==='true'?['/api/','/admin/']:'/'},sitemap:base()+'/sitemap.xml'}}
