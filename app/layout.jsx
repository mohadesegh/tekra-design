import './style.css';
import {base} from '../lib/store';
export const metadata={metadataBase:new URL(base()),title:'TEKRA — Sculptural Womenswear',robots:{index:process.env.SITE_LIVE==='true',follow:process.env.SITE_LIVE==='true'}};
export default function Layout({children}){return <html lang="en" dir="ltr"><body>{children}</body></html>}
