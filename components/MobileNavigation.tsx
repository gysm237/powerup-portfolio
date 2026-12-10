'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {dictionary} from '@/lib/i18n';
import type {Lang} from '@/lib/data';
export default function MobileNavigation({lang}:{lang:Lang}){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[open]);
 const d=dictionary[lang];const other=lang==='fr'?'en':'fr';
 const path=pathname?.replace(/^\/(fr|en)(?=\/|$)/,'')||'';
 const links=[['',d.home],['/writeups',d.writeups],['/knowledge',d.knowledge],['/about',d.about],['/contact',d.contact]] as const;
 return <header className="header"><nav className="wrap nav powerup-nav" aria-label={lang==='fr'?'Navigation principale':'Main navigation'}>
 <Link className="logo" href={'/'+lang} onClick={()=>setOpen(false)}>◉ POWER<span>UP</span></Link>
 <div className="nav-controls"><Link className="language" href={'/'+other+path} aria-label={lang==='fr'?'Switch to English':'Passer en français'}>{other.toUpperCase()}</Link><button type="button" className="menu-toggle" aria-expanded={open} aria-haspopup="true" aria-controls="powerup-menu" aria-label={lang==='fr'?(open?'Fermer le menu':'Ouvrir le menu'):(open?'Close menu':'Open menu')} onClick={()=>setOpen(x=>!x)}><span aria-hidden="true">{open?'✕':'☰'}</span></button></div>
 <div className={'links mobile-links '+(open?'is-open':'')} id="powerup-menu">{links.map(([href,label])=><Link key={href} href={'/'+lang+href} aria-current={pathname==='/'+lang+href?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</div>
 </nav></header>
}
