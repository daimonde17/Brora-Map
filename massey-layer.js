// massey-layer.js
// Optional "Massey family (Cheshire)" layer for the Brora Heritage Map.
// Paternal line from Richard Massey (b. c.1724) to David Walter Massey (d. 1989).
// Living people are deliberately left out.
//
// Loaded BEFORE map.js. It defines two functions and touches nothing else:
//   buildMasseyLayer()                 -> returns a Leaflet featureGroup
//   addMasseyZoomButton(map, layer)    -> adds a "Zoom to Cheshire" button

(function () {
  const COLS = ['#27386b', '#3b5a9d', '#2f86a6', '#2e9c82', '#8aa534', '#d1a02a', '#dd7a2b'];

  const PEOPLE = [
    { n: 'Richard Massey', y: 'c.1724 to 1793' },
    { n: 'Stephen Massey', y: '1765 to 1833' },
    { n: 'William Massey', y: '1793 to 1851' },
    { n: 'Joseph Henry Massey', y: '1836 to 1893' },
    { n: 'Joseph Henry Massey', y: '1861 to 1930' },
    { n: 'James Massey', y: '1888 to 1970' },
    { n: 'David Walter Massey', y: '1924 to 1989' }
  ];

  // Approximate coordinates. Chorley and Moreton are best estimates: check against the map.
  const PLACES = {
    alderley:     { n: 'Alderley',               ll: [53.2960, -2.2400] },
    chorley:      { n: 'Chorley (Alderley)',     ll: [53.2850, -2.2700] },
    wilmslow:     { n: 'Wilmslow (Bollin Fee)',  ll: [53.3280, -2.2290] },
    prestbury:    { n: 'Prestbury',              ll: [53.2930, -2.1470] },
    macclesfield: { n: 'Macclesfield',           ll: [53.2587, -2.1253] },
    gawsworth:    { n: 'Gawsworth',              ll: [53.2330, -2.1860] },
    astbury:      { n: 'Astbury',                ll: [53.1470, -2.2040] },
    moreton:      { n: 'Moreton',                ll: [53.1320, -2.2284] },
    hale:         { n: 'Hale',                   ll: [53.3750, -2.3450] },
    bowdon:       { n: 'Bowdon',                 ll: [53.3790, -2.3770] },
    cheadle:      { n: 'Cheadle and Cheadle Heath', ll: [53.3950, -2.2080] },
    stockport:    { n: 'Stockport',              ll: [53.4106, -2.1575] },
    hazelgrove:   { n: 'Hazel Grove',            ll: [53.3745, -2.1200] },
    norbury:      { n: 'Norbury',                ll: [53.3640, -2.1130] }
  };

  // [person, year, date text, place, text, evidence]  rec = register seen, likely, tree = from family tree only
  const EVENTS = [
    [0, 1724, 'Jun 1724', 'alderley', 'Born at Nether Alderley. Baptism not yet found.', 'tree'],
    [0, 1748, '11 Sep 1748', 'alderley', 'Marries Hannah Carter.', 'rec'],
    [0, 1749, '1749 to 1767', 'alderley', 'Nine children baptised here, including Stephen in 1765.', 'rec'],
    [0, 1793, '1 Sep 1793', 'chorley', 'Buried at Alderley, "of Chorley".', 'likely'],
    [1, 1765, '8 Dec 1765', 'alderley', 'Baptised, son of Richard and Hannah.', 'rec'],
    [1, 1788, '2 Sep 1788', 'wilmslow', 'Marries Patience Burges.', 'rec'],
    [1, 1789, '1789', 'stockport', 'Daughter Patience born here.', 'tree'],
    [1, 1793, '14 Apr 1793', 'alderley', 'Son William baptised.', 'rec'],
    [1, 1833, '4 Oct 1833', 'alderley', 'Buried aged 68. Abode given as Morton (Moreton), where William was miller.', 'rec'],
    [2, 1793, '14 Apr 1793', 'alderley', 'Baptised, son of Stephen and Patience.', 'rec'],
    [2, 1815, '21 Aug 1815', 'gawsworth', 'Marries Sarah Sutton.', 'rec'],
    [2, 1818, '22 Feb 1818', 'prestbury', 'Son Stephen christened.', 'rec'],
    [2, 1820, '20 Aug 1820', 'prestbury', 'Twins John and James christened.', 'rec'],
    [2, 1825, '1825', 'astbury', 'Daughter Elizabeth baptised.', 'rec'],
    [2, 1827, '1827 to 1836', 'moreton', 'Children baptised at Astbury as "of Moreton".', 'rec'],
    [2, 1838, '1838', 'moreton', 'Occupier of the house, mill and fields on the tithe map.', 'rec'],
    [2, 1841, '1841', 'astbury', 'Census.', 'tree'],
    [2, 1851, 'Before 23 Mar 1851', 'hale', 'Dies at Castlehill, Hale.', 'rec'],
    [2, 1851, '23 Mar 1851', 'bowdon', 'Buried at Bowdon, aged 58.', 'rec'],
    [3, 1836, 'Apr 1836', 'moreton', 'Born.', 'tree'],
    [3, 1836, '1 May 1836', 'astbury', 'Baptised at Astbury.', 'rec'],
    [3, 1841, '1841', 'astbury', 'Census.', 'tree'],
    [3, 1851, '1851', 'hale', 'Census.', 'tree'],
    [3, 1860, 'Jul 1860', 'macclesfield', 'Marries.', 'tree'],
    [3, 1861, '1861 and 1871', 'norbury', 'Census, head of household.', 'tree'],
    [3, 1874, '1874', 'norbury', 'Miller at Norbury Mill.', 'tree'],
    [3, 1881, '1881', 'cheadle', 'Census.', 'tree'],
    [3, 1891, '1891', 'wilmslow', 'Census at Bollin Fee.', 'tree'],
    [3, 1893, '16 May 1893', 'norbury', 'Buried at St Thomas, Norbury. Died at Stockport.', 'tree'],
    [4, 1861, '24 Nov 1861', 'norbury', 'Baptised.', 'tree'],
    [4, 1871, '1871', 'norbury', 'Census.', 'tree'],
    [4, 1881, '1881', 'stockport', 'Census.', 'tree'],
    [4, 1882, 'Jan 1882', 'stockport', 'Marries.', 'tree'],
    [4, 1891, '1891', 'norbury', 'Census.', 'tree'],
    [4, 1901, '1901 and 1911', 'hazelgrove', 'Census, Hazel Grove and Bramhall.', 'tree'],
    [4, 1921, '1921', 'hazelgrove', '238 London Road. Labourer in a steel works.', 'tree'],
    [4, 1930, 'Apr 1930', 'stockport', 'Dies.', 'tree'],
    [5, 1888, '27 Sep 1888', 'norbury', 'Born.', 'tree'],
    [5, 1891, '1891', 'norbury', 'Census.', 'tree'],
    [5, 1901, '1901', 'hazelgrove', 'Census, Hazel Grove and Bramhall.', 'tree'],
    [5, 1911, '2 Apr 1911', 'hazelgrove', '238 London Road.', 'tree'],
    [5, 1921, '1921', 'hazelgrove', 'Machine stumper at Chestergate Hat Works.', 'tree'],
    [5, 1939, '1939', 'hazelgrove', '23 Hatherlow Lane.', 'tree'],
    [6, 1924, '20 Aug 1924', 'stockport', 'Born.', 'tree'],
    [6, 1948, '30 Sep 1948', 'cheadle', '11 Bow Street, Cheadle Heath. Address on his Burma Star medal card.', 'tree'],
    [6, 1989, '9 Jun 1989', 'stockport', 'Dies.', 'tree']
  ].map(e => ({ p: e[0], y: e[1], d: e[2], pl: e[3], t: e[4], c: e[5] }));

  const LABEL = { rec: 'Record seen', likely: 'Likely', tree: 'From family tree' };

  window.buildMasseyLayer = function () {
    const group = L.featureGroup();

    // One line per person, following them from place to place in date order.
    PEOPLE.forEach((person, i) => {
      const seq = EVENTS.filter(e => e.p === i).sort((a, b) => a.y - b.y)
        .map(e => e.pl).filter((k, j, a) => j === 0 || k !== a[j - 1]);
      if (seq.length < 2) return;
      L.polyline(seq.map(k => PLACES[k].ll), { color: COLS[i], weight: 2.5, opacity: 0.6 })
        .bindTooltip(person.n + ' (' + person.y + ')', { sticky: true })
        .addTo(group);
    });

    // One marker per place; the popup lists every record there, grouped by person.
    Object.keys(PLACES).forEach(k => {
      const here = EVENTS.filter(e => e.pl === k).sort((a, b) => a.y - b.y);
      if (!here.length) return;
      const who = [...new Set(here.map(e => e.p))];
      let html = '<h3>' + PLACES[k].n + '</h3><p><i>Massey family line</i></p>';
      who.forEach(i => {
        html += '<p style="margin:8px 0 2px"><b style="color:' + COLS[i] + '">' +
          PEOPLE[i].n + '</b> (' + PEOPLE[i].y + ')</p><ul style="margin:0;padding-left:18px">';
        here.filter(e => e.p === i).forEach(e => {
          html += '<li><b>' + e.d + '</b>. ' + e.t + ' <small>[' + LABEL[e.c] + ']</small></li>';
        });
        html += '</ul>';
      });
      const newest = Math.max(...who);
      L.circleMarker(PLACES[k].ll, {
        radius: 7 + Math.min(who.length, 4), color: '#ffffff', weight: 2,
        fillColor: COLS[newest], fillOpacity: 0.95
      }).bindPopup(html, { maxHeight: 300 }).bindTooltip(PLACES[k].n).addTo(group);
    });

    return group;
  };

  window.addMasseyZoomButton = function (map, layer) {
    const ctl = L.control({ position: 'topleft' });
    ctl.onAdd = function () {
      const b = L.DomUtil.create('button', 'leaflet-bar');
      b.type = 'button';
      b.textContent = 'Zoom to Cheshire';
      b.style.cssText = 'padding:6px 10px;background:#fff;cursor:pointer;font:600 13px sans-serif;border:2px solid rgba(0,0,0,.25);border-radius:4px';
      L.DomEvent.disableClickPropagation(b);
      b.addEventListener('click', function () {
        if (!map.hasLayer(layer)) layer.addTo(map);
        map.fitBounds(layer.getBounds().pad(0.15));
      });
      return b;
    };
    ctl.addTo(map);
  };
})();
