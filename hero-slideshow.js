/* Hero slideshow: crossfade, first-party only */
(function(){var s=document.querySelectorAll('.hero-slide');if(s.length<2)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var i=0;setInterval(function(){s[i].classList.remove('is-active');i=(i+1)%s.length;s[i].classList.add('is-active');},6000);})();
