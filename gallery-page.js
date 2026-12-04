import {loadProjects} from './project-data.js';
import {ProjectDecks} from './project-decks.js?v=20261205-gallery-video-1';
const $=id=>document.getElementById(id),motion=matchMedia('(prefers-reduced-motion: reduce)');
let gallery,preference='system';
try{const saved=localStorage.getItem('portfolio-motion');if(saved==='on'||saved==='off')preference=saved}catch{}
function motionEnabled(){return preference==='on'||(preference!=='off'&&!motion.matches)}
function updateMotion(){const enabled=motionEnabled();$('galleryMotion').textContent='Animations: '+(enabled?'On':'Off');$('galleryMotion').setAttribute('aria-pressed',String(enabled));gallery?.motionChanged()}
function enableMotion(){preference='on';try{localStorage.setItem('portfolio-motion','on')}catch{}updateMotion();if(gallery){gallery.wantsPlay=true;gallery.carousel.step(1);gallery.sync()}}
function galleryVideos(project){return Array.isArray(project.videos)&&project.videos.length?project.videos:project.video?[{src:project.video,title:project.title}]:[]}
$('galleryMotion').addEventListener('click',()=>{if(!motionEnabled())enableMotion();else{preference='off';try{localStorage.setItem('portfolio-motion','off')}catch{}updateMotion()}});
(async()=>{
 try{
  const segment=decodeURIComponent(location.pathname.split('/').filter(Boolean).at(-1)||'').replace(/\.html$/i,'');
  const slugIds={'mocha-wood':'project-2'};
  const id=new URLSearchParams(location.search).get('project')||slugIds[segment]||segment;
  const {projects}=await loadProjects(),project=projects.find(p=>p.id===id);
  if(!project){$('project-title').textContent='Project not found';$('project-status').textContent='This project has not been uploaded, or its link is no longer available. Choose an existing project from the galleries page.';return}
  document.title=project.title+' — Shiva Mishra';$('project-title').textContent=project.title;$('project-category').textContent=project.category;$('project-description').textContent=project.description;
  $('project-gallery').hidden=false;
  gallery=new ProjectDecks($('project-gallery'),{prefix:'gallery',singleProject:true,motion:motionEnabled,onEnableMotion:enableMotion,onOpen:(selected,button,imageIndex)=>{window.open(selected.images[imageIndex].src,'_blank','noopener')}});
  await gallery.setProjects([project]);gallery.elements.open.textContent='View full image ↗';$('project-status').hidden=true;
  const videos=galleryVideos(project);
  if(videos.length){$('project-film').hidden=false;$('project-film-title').textContent=videos[0].title||project.title;$('project-video').src=videos[0].src;$('project-video').poster=project.images[0].src}
  const extraFilms=$('project-extra-films');
  if(videos.length>1){extraFilms.hidden=false;for(const item of videos.slice(1)){const article=document.createElement('article');article.className='project-film';const heading=document.createElement('h2');heading.textContent=item.title||project.title;const player=document.createElement('video');player.controls=true;player.playsInline=true;player.preload='none';player.poster=project.images[0].src;player.src=item.src;article.append(heading,player);extraFilms.append(article)}}
  $('galleryMotion').hidden=false;updateMotion();motion.addEventListener('change',updateMotion);
 }catch(error){$('project-title').textContent='Gallery unavailable';$('project-status').textContent=error.message}
})();
