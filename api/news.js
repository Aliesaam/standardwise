// StandardWise news ticker — server-side RSS fetch (Vercel function).
// The browser only ever talks to /api/news on this domain; no third-party
// scripts, trackers, or direct third-party requests from the visitor.
// Sources: Google News RSS search feeds for Egypt + Saudi business/finance.
const FEEDS = {
    en: [
        'https://news.google.com/rss/search?q=Egypt+business+when:3d+OR+economy+OR+finance+OR+tax&hl=en-US&gl=EG&ceid=EG:en',
        'https://news.google.com/rss/search?q=Saudi+Arabia+business+when:3d+OR+economy+OR+finance+OR+zakat+OR+tax&hl=en-US&gl=SA&ceid=SA:en',
        'https://news.google.com/rss/search?q=site:enterpriseam.com+when:3d&hl=en-US&gl=EG&ceid=EG:en'
    ],
    ar: [
        'https://news.google.com/rss/search?q=' + encodeURIComponent('مصر اقتصاد OR أعمال OR ضرائب OR مال when:3d') + '&hl=ar&gl=EG&ceid=EG:ar',
        'https://news.google.com/rss/search?q=' + encodeURIComponent('السعودية اقتصاد OR أعمال OR زكاة OR ضريبة OR مال when:3d') + '&hl=ar&gl=SA&ceid=SA:ar',
        'https://news.google.com/rss/search?q=' + encodeURIComponent('site:enterpriseam.com when:3d') + '&hl=ar&gl=EG&ceid=EG:ar'
    ]
};

function decodeEntities(s) {
    return String(s || '')
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/<[^>]+>/g, '')
        .trim();
}

function tag(block, name) {
    const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
    return m ? decodeEntities(m[1]) : '';
}

function parseFeed(xml) {
    const items = [];
    const blocks = String(xml || '').match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
    for (const block of blocks) {
        let title = tag(block, 'title');
        const link = tag(block, 'link');
        const source = tag(block, 'source');
        const pubDate = tag(block, 'pubDate');
        if (!title || !/^https?:\/\//i.test(link)) continue;
        // Exclude Youm7 (اليوم السابع) at Ayman's request, 27 Dec 2026.
        if (/youm7|اليوم السابع/i.test(source + ' ' + title + ' ' + link)) continue;
        // Google News titles end with " - Source"; strip it, we show source separately.
        if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3)).trim();
        items.push({ title, link, source, pubDate });
    }
    return items;
}

async function fetchFeed(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    try {
        const r = await fetch(url, {
            signal: ctrl.signal,
            headers: { 'User-Agent': 'StandardWise-NewsTicker/1.0 (+https://www.standardwise-cpa.com)' }
        });
        if (!r.ok) return [];
        return parseFeed(await r.text());
    } catch {
        return [];
    } finally {
        clearTimeout(timer);
    }
}

export default async function handler(req, res) {
    const lang = (req.query && req.query.lang) === 'ar' ? 'ar' : 'en';
    let items = [];
    try {
        const results = await Promise.all(FEEDS[lang].map(fetchFeed));
        // Interleave Egypt / Saudi so both countries appear throughout the bar.
        const seen = new Set();
        const merged = [];
        const max = Math.max(...results.map(r => r.length), 0);
        for (let i = 0; i < max; i++) {
            for (const list of results) {
                const it = list[i];
                if (!it) continue;
                const key = it.title.toLowerCase();
                if (seen.has(key)) continue;
                seen.add(key);
                merged.push(it);
            }
        }
        const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000;
        items = merged.filter(it => { const t = Date.parse(it.pubDate); return !isNaN(t) && t >= cutoff; }).slice(0, 12);
    } catch {
        items = [];
    }
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).json({ lang, items });
}
