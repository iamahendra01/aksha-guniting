document.documentElement.classList.add('js');
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){
    b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  }
  // gallery filter
  var fl=document.querySelector('.filters'),items=[].slice.call(document.querySelectorAll('.gal button'));
  if(fl){fl.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
    [].forEach.call(fl.children,function(c){c.setAttribute('aria-pressed',c===t)});
    items.forEach(function(i){i.classList.toggle('hide',t.dataset.f!=='all'&&i.dataset.c!==t.dataset.f)})})}
  // lightbox
  var d=document.getElementById('lb');
  if(d&&d.showModal){
    var img=d.querySelector('img'),cap=d.querySelector('p');
    items.forEach(function(i){i.addEventListener('click',function(){img.src=i.dataset.full;img.alt=i.dataset.cap;cap.textContent=i.dataset.cap;d.showModal()})});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.x'))d.close()});
  }
})();
