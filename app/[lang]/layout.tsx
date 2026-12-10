import {notFound} from 'next/navigation';
import MobileNavigation from '@/components/MobileNavigation';
import {dictionary} from '@/lib/i18n';
import type {Lang} from '@/lib/data';
export function generateStaticParams(){return [{lang:'en'},{lang:'fr'}]}
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}){
 const {lang}=await params;if(lang!=='en'&&lang!=='fr')notFound();const d=dictionary[lang as Lang];
 return <><MobileNavigation lang={lang as Lang}/>{children}<footer className="footer"><div className="wrap">© PowerUP · Steve Martial <span>{d.learn}</span></div></footer></>
}
