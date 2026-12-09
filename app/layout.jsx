import './style.css';
import '@fontsource-variable/vazirmatn';
import {base} from '../lib/store';
export const metadata={metadataBase:new URL(base()),title:'تکرا | TEKRA',robots:{index:process.env.SITE_LIVE==='true',follow:process.env.SITE_LIVE==='true'}};
export default function Layout({children}){return <html lang="fa" dir="rtl"><body>{children}</body></html>}
