import fs from 'node:fs/promises';
const entries = [
 ['process-consultation','https://images.pexels.com/photos/23496672/pexels-photo-23496672/free-photo-of-interior-designers-talking-over-house-construction-drawing.jpeg?auto=compress&w=1200','https://www.pexels.com/photo/interior-designers-talking-over-house-construction-drawing-23496672/','Vitaly Gariev'],
 ['process-drawing','https://images.pexels.com/photos/6615196/pexels-photo-6615196.jpeg?auto=compress&w=1000','https://www.pexels.com/photo/person-holding-ruler-and-pencil-6615196/','Tima Miroshnichenko'],
 ['process-samples','https://images.pexels.com/photos/4968698/pexels-photo-4968698.jpeg?auto=compress&w=1000','https://www.pexels.com/photo/paper-paint-samples-and-material-samples-4968698/','Kaboompics'],
 ['process-carpentry','https://images.pexels.com/photos/7480729/pexels-photo-7480729.jpeg?auto=compress&w=1000','https://www.pexels.com/photo/man-working-in-a-carpentry-7480729/','cottonbro studio'],
 ['residence-light','https://images.unsplash.com/photo-1754613389158-3b13a051a81a?auto=format&fit=crop&w=1600&q=85','https://unsplash.com/photos/cozy-living-room-with-neutral-tones-and-natural-light-srzKmNLovaQ','EZcurtain Life'],
 ['office-meeting','https://images.pexels.com/photos/7534168/pexels-photo-7534168.jpeg?auto=compress&w=1600','https://www.pexels.com/photo/interior-of-spacious-modern-office-7534168/','Max Vakhtbovych'],
 ['office-wood','https://images.pexels.com/photos/33827310/pexels-photo-33827310/free-photo-of-modern-office-interior-with-wooden-furniture.jpeg?auto=compress&w=1200','https://www.pexels.com/photo/modern-office-interior-with-wooden-furniture-33827310/','Capture Crew'],
 ['residence-dark','https://images.pexels.com/photos/26796815/pexels-photo-26796815.jpeg?auto=compress&w=1600','https://www.pexels.com/photo/interior-of-a-modern-living-room-26796815/','Zhengchen Bao'],
 ['residence-open','https://images.pexels.com/photos/36023384/pexels-photo-36023384.jpeg?auto=compress&w=1800','https://www.pexels.com/photo/modern-minimalist-living-room-with-neutral-tones-36023384/','Real Estate 4k'],
 ['texture-concrete','https://images.pexels.com/photos/20818875/pexels-photo-20818875.jpeg?auto=compress&w=800','https://www.pexels.com/photo/grainy-gray-concrete-texture-20818875/','Артем Дворецкий'],
 ['texture-wood','https://images.pexels.com/photos/172288/pexels-photo-172288.jpeg?auto=compress&w=800','https://www.pexels.com/photo/brown-wood-172288/','FWStudio'],
];
await fs.mkdir('public/images',{recursive:true});
const results=await Promise.all(entries.map(async ([name,url,source,author])=>{const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error(`${name}: ${r.status}`);const data=Buffer.from(await r.arrayBuffer());await fs.writeFile(`public/images/${name}.jpg`,data);return {file:`/images/${name}.jpg`,source,author,license:url.includes('pexels')?'https://www.pexels.com/license/':'https://unsplash.com/license',bytes:data.length};}));
await fs.writeFile('public/images/credits.json',JSON.stringify([...results,{file:'/images/material-study.png',source:'Generated visual material study for this demo',author:'OpenAI ImageGen',note:'Four conceptual variants; not a documented client project.'}],null,2));
console.log(results.map(r=>`${r.file}: ${Math.round(r.bytes/1024)} KB`).join('\n'));
