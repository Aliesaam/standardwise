(function(){
  var nav=document.querySelector('.nav-links,.services-nav-links');
  var container=document.querySelector('.nav-container,.services-nav-container');
  if(!nav||!container) return;
  var ar=document.documentElement.lang==='ar';
  var btn=document.createElement('button');
  btn.className='menu-toggle'; btn.type='button';
  btn.setAttribute('aria-label', ar?'فتح القائمة':'Open menu');
  btn.setAttribute('aria-expanded','false');
  btn.innerHTML='<span></span><span></span><span></span>';
  container.insertBefore(btn, container.firstChild);
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('menu-open');
    btn.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
  });
  var dropdown=nav.querySelector('.services-dropdown');
  if(dropdown){
    var back=document.createElement('button');
    back.type='button'; back.className='services-back';
    back.textContent=ar?'‹ رجوع':'‹ Back';
    back.addEventListener('click',function(){nav.classList.remove('services-open');});
    dropdown.insertBefore(back,dropdown.firstChild);
  }
  var trigger=nav.querySelector('.services-trigger');
  if(trigger){
    trigger.addEventListener('click',function(e){
      if(window.innerWidth<=768){
        e.preventDefault();
        nav.classList.toggle('services-open');
      }
    });
  }
  nav.addEventListener('click',function(e){
    var a=e.target.closest('a');
    if(a && !a.classList.contains('services-trigger')){
      nav.classList.remove('menu-open','services-open'); btn.classList.remove('open');
    }
  });
})();
