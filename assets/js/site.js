// Las Palmas 104 — shared UI behaviour
(function(){
  var nav = document.getElementById('nav');
  function onScroll(){ if(nav){ nav.classList.toggle('solid', window.scrollY > 40); } }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var burger = document.querySelector('.burger');
  var mobile = document.getElementById('mobile');
  if(burger && mobile){
    var setMenu = function(open){ mobile.classList.toggle('open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    burger.setAttribute('aria-expanded', 'false');
    burger.addEventListener('click', function(){ setMenu(true); var c = mobile.querySelector('.close'); if(c){ c.focus(); } });
    mobile.querySelectorAll('a,.close').forEach(function(a){
      a.addEventListener('click', function(){ setMenu(false); });
    });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape' && mobile.classList.contains('open')){ setMenu(false); burger.focus(); } });
  }

  // reveal on scroll
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0, rootMargin:'0px 0px -40px 0px'});   // any part in view reveals; a ratio threshold never fires on sections taller than ~7 screens
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // lightbox for gallery
  var lb = document.getElementById('lb');
  if(lb){
    var lbimg = lb.querySelector('img');
    document.querySelectorAll('[data-lb]').forEach(function(img){
      img.addEventListener('click', function(){ lbimg.src = img.getAttribute('src'); lb.classList.add('open'); });
      img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
      img.addEventListener('keydown', function(e){ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); img.click(); } });
    });
    lb.addEventListener('click', function(){ lb.classList.remove('open'); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ lb.classList.remove('open'); } });
  }
})();
