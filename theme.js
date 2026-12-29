/* StandardWise light/dark toggle — choice remembered on this device only.
   First visit follows the visitor's device setting. No data leaves the browser. */
(function(){
  var ar=document.documentElement.lang==='ar';
  function label(){var dark=document.documentElement.getAttribute('data-theme')!=='light';
    return dark?(ar?'☀ فاتح':'☀ Light'):(ar?'☾ داكن':'☾ Dark');}
  var nav=document.querySelector('.nav-links,.services-nav-links');
  if(!nav) return;
  var btn=document.createElement('button');
  btn.type='button'; btn.className='theme-toggle'; btn.textContent=label();
  btn.setAttribute('aria-label', ar?'تبديل المظهر الفاتح والداكن':'Switch light and dark layout');
  var lang=nav.querySelector('.lang-toggle');
  if(lang) nav.insertBefore(btn,lang); else nav.appendChild(btn);
  btn.addEventListener('click',function(){
    var next=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';
    document.documentElement.setAttribute('data-theme',next);
    try{localStorage.setItem('sw-theme',next);}catch(e){}
    btn.textContent=label();
  });
})();
