import Link from 'next/link';
import Image from 'next/image';
import type {Metadata} from 'next';
import type {Lang} from '@/lib/data';

const linkedin = 'https://www.linkedin.com/in/steve-martial-guiakam-yamdjeu-1999302ba';
const info = {
 fr: {
  eyebrow:'> cat ./profile/steve-martial.md', role:'Junior SOC Analyst', seeking:'Ouvert aux opportunités SOC Analyst L1', heading:'À propos de moi',
  bio:'Je suis Steve Martial, étudiant en Master 2 professionnel en cybersécurité et cyberdéfense à Douala. Je m’intéresse à la surveillance de sécurité, à l’analyse des journaux, à la détection des menaces et à l’investigation des incidents. Avec PowerUP, je documente mes apprentissages, mes projets Blue Team et mes challenges CTF.',
  education:'Formation', experience:'Expérience', tools:'Compétences & outils', projects:'Projets techniques', connect:'Me retrouver', photo:'Photo professionnelle à ajouter',
  educationItems:['Master 2 professionnel en cybersécurité & cyberdéfense · ENSPD · en cours','Licence Administration Réseaux et Sécurité · IUC · 2024–2025','BTS Réseaux et Sécurité Informatique · IUC · 2023–2024'],
  experienceItems:['Zynixis / CAMLAIT · Supervision Zabbix et diagnostic réseau · 2026','Ydol Ingénierie / SABC · Support et gestion des incidents informatiques · 2025','Bridge Technologies Solution · Intégration Microsoft 365 E5 · 2025','CMIC SA · Support utilisateur et configuration Windows · 2023'],
  projectItems:['Collecte et analyse de journaux avec Wazuh','Détection d’activités suspectes avec Suricata','Investigation réseau avec Wireshark'],
  github:'GitHub : @gysm237',contact:'LinkedIn professionnel',note:'Les projets et compétences sont issus du CV ; les preuves techniques seront ajoutées progressivement.',cta:'Découvrir mes write-ups'
 },
 en: {
  eyebrow:'> cat ./profile/steve-martial.md',role:'Junior SOC Analyst',seeking:'Seeking SOC Analyst L1 opportunities',heading:'About me',
  bio:'I am Steve Martial, a final-year professional Master’s student in Cybersecurity and Cyberdefense in Douala. My interests include security monitoring, log analysis, threat detection, and incident investigation. Through PowerUP, I document what I learn, Blue Team projects, and CTF challenges.',
  education:'Education',experience:'Experience',tools:'Skills & tools',projects:'Technical projects',connect:'Connect',photo:'Professional photo to be added',
  educationItems:['Professional Master’s in Cybersecurity & Cyberdefense · ENSPD · in progress','Bachelor’s in Network Administration & Security · IUC · 2024–2025','BTS in Computer Networks & Security · IUC · 2023–2024'],
  experienceItems:['Zynixis / CAMLAIT · Zabbix monitoring and network troubleshooting · 2026','Ydol Ingénierie / SABC · IT incident support and maintenance · 2025','Bridge Technologies Solution · Microsoft 365 E5 integration · 2025','CMIC SA · User support and Windows configuration · 2023'],
  projectItems:['Log collection and analysis with Wazuh','Suspicious activity detection with Suricata','Network investigation with Wireshark'],
  github:'GitHub: @gysm237',contact:'Professional LinkedIn',note:'Projects and skills come from the résumé; technical evidence will be added progressively.',cta:'Explore my write-ups'
 }
} as const;
export const metadata:Metadata={title:'About Steve Martial | PowerUP',description:'Steve Martial, Junior SOC Analyst, Blue Team and CTF portfolio'};
export default async function AboutPage({params}:{params:Promise<{lang:Lang}>}){
 const {lang}=await params;const d=info[lang==='fr'?'fr':'en'];
 return <main className="about-v52"><div className="wrap">
  <section className="about-hero"><div><p className="eyebrow">{d.eyebrow}</p><p className="about-kicker">POWERUP // STEVE MARTIAL</p><h1>{d.role}</h1><p className="about-status">● {d.seeking}</p><h2>{d.heading}</h2><p className="about-bio">{d.bio}</p><div className="actions"><Link href={'/'+lang+'/writeups'} className="btn primary">{d.cta}</Link><a href={linkedin} className="btn" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div><div className="about-portrait" aria-label={d.photo}><Image className="about-photo" src="/images/powerup-portrait.jpeg" alt={lang==='fr'?'Portrait professionnel pour la page À propos':'Professional portrait for About page'} width={716} height={1080} priority/></div></section>
  <div className="about-columns"><section className="about-panel"><h2>{d.education}</h2><ul>{d.educationItems.map((x,i)=><li key={i}>{x}</li>)}</ul></section><section className="about-panel"><h2>{d.experience}</h2><ul>{d.experienceItems.map((x,i)=><li key={i}>{x}</li>)}</ul></section><section className="about-panel"><h2>{d.tools}</h2><div className="about-tags">{['Security Monitoring','Incident Response','Log Analysis','Wazuh','Splunk','ELK Stack','Suricata','Wireshark','Zabbix','Python','PowerShell'].map(x=><span key={x}>{x}</span>)}</div></section><section className="about-panel"><h2>{d.projects}</h2><ul>{d.projectItems.map((x,i)=><li key={i}>{x}</li>)}</ul><p className="about-note">{d.note}</p></section></div>
  <section className="about-panel about-contact"><h2>{d.connect}</h2><p><a href="https://github.com/gysm237" target="_blank" rel="noopener noreferrer">{d.github} ↗</a></p><p><a href={linkedin} target="_blank" rel="noopener noreferrer">{d.contact} ↗</a></p></section>
 </div></main>
}
