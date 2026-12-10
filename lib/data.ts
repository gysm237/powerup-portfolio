import fs from 'node:fs';import path from 'node:path';import matter from 'gray-matter';
export type Lang='en'|'fr';export type Post={slug:string;lang:Lang;title:string;description:string;platform:string;category:string;difficulty:string;date:string;tags:string[];status:string;body:string};
const dir=path.join(process.cwd(),'content','writeups');
export function posts(lang:Lang):Post[]{return fs.readdirSync(dir).filter(x=>x.endsWith('.'+lang+'.mdx')).map(file=>{const {data,content}=matter(fs.readFileSync(path.join(dir,file),'utf8'));return {slug:file.replace('.'+lang+'.mdx',''),lang,title:String(data.title||''),description:String(data.description||''),platform:String(data.platform||''),category:String(data.category||''),difficulty:String(data.difficulty||''),date:String(data.date||''),tags:Array.isArray(data.tags)?data.tags:[],status:String(data.status||'draft'),body:content}}).filter(x=>x.status==='published').sort((a,b)=>b.date.localeCompare(a.date))}
export function getPost(lang:Lang,slug:string){return posts(lang).find(p=>p.slug===slug)}
export function allSlugs(){return ['en','fr'].flatMap(l=>posts(l as Lang).map(p=>({lang:l,slug:p.slug})))}
