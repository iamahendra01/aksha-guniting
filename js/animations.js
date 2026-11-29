(function(){
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});
  // work-process timeline
  var st=document.querySelector('.steps');
  if(st){
    var li=[].slice.call(st.querySelectorAll('li')),fill=st.querySelector('.fill'),pi=document.querySelector('.pimg img');
    function go(n){
      li.forEach(function(x,i){x.classList.toggle('on',i===n);x.classList.toggle('done',i<n);x.querySelector('button').setAttribute('aria-expanded',i===n)});
      var a=li[n].querySelector('b');fill.style.height=(a.offsetTop+a.offsetHeight/2-24)+'px';
      if(pi&&li[n].dataset.img&&pi.getAttribute('src')!==li[n].dataset.img){pi.classList.add('sw');setTimeout(function(){pi.src=li[n].dataset.img;pi.classList.remove('sw')},180)}
    }
    li.forEach(function(x,i){x.querySelector('button').addEventListener('click',function(){go(i)})});
    go(0);window.addEventListener('resize',function(){go(li.findIndex(function(x){return x.classList.contains('on')}))});
  }
  // subtle parallax on hero photo (skipped for reduced motion)
  var f=document.querySelector('.frame img');
  if(f&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var t=false;window.addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){f.style.objectPosition='30% '+(40+Math.min(scrollY,500)/20)+'%';t=false})},{passive:true});
  }
})();
