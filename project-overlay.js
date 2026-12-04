import {ProjectDecks} from './project-decks.js?v=20261205-gallery-video-1';
export function createProjectOverlay({motion,setMotion,onStateChange=()=>{}}){
  const dialog=document.getElementById('modal'),shell=dialog.querySelector('.dialog-shell'),root=document.getElementById('overlayDeck'),video=document.getElementById('modalVideo'),film=document.getElementById('overlayFilm'),filmList=document.getElementById('overlayFilmList'),filmButton=document.getElementById('overlayFilmToggle'),closeButton=document.getElementById('closeModal');
  let deck=null,trigger=null,project=null,closing=false,openingAnimation=null,previousOverflow='',originalScroll=0;
  let projectVideos=[];
  const videosFor=selected=>Array.isArray(selected.videos)&&selected.videos.length?selected.videos:selected.video?[{src:selected.video,title:selected.title}]:[];
  function playProjectVideo(index,autoplay=true){const item=projectVideos[index];if(!item)return;video.pause();video.src=item.src;video.poster=project.images[0]?.src||'';video.load();for(const [i,button] of [...filmList.children].entries())button.setAttribute('aria-pressed',String(i===index));if(autoplay)video.play().catch(()=>{})}
  function renderFilmList(){filmList.replaceChildren();if(projectVideos.length<2){filmList.hidden=true;return}filmList.hidden=false;projectVideos.forEach((item,index)=>{const button=document.createElement('button');button.type='button';button.textContent=item.title||`${project.title} video ${index+1}`;button.setAttribute('aria-pressed',String(index===0));button.addEventListener('click',()=>playProjectVideo(index));filmList.append(button)})}
  const transition=(frames,options)=>motion()?shell.animate(frames,options):null;
  function sourceTransform(){
    const from=trigger?.querySelector('.project-orbit-preview')?.getBoundingClientRect()||trigger?.getBoundingClientRect(),to=shell.getBoundingClientRect();
    if(!from||!from.width)return 'translateY(20px) scale(.96)';
    const scale=Math.max(.35,Math.min(.8,from.width/to.width));return `translate(${from.x+from.width/2-to.x-to.width/2}px,${from.y+from.height/2-to.y-to.height/2}px) scale(${scale})`;
  }
  const motionButton=document.getElementById('overlayMotionToggle'),motionNotice=document.getElementById('overlayMotionNotice');
  function updateMotionControls(){const enabled=motion();motionButton.textContent=enabled?'Animations: On':'Enable animation';motionButton.setAttribute('aria-pressed',String(enabled));motionButton.dataset.enabled=String(enabled);motionNotice.hidden=enabled;}
  function enableMotion(){setMotion('on');updateMotionControls();if(deck){deck.wantsPlay=true;const enabledDeck=deck;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(deck===enabledDeck&&dialog.open&&!root.hidden){deck.carousel.step(1);deck.sync()}}));deck.sync()}}
  motionButton.addEventListener('click',()=>{if(motion())setMotion('off');else enableMotion()});
  function sync(){deck?.sync();onStateChange(dialog.open)}
  async function open(selected,button){
    if(dialog.open||closing)return;
    project=selected;trigger=button;previousOverflow=document.body.style.overflow;window.scrollTo({top:window.scrollY,left:window.scrollX,behavior:'instant'});originalScroll=window.scrollY;
    document.getElementById('modalTitle').textContent=project.title;document.getElementById('overlayCategory').textContent=project.category;
    projectVideos=videosFor(project);renderFilmList();film.hidden=true;root.hidden=false;filmButton.hidden=!projectVideos.length;filmButton.textContent='Watch film';filmButton.setAttribute('aria-pressed','false');dialog.classList.remove('is-focused');
    dialog.showModal();dialog.classList.add('open');document.body.style.overflow='hidden';
    deck=new ProjectDecks(root,{prefix:'overlay',singleProject:true,includeVideos:true,motion,onEnableMotion:enableMotion,onOpen:()=>{
      const focused=dialog.classList.toggle('is-focused');deck.elements.open.textContent=focused?'Restore view':'Enlarge image';
    }});
    await deck.setProjects([project]);deck.elements.open.textContent='Enlarge image';
    const transform=sourceTransform();openingAnimation=transition([{transform,opacity:.12},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:520,easing:'cubic-bezier(.22,1,.36,1)'});
    updateMotionControls();closeButton.focus({preventScroll:true});sync();
  }
  async function close(){
    if(!dialog.open||closing)return;closing=true;deck?.pause();video.pause();root.querySelectorAll('video').forEach(item=>item.pause());
    const from={transform:getComputedStyle(shell).transform,opacity:getComputedStyle(shell).opacity};openingAnimation?.cancel();
    const animation=transition([from,{transform:sourceTransform(),opacity:0}],{duration:260,easing:'cubic-bezier(.4,0,.2,1)'});
    if(animation)await animation.finished.catch(()=>{});
    dialog.close();dialog.classList.remove('open','is-focused');animation?.cancel();deck?.destroy();deck=null;video.removeAttribute('src');video.load();film.hidden=true;filmList.replaceChildren();projectVideos=[];
    document.body.style.overflow=previousOverflow;window.scrollTo({top:originalScroll,behavior:'instant'});closing=false;trigger?.focus({preventScroll:true});sync();
  }
  filmButton.addEventListener('click',()=>{
    const show=film.hidden;film.hidden=!show;root.hidden=show;filmButton.textContent=show?'View images':'Watch film';filmButton.setAttribute('aria-pressed',String(show));
    if(show){deck.pause();root.querySelectorAll('video').forEach(item=>item.pause());deck.grid=true;playProjectVideo(0)}else{video.pause();deck.grid=false;deck.sync()}
  });
  dialog.addEventListener('keydown',event=>{if(!event.target?.closest?.('video')&&!event.defaultPrevented&&!root.hidden&&(event.key==='ArrowLeft'||event.key==='ArrowRight')){event.preventDefault();deck.interacted();deck.carousel.step(event.key==='ArrowRight'?1:-1)}});
  closeButton.addEventListener('click',close);dialog.addEventListener('cancel',event=>{event.preventDefault();close()});dialog.addEventListener('click',event=>{if(event.target===dialog)close()});
  window.addEventListener('portfolio-motion-change',()=>{updateMotionControls();deck?.motionChanged();if(!motion()){openingAnimation?.cancel();shell.getAnimations().forEach(animation=>animation.cancel())}});
  return {open,close,get isOpen(){return dialog.open}};
}
