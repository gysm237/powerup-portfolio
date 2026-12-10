import {notFound} from 'next/navigation';
import Link from 'next/link';
import {compileMDX} from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import {getPost,allSlugs,posts,type Lang} from '@/lib/data';
import {dictionary} from '@/lib/i18n';
import {ImageZoom,CodeBlock,TableOfContents} from '@/components/ArticleEnhancements';
import type {Metadata} from 'next';
import type {ReactNode} from 'react';
export function generateStaticParams(){return allSlugs()}
export async function generateMetadata({params}:{params:Promise<{lang:Lang;slug:string}>}):Promise<Metadata>{const {lang,slug}=await params;const p=getPost(lang,slug);return {title:p?.title||'Write-up',description:p?.description}}
function headingId(text:string,index:number){return 'section-'+index+'-'+text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
export default async function Article({params}:{params:Promise<{lang:Lang;slug:string}>}){
 const {lang,slug}=await params;const p=getPost(lang,slug);if(!p)notFound();const d=dictionary[lang];
 const headings=Array.from(p.body.matchAll(/^##\s+(.+)$/gm)).map((m,i)=>({id:headingId(m[1],i),text:m[1]}));
 let index=0;
 const {content}=await compileMDX({source:p.body,options:{mdxOptions:{remarkPlugins:[remarkGfm]}},components:{
 h2:({children}:{children?:ReactNode})=>{const id=headings[index++]?.id;return <h2 id={id}>{children}</h2>},
 img:({src,alt}:{src?:string;alt?:string})=><ImageZoom src={src||''} alt={alt||'Challenge screenshot'}/>,
 pre:({children}:{children?:ReactNode})=><CodeBlock>{children}</CodeBlock>
 }});
 const list=posts(lang);const current=list.findIndex(x=>x.slug===slug);const previous=current>0?list[current-1]:undefined;const next=current>=0&&current<list.length-1?list[current+1]:undefined;
 const alternate=lang==='fr'?'en':'fr';const alternateAvailable=!!getPost(alternate,slug);
 return <main><article className="article wrap">
 <div className="article-toolbar"><Link className="eyebrow" href={'/'+lang+'/writeups'}>← {d.back}</Link>{alternateAvailable&&<Link className="language" href={'/'+alternate+'/writeups/'+slug}>{alternate.toUpperCase()} ↗</Link>}</div>
 <p><span className="badge">{p.platform} · {p.category}</span></p><h1>{p.title}</h1><p className="lede">{p.description}</p>
 <dl className="meta"><div><dt>{d.platform}</dt><dd>{p.platform}</dd></div><div><dt>{d.difficulty}</dt><dd>{p.difficulty}</dd></div><div><dt>{d.status}</dt><dd>{p.status}</dd></div><div><dt>{d.published}</dt><dd>{p.date || (lang==='fr'?'Non renseignée':'Not specified')}</dd></div></dl>
 <div className="article-layout"><div className="prose">{content}</div><TableOfContents items={headings} lang={lang}/></div>
 <nav className="article-pagination" aria-label="Write-up navigation"><div>{previous&&<Link href={'/'+lang+'/writeups/'+previous.slug}>← {previous.title}</Link>}</div><Link href={'/'+lang+'/writeups'}>{d.writeups}</Link><div>{next&&<Link href={'/'+lang+'/writeups/'+next.slug}>{next.title} →</Link>}</div></nav>
 </article></main>
}
