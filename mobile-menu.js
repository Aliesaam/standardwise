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
  nav.addEventListener('click',function(e){
    if(e.target.closest('a') && !e.target.closest('.services-trigger')){
      nav.classList.remove('menu-open'); btn.classList.remove('open');
    }
  });
})();
