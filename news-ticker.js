/* StandardWise news ticker — first-party only.
   Fetches headlines from /api/news on this domain (server-side RSS).
   If anything fails or there are no items, no bar is shown. */
(function () {
    var isAr = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
    var label = isAr ? 'أخبار الأعمال — مصر والسعودية' : 'Egypt & Saudi Business News';

    function build(items) {
        var bar = document.createElement('div');
        bar.className = 'news-ticker';
        bar.setAttribute('aria-label', label);

        var tag = document.createElement('span');
        tag.className = 'news-ticker-label';
        tag.textContent = label;
        bar.appendChild(tag);

        var viewport = document.createElement('div');
        viewport.className = 'news-ticker-viewport';
        var track = document.createElement('div');
        track.className = 'news-ticker-track';

        // Two copies for a seamless loop; second copy hidden from AT.
        for (var copy = 0; copy < 2; copy++) {
            items.forEach(function (it) {
                var a = document.createElement('a');
                a.className = 'news-ticker-item';
                a.href = it.link;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                if (copy === 1) a.setAttribute('aria-hidden', 'true');
                if (copy === 1) a.tabIndex = -1;
                a.textContent = it.title + (it.source ? ' — ' + it.source : '');
                track.appendChild(a);
                var sep = document.createElement('span');
                sep.className = 'news-ticker-sep';
                sep.setAttribute('aria-hidden', 'true');
                sep.textContent = '◆';
                track.appendChild(sep);
            });
        }
        viewport.appendChild(track);
        bar.appendChild(viewport);
        document.body.appendChild(bar);
        bar.addEventListener('click',function(e){if(e.target&&e.target.blur)e.target.blur();});
        function restart(){track.style.animation='none';void track.offsetWidth;track.style.animation='';}
        window.addEventListener('pageshow',function(){if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();restart();});
        document.addEventListener('visibilitychange',function(){if(!document.hidden)restart();});
        bar.addEventListener('touchend',function(){setTimeout(restart,50);},{passive:true});
    }

    fetch('/api/news?lang=' + (isAr ? 'ar' : 'en'))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
            if (data && Array.isArray(data.items) && data.items.length) build(data.items);
        })
        .catch(function () { /* stay silent: no bar */ });
})();
