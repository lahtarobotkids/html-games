/* Мирозвери — оригинальная графика игры.
   Все существа и фоны нарисованы кодом (SVG), внешние картинки не используются. */
(function () {
  'use strict';

  const INK = '#20322f';
  const UID = { n: 0 };
  const nextId = (prefix) => prefix + (++UID.n);

  const ICON_PATHS = {
    sword: '<path d="M14.5 3.5 20 3l-.5 5.5L9 19l-4 1 1-4Z"/><path d="m6 14 4 4"/><path d="m13 6 5 5"/>',
    bag: '<path d="M5 8h14l1.5 12h-17Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 13h6"/>',
    team: '<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M2.5 20c.3-4 2.2-6 5.5-6s5.2 2 5.5 6"/><path d="M14 14.5c3.5-.6 6.4.7 7.3 4.5"/>',
    quest: '<path d="M12 3 4.5 7v5.5c0 4.4 3 7.2 7.5 8.5 4.5-1.3 7.5-4.1 7.5-8.5V7Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
    soundOn: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    soundOff: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="m16 9 5 5m0-5-5 5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="m14 6-6 6 6 6"/>',
    run: '<path d="M13 4.5c2 .2 2.7 1.3 2 3l-1 2.6 4 2.4-.8 1.7-4.7-1.8-1.9 3.1"/><path d="m8.3 10.5 3.8-1.1"/><path d="M4 20.5h8M3 17l5-1.5"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><circle cx="12" cy="12" r="2.6"/>',
    potion: '<path d="M9 3h6M10 3v5l-4.5 7a3 3 0 0 0 2.6 4.5h7.8a3 3 0 0 0 2.6-4.5L14 8V3"/><path d="M7 15h10"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 6.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.2.9-4.5 4.3 1.1 6.2L12 17.1 6.5 20l1.1-6.2L3.1 9.5l6.2-.9Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.3-5 1.7 2-5.3Z"/>',
    heart: '<path d="M12 20s-8-4.7-8-10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.3 12 20 12 20Z"/>',
    swap: '<path d="M4 8h15m-4-4 4 4-4 4"/><path d="M20 16H5m4 4-4-4 4-4"/>',
    map: '<path d="m3.5 6 5.5-2 6 2 5.5-2v14l-5.5 2-6-2-5.5 2Z"/><path d="M9 4v14M15 6v14"/>',
    moon: '<path d="M19.5 15.5A8.5 8.5 0 0 1 8.5 4.5a8.5 8.5 0 1 0 11 11Z"/>',
    home: '<path d="m3.5 11 8.5-7 8.5 7"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M12 9v11M3.5 13h17"/><path d="M12 9C10 5 6 4 6 6s3 3 6 3Zm0 0c2-4 6-5 6-3s-3 3-6 3Z"/>'
  };

  function icon(name, size, cls) {
    const s = size || 20;
    return '<svg class="ui-icon ' + (cls || '') + '" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON_PATHS[name] || '') + '</svg>';
  }

  const TYPE_GLYPH = { fire: '▲', nature: '❧', water: '≈', storm: 'ϟ', stone: '◆', normal: '✦' };

  function typeBadge(type, small) {
    const names = { fire: 'Огонь', nature: 'Природа', water: 'Вода', storm: 'Гроза', stone: 'Камень', normal: 'Обычный' };
    return '<span class="type-badge type-' + type + (small ? ' type-badge-small' : '') + '"><span class="type-glyph">' +
      (TYPE_GLYPH[type] || '✦') + '</span>' + names[type] + '</span>';
  }

  const SEAL_INFO = {
    forest: { glyph: '❧', name: 'Печать Леса' },
    lake: { glyph: '≈', name: 'Печать Озера' },
    ruins: { glyph: '◆', name: 'Печать Рун' }
  };

  function sealMedal(kind, lit) {
    const info = SEAL_INFO[kind];
    return '<span class="seal-medal seal-' + kind + (lit ? ' is-lit' : '') + '" title="' + info.name + '">' +
      '<span class="seal-glyph">' + info.glyph + '</span></span>';
  }

  /* ——————————————————————— Мирозвери ——————————————————————— */

  function linear(id, stops, x1, y1, x2, y2) {
    return '<linearGradient id="' + id + '" x1="' + (x1 == null ? 0 : x1) + '" y1="' + (y1 == null ? 0 : y1) +
      '" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '">' +
      stops.map((s) => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>').join('') +
      '</linearGradient>';
  }
  function radial(id, stops, cx, cy, r) {
    return '<radialGradient id="' + id + '" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .35 : cy) + '" r="' + (r == null ? .7 : r) + '">' +
      stops.map((s) => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>').join('') +
      '</radialGradient>';
  }

  function glossyEyes(pairs, r) {
    const rr = r || 8;
    return pairs.map(([x, y]) =>
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rr + '" ry="' + (rr + 1.5) + '" fill="#1d2929"/>' +
      '<circle cx="' + (x - rr * .28) + '" cy="' + (y - rr * .32) + '" r="' + (rr * .33) + '" fill="#fff"/>' +
      '<circle cx="' + (x + rr * .32) + '" cy="' + (y + rr * .38) + '" r="' + (rr * .16) + '" fill="#fff" opacity=".7"/>'
    ).join('');
  }

  function eyesSvg(cx1, cx2, y, r) {
    return glossyEyes([[cx1, y], [cx2, y]], r || 8);
  }

  const SHADOW = '<ellipse cx="100" cy="181" rx="58" ry="9" fill="#0f2924" opacity=".2"/>';
  const BUBBLES = '<g fill="none" stroke="#e9ffff" stroke-width="2.5" opacity=".7">' +
    '<circle cx="32" cy="56" r="8"/><circle cx="47" cy="34" r="4.5"/><circle cx="169" cy="121" r="5"/><circle cx="166" cy="50" r="3"/></g>';

  const ART = {};

  ART.iskra = function (p) {
    const defs = linear(p + 'b', [[0, '#ffe58f'], [.52, '#ffb253'], [1, '#ed6d3e']]) +
      linear(p + 't', [[0, '#ffd25c'], [.55, '#ff9141'], [1, '#e85035']]);
    return SHADOW + defs +
      '<path d="M126 139 C152 146 165 128 162 105 C184 115 193 87 177 63 C175 86 158 95 158 115 C143 112 134 122 128 130Z" fill="url(#' + p + 't)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M143 133 C159 131 173 114 167 98 C176 93 180 82 177 72 C174 86 162 91 160 103 C154 111 149 117 143 126Z" fill="#ffe88c" opacity=".92"/>' +
      '<ellipse cx="100" cy="136" rx="43" ry="35" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="146" rx="25" ry="21" fill="#fff2d2"/>' +
      '<ellipse cx="72" cy="166" rx="17" ry="10" fill="#ffbd5f" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="128" cy="166" rx="17" ry="10" fill="#ffbd5f" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M63 77 L56 27 Q56 21 62 25 L94 55Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M137 77 L144 27 Q144 21 138 25 L106 55Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M64 62 L61 38 L81 56Z" fill="#8b4436" opacity=".7"/><path d="M136 62 L139 38 L119 56Z" fill="#8b4436" opacity=".7"/>' +
      '<circle cx="100" cy="94" r="42" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M58 95 L43 101 L57 106 L59 114 L69 108Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M142 95 L157 101 L143 106 L141 114 L131 108Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="111" rx="26" ry="17" fill="#fff2d2"/>' +
      '<path d="M99 57 C92 42 104 34 107 47 C113 35 124 42 118 56 C112 64 102 64 99 57Z" fill="#ffe17a" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      eyesSvg(82, 118, 94, 8.5) +
      '<ellipse cx="100" cy="103" rx="5.5" ry="4" fill="#4a2b28"/>' +
      '<path d="M100 107 q0 7 -9 8 M100 107 q0 7 9 8" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="70" cy="110" rx="7" ry="4" fill="#f77f73" opacity=".55"/><ellipse cx="130" cy="110" rx="7" ry="4" fill="#f77f73" opacity=".55"/>';
  };

  ART.plamegriv = function (p) {
    const defs = linear(p + 'b', [[0, '#ffe796'], [.5, '#ffb34d'], [1, '#ea5e35']]) +
      linear(p + 't', [[0, '#ffe072'], [.55, '#ff9940'], [1, '#e44730']]);
    let petals = '';
    for (let i = 0; i < 12; i++) {
      petals += '<path d="M100 10 C113 34 114 53 100 67 C86 53 87 34 100 10Z" fill="' +
        (i % 2 ? '#ffd25a' : '#ff8b3d') + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" transform="rotate(' +
        (i * 30) + ' 100 92)"/>';
    }
    return SHADOW + defs +
      '<path d="M128 142 C153 155 186 137 178 107 C196 111 199 77 179 60 C178 86 159 94 157 115 C144 115 134 126 127 135Z" fill="url(#' + p + 't)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M146 137 C162 136 175 121 168 104 C178 98 181 88 178 78 C175 92 164 96 162 108 C157 117 151 125 146 130Z" fill="#ffea8c" opacity=".92"/>' +
      petals +
      '<ellipse cx="100" cy="136" rx="47" ry="38" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="145" rx="29" ry="24" fill="#fff1cf"/>' +
      '<path d="M82 120 Q100 147 118 120 Q114 139 100 145 Q86 139 82 120Z" fill="#fff1cf"/>' +
      '<ellipse cx="71" cy="168" rx="18" ry="11" fill="#ffc05a" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="129" cy="168" rx="18" ry="11" fill="#ffc05a" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M66 76 L57 22 Q56 16 63 21 L94 55Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M134 76 L143 22 Q144 16 137 21 L106 55Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M66 62 L62 37 L82 55Z" fill="#8d4234" opacity=".75"/><path d="M134 62 L138 37 L118 55Z" fill="#8d4234" opacity=".75"/>' +
      '<circle cx="100" cy="95" r="38" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M62 96 L45 99 L57 108 L60 118 L71 110Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M138 96 L155 99 L143 108 L140 118 L129 110Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M100 64 L110 76 L100 90 L90 76Z" fill="#ffe37d" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="111" rx="25" ry="16" fill="#fff1cf"/>' +
      eyesSvg(82, 118, 95, 8) +
      '<path d="M74 85 Q82 79 90 86 M126 85 Q118 79 110 86" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M94 100 Q100 97 106 100 Q102 105 100 105 Q98 105 94 100Z" fill="#5b302a"/>' +
      '<path d="M100 105 q0 6 -8 7 M100 105 q0 6 8 7" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="70" cy="111" rx="6" ry="4" fill="#f77b6c" opacity=".55"/><ellipse cx="130" cy="111" rx="6" ry="4" fill="#f77b6c" opacity=".55"/>';
  };

  ART.listik = function (p) {
    const defs = linear(p + 'b', [[0, '#d4f49b'], [.55, '#93da80'], [1, '#56b66f']]) +
      linear(p + 'l', [[0, '#9adf7a'], [1, '#3f9d63']]);
    return SHADOW + defs +
      '<path d="M132 142 C157 151 174 128 165 101 C180 109 186 86 177 65 C170 88 155 95 157 114 C144 112 136 124 129 134Z" fill="url(#' + p + 'l)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M178 66 Q191 54 195 42 Q180 45 171 61Z" fill="#8bda78" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="136" rx="42" ry="35" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="147" rx="25" ry="21" fill="#fbf3cf"/>' +
      '<ellipse cx="72" cy="166" rx="17" ry="10" fill="#8fd486" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="128" cy="166" rx="17" ry="10" fill="#8fd486" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M65 82 C44 73 36 49 42 25 C65 34 81 54 84 77Z" fill="#74c77d" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M64 71 C52 61 49 48 49 39 C62 46 71 57 74 69Z" fill="#d7f1a1"/>' +
      '<path d="M135 82 C156 73 164 49 158 25 C135 34 119 54 116 77Z" fill="#74c77d" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M136 71 C148 61 151 48 151 39 C138 46 129 57 126 69Z" fill="#d7f1a1"/>' +
      '<circle cx="100" cy="95" r="42" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M100 56 Q100 44 100 35" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M100 51 Q86 35 71 40 Q79 55 100 51Z" fill="#72c976" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M100 44 Q108 27 126 25 Q123 43 100 44Z" fill="#8bda7c" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      eyesSvg(82, 118, 95, 8.5) +
      '<path d="M78 106 Q82 110 87 107 M122 106 Q118 110 113 107" fill="none" stroke="#75bd70" stroke-width="3" stroke-linecap="round" opacity=".75"/>' +
      '<ellipse cx="100" cy="111" rx="25" ry="16" fill="#fbf3cf"/>' +
      '<path d="M95 102 Q100 97 105 102 Q102 107 100 107 Q98 107 95 102Z" fill="#db8583"/>' +
      '<path d="M100 107 q0 6 -8 7 M100 107 q0 6 8 7" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="69" cy="111" rx="7" ry="4" fill="#f29b9a" opacity=".65"/><ellipse cx="131" cy="111" rx="7" ry="4" fill="#f29b9a" opacity=".65"/>' +
      '<g transform="translate(53 105)"><circle r="4" fill="#fff2bf"/><circle cx="5" cy="2" r="4" fill="#ffc5d3"/><circle cx="-1" cy="6" r="4" fill="#fff2bf"/><circle cx="3" cy="3" r="2" fill="#f4b04d"/></g>';
  };

  ART.drevolap = function (p) {
    const defs = linear(p + 'b', [[0, '#5aaf7e'], [.55, '#348364'], [1, '#1e5a4b']]) +
      linear(p + 'l', [[0, '#96d77c'], [1, '#3e9566']]);
    const antler = '<g fill="none" stroke="#6c4e35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M70 64 C63 50 52 44 48 25 M61 44 L38 43 M55 35 L48 20 M50 29 L61 17 M47 42 L34 31"/></g>' +
      '<g fill="#8bd57d" stroke="' + INK + '" stroke-width="3"><ellipse cx="36" cy="42" rx="8" ry="4.5" transform="rotate(-25 36 42)"/>' +
      '<ellipse cx="48" cy="18" rx="7" ry="4" transform="rotate(-55 48 18)"/>' +
      '<ellipse cx="63" cy="15" rx="8" ry="4.5" transform="rotate(35 63 15)"/>' +
      '<ellipse cx="33" cy="30" rx="7" ry="4" transform="rotate(-35 33 30)"/></g>';
    const collar = '<g fill="url(#' + p + 'l)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round">' +
      '<path d="M68 112 Q42 107 34 86 Q59 88 76 104Z"/><path d="M78 110 Q60 91 61 71 Q80 84 87 106Z"/>' +
      '<path d="M132 112 Q158 107 166 86 Q141 88 124 104Z"/><path d="M122 110 Q140 91 139 71 Q120 84 113 106Z"/>' +
      '<path d="M100 112 Q87 125 84 146 Q100 137 116 146 Q113 125 100 112Z"/></g>';
    return SHADOW + defs +
      '<g transform="translate(200 0) scale(-1 1)">' + antler + '</g>' + antler +
      '<path d="M133 146 C162 154 183 132 175 105" fill="none" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="M133 146 C162 154 183 132 175 105" fill="none" stroke="#4c9c6f" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M174 107 Q157 96 158 78 Q177 80 185 99Z" fill="#83d17e" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M173 105 Q190 90 195 73 Q176 78 167 97Z" fill="#63ba76" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="137" rx="46" ry="37" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      collar +
      '<ellipse cx="71" cy="167" rx="19" ry="11" fill="#3f916c" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="129" cy="167" rx="19" ry="11" fill="#3f916c" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M66 80 L57 42 Q56 35 63 40 L92 62Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M134 80 L143 42 Q144 35 137 40 L108 62Z" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="96" r="39" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="113" rx="25" ry="16" fill="#f5e7bb"/>' +
      '<ellipse cx="82" cy="96" rx="8.5" ry="9.5" fill="#ffd760" stroke="' + INK + '" stroke-width="3.5"/><ellipse cx="82" cy="96" rx="3.8" ry="6" fill="' + INK + '"/><circle cx="80" cy="92" r="2" fill="#fff"/>' +
      '<ellipse cx="118" cy="96" rx="8.5" ry="9.5" fill="#ffd760" stroke="' + INK + '" stroke-width="3.5"/><ellipse cx="118" cy="96" rx="3.8" ry="6" fill="' + INK + '"/><circle cx="116" cy="92" r="2" fill="#fff"/>' +
      '<path d="M73 86 Q82 80 91 86 M127 86 Q118 80 109 86" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M100 103 L107 107 L100 113 L93 107Z" fill="#4e372c"/>' +
      '<path d="M100 112 q0 6 -8 7 M100 112 q0 6 8 7" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="75" rx="8" ry="10" fill="#ffe384" stroke="' + INK + '" stroke-width="3.5"/>';
  };

  function axolotlGills(p) {
    const stalks = ['M71 84 C55 75 45 71 38 62', 'M66 97 C49 97 39 96 28 90', 'M71 110 C55 117 45 122 37 133'];
    let ink = '', coral = '';
    stalks.forEach((d) => {
      ink += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/>';
      coral += '<path d="' + d + '" fill="none" stroke="#ff8c7d" stroke-width="7.5" stroke-linecap="round"/>';
    });
    return { ink, coral };
  }

  ART.kaplyonysh = function (p) {
    const defs = linear(p + 'b', [[0, '#9be5f5'], [.5, '#56b9e9'], [1, '#347dca']]) +
      linear(p + 'f', [[0, '#b8f0fa'], [1, '#4ca7db']]);
    const g = axolotlGills(p);
    const gills = '<g>' + g.ink + g.coral + '</g><g transform="translate(200 0) scale(-1 1)">' + g.ink + g.coral + '</g>';
    return SHADOW + defs + BUBBLES + gills +
      '<path d="M128 140 C155 152 180 143 184 124 C171 125 164 116 164 107 C152 119 139 117 129 129Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="138" rx="41" ry="35" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="148" rx="25" ry="21" fill="#f9f2d5"/>' +
      '<ellipse cx="72" cy="167" rx="16" ry="9" fill="#65bae3" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="128" cy="167" rx="16" ry="9" fill="#65bae3" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<circle cx="100" cy="96" r="42" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M100 55 C92 40 96 27 104 18 C112 29 111 45 106 55Z" fill="#8bdff5" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M86 57 C78 46 80 38 86 31 C94 41 93 50 92 59Z" fill="#8bdff5" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="113" rx="25" ry="16" fill="#f9f2d5"/>' +
      eyesSvg(82, 118, 96, 9) +
      '<ellipse cx="100" cy="104" rx="4" ry="3" fill="#37516c"/>' +
      '<path d="M91 108 q9 9 18 0" fill="none" stroke="' + INK + '" stroke-width="3.8" stroke-linecap="round"/>' +
      '<ellipse cx="69" cy="113" rx="8" ry="4.5" fill="#ff9d8d" opacity=".7"/><ellipse cx="131" cy="113" rx="8" ry="4.5" fill="#ff9d8d" opacity=".7"/>';
  };

  ART.volnoryl = function (p) {
    const defs = linear(p + 'b', [[0, '#9ce8fa'], [.5, '#459fdf'], [1, '#2653a7']]) +
      linear(p + 'f', [[0, '#93e7fa'], [1, '#2d7ec5']]);
    return SHADOW + defs + BUBBLES +
      '<path d="M64 119 Q42 94 55 70 Q75 86 80 113Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M130 140 C154 150 174 139 174 121 C164 122 162 114 162 105 C180 118 195 97 190 73 C182 88 170 93 165 104 C155 115 140 118 130 131Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="139" rx="47" ry="37" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M100 154 C84 154 76 142 78 127 C88 119 112 119 122 127 C124 142 116 154 100 154Z" fill="#f8f0d1"/>' +
      '<path d="M86 137 q14 8 28 0 M90 145 q10 5 20 0" fill="none" stroke="#6fb6d8" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M62 102 L36 88 L45 108 L35 121 L67 116Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M138 102 L164 88 L155 108 L165 121 L133 116Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M63 127 Q39 129 31 149 Q52 157 72 141Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M137 127 Q161 129 169 149 Q148 157 128 141Z" fill="url(#' + p + 'f)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="92" r="39" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M86 61 Q78 38 93 23 Q99 42 99 56Z" fill="#8ee5fa" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M99 58 Q99 32 116 19 Q117 42 111 60Z" fill="#66ceee" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M100 61 L105 47 L111 62Z" fill="#ffe176" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="111" rx="24" ry="15" fill="#f8f0d1"/>' +
      eyesSvg(82, 118, 95, 8) +
      '<path d="M72 85 Q82 78 92 85 M128 85 Q118 78 108 85" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M91 105 Q100 102 109 105" fill="none" stroke="' + INK + '" stroke-width="3.8" stroke-linecap="round"/>' +
      '<path d="M94 111 Q100 115 106 111" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<ellipse cx="68" cy="111" rx="6" ry="3.5" fill="#a5dcf3" opacity=".8"/><ellipse cx="132" cy="111" rx="6" ry="3.5" fill="#a5dcf3" opacity=".8"/>';
  };

  ART.gribosha = function (p) {
    const defs = linear(p + 'c', [[0, '#ffb07d'], [.45, '#f36f57'], [1, '#c9443e']]) +
      linear(p + 's', [[0, '#fff1cd'], [1, '#ecd7a3']]);
    return SHADOW + defs +
      '<ellipse cx="78" cy="168" rx="17" ry="9" fill="#a16c42" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="122" cy="168" rx="17" ry="9" fill="#a16c42" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M75 132 C58 132 51 141 47 148" fill="none" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M75 132 C58 132 51 141 47 148" fill="none" stroke="#f3dfb1" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M125 132 C142 132 149 141 153 148" fill="none" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M125 132 C142 132 149 141 153 148" fill="none" stroke="#f3dfb1" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M73 108 Q70 138 76 162 Q100 173 124 162 Q130 138 127 108Z" fill="url(#' + p + 's)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M100 33 C100 19 108 13 118 10 C117 24 111 31 100 33Z" fill="#72c87c" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M99 34 Q95 24 86 21 Q87 31 99 34Z" fill="#8bd88b" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M24 101 Q25 41 100 30 Q175 41 176 101 Q169 114 150 112 L50 112 Q31 114 24 101Z" fill="url(#' + p + 'c)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M43 109 Q100 121 157 109 L152 122 Q100 133 48 122Z" fill="#f2d9a5" stroke="' + INK + '" stroke-width="4"/>' +
      '<ellipse cx="61" cy="69" rx="14" ry="10" fill="#ffeec9" transform="rotate(-15 61 69)"/>' +
      '<ellipse cx="104" cy="55" rx="17" ry="12" fill="#ffeec9" transform="rotate(-6 104 55)"/>' +
      '<ellipse cx="143" cy="79" rx="11" ry="8" fill="#ffeec9" transform="rotate(18 143 79)"/>' +
      '<ellipse cx="86" cy="92" rx="8" ry="5" fill="#ffeec9" transform="rotate(10 86 92)"/>' +
      '<ellipse cx="127" cy="96" rx="6" ry="4" fill="#ffeec9"/>' +
      glossyEyes([[86, 126], [114, 126]], 6) +
      '<path d="M96 137 Q100 142 104 137" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="76" cy="138" rx="7" ry="4" fill="#f38d7e" opacity=".65"/><ellipse cx="124" cy="138" rx="7" ry="4" fill="#f38d7e" opacity=".65"/>' +
      '<circle cx="152" cy="47" r="3" fill="#ffe7a9" opacity=".8"/><circle cx="42" cy="88" r="2.5" fill="#ffe7a9" opacity=".7"/>';
  };

  ART.zarenyosh = function (p) {
    const defs = linear(p + 'w', [[0, '#fff6cf'], [.55, '#ffe18a'], [1, '#f2bb50']]) +
      linear(p + 'n', [[0, '#5567a2'], [1, '#2b3a6c']]) +
      linear(p + 'h', [[0, '#ffe574'], [1, '#f1b93d']]);
    const horn = '<path d="M74 67 L60 44 L72 47 L61 21 L88 42 L80 52Z" fill="#ffe16a" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>';
    return SHADOW + defs +
      '<g>' + horn + '<g transform="translate(200 0) scale(-1 1)">' + horn + '</g></g>' +
      '<path d="M147 138 L165 127 L159 147 L183 133 L168 166 L159 153 L147 160Z" fill="#ffe16a" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="75" cy="166" rx="13" ry="10" fill="#334273" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="125" cy="166" rx="13" ry="10" fill="#334273" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M57 124 C40 112 50 89 69 92 C73 78 95 73 109 82 C124 72 148 81 149 96 C168 97 173 119 159 130 C175 145 163 166 144 162 C137 178 111 177 103 166 C89 178 66 171 64 158 C47 157 40 139 52 132Z" fill="url(#' + p + 'w)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M61 126 Q70 136 79 127 M108 147 Q121 156 134 145 M140 116 Q150 121 151 131" fill="none" stroke="#e2b453" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>' +
      '<ellipse cx="64" cy="92" rx="13" ry="17" fill="url(#' + p + 'n)" stroke="' + INK + '" stroke-width="4.5" transform="rotate(-35 64 92)"/>' +
      '<ellipse cx="136" cy="92" rx="13" ry="17" fill="url(#' + p + 'n)" stroke="' + INK + '" stroke-width="4.5" transform="rotate(35 136 92)"/>' +
      '<ellipse cx="64" cy="94" rx="6" ry="9" fill="#ffd66b" transform="rotate(-35 64 94)"/><ellipse cx="136" cy="94" rx="6" ry="9" fill="#ffd66b" transform="rotate(35 136 94)"/>' +
      '<circle cx="100" cy="96" r="37" fill="url(#' + p + 'n)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M80 64 C83 55 94 53 100 59 C106 53 117 55 120 64 C112 70 88 70 80 64Z" fill="url(#' + p + 'w)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="82" cy="98" rx="9" ry="10" fill="url(#' + p + 'w)" stroke="' + INK + '" stroke-width="3.5"/><ellipse cx="84" cy="100" rx="4.2" ry="6" fill="' + INK + '"/><circle cx="82" cy="96" r="2" fill="#fff"/>' +
      '<ellipse cx="118" cy="98" rx="9" ry="10" fill="url(#' + p + 'w)" stroke="' + INK + '" stroke-width="3.5"/><ellipse cx="116" cy="100" rx="4.2" ry="6" fill="' + INK + '"/><circle cx="114" cy="96" r="2" fill="#fff"/>' +
      '<ellipse cx="100" cy="111" rx="17" ry="11" fill="#5667a1"/>' +
      '<ellipse cx="100" cy="107" rx="5" ry="3.2" fill="#ffe9a2"/>' +
      '<path d="M100 110 q0 6 -7 6 M100 110 q0 6 7 6" fill="none" stroke="#ffeec4" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M69 74 Q75 79 82 76 M131 74 Q125 79 118 76" fill="none" stroke="#ffd66b" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
  };

  ART.glybun = function (p) {
    const defs = linear(p + 's', [[0, '#c1b59d'], [.55, '#998c78'], [1, '#72675a']]) +
      linear(p + 'm', [[0, '#a9df82'], [1, '#4c9e66']]) +
      linear(p + 'c', [[0, '#b8f1ef'], [1, '#4ab3c8']]) +
      linear(p + 'a', [[0, '#ffe596'], [1, '#eea53d']]);
    return SHADOW + defs +
      '<path d="M44 121 L32 86 L48 98 L58 70 L69 111Z" fill="url(#' + p + 'c)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M151 114 L166 82 L171 99 L188 86 L176 123Z" fill="url(#' + p + 'a)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="76" cy="169" rx="18" ry="11" fill="#817565" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="124" cy="169" rx="18" ry="11" fill="#817565" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M62 116 Q34 120 28 143 Q30 160 51 158 Q64 151 67 137Z" fill="url(#' + p + 's)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M138 116 Q166 120 172 143 Q170 160 149 158 Q136 151 133 137Z" fill="url(#' + p + 's)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M51 144 Q60 149 63 143 M149 144 Q140 149 137 143" fill="none" stroke="#6f6355" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M65 112 Q100 99 135 112 L143 144 Q134 168 100 174 Q66 168 57 144Z" fill="url(#' + p + 's)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M79 125 L86 138 L79 146 M122 125 L115 137 L124 148 M98 151 L106 147" fill="none" stroke="#73685a" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M100 128 L108 139 L100 150 L92 139Z" fill="#ffe58b" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" opacity=".9"/>' +
      '<path d="M68 82 Q69 55 100 50 Q131 55 132 82 L129 105 Q100 120 71 105Z" fill="#b4a891" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M69 66 Q75 44 101 45 Q117 45 129 63 Q114 57 99 64 Q85 58 69 66Z" fill="url(#' + p + 'm)" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M78 56 Q76 66 81 69 M108 50 Q112 59 109 63" fill="none" stroke="#3f8f61" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="87" cy="86" rx="7" ry="5.5" fill="#ffdc6d" stroke="' + INK + '" stroke-width="3.5"/><circle cx="89" cy="86" r="2.2" fill="' + INK + '"/>' +
      '<ellipse cx="113" cy="86" rx="7" ry="5.5" fill="#ffdc6d" stroke="' + INK + '" stroke-width="3.5"/><circle cx="111" cy="86" r="2.2" fill="' + INK + '"/>' +
      '<path d="M91 99 Q100 105 109 99" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M74 100 L78 98 M126 100 L122 98" fill="none" stroke="#776b5c" stroke-width="3" stroke-linecap="round"/>';
  };

  ART.zhemchuzhka = function (p) {
    const defs = linear(p + 'b', [[0, '#ffe0e9'], [.55, '#ffaec8'], [1, '#e987ae']]) +
      linear(p + 's', [[0, '#f6e9ff'], [.55, '#dcb6f2'], [1, '#ad83d6']]) +
      radial(p + 'p', [[0, '#ffffff'], [.45, '#fff4e8'], [1, '#e6b4c8']]);
    return SHADOW + defs + BUBBLES +
      '<path d="M129 143 C151 153 174 147 185 128 C171 129 168 121 169 112 C157 124 141 126 130 134Z" fill="#f193b9" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="139" rx="45" ry="38" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="100" cy="149" rx="27" ry="24" fill="#fff3eb"/>' +
      '<path d="M65 136 Q42 144 40 158 Q58 163 76 148Z" fill="#f7a2c0" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M135 136 Q158 144 160 158 Q142 163 124 148Z" fill="#f7a2c0" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="97" r="39" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M60 69 Q61 25 100 16 Q139 25 140 69 Q123 80 100 75 Q77 80 60 69Z" fill="url(#' + p + 's)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M100 69 L74 37 M100 69 L100 26 M100 69 L126 37 M100 69 L63 52 M100 69 L137 52" fill="none" stroke="#a77bce" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="100" cy="46" r="14" fill="url(#' + p + 'p)" stroke="' + INK + '" stroke-width="4"/>' +
      '<circle cx="95" cy="41" r="4" fill="#fff"/>' +
      '<ellipse cx="100" cy="113" rx="24" ry="15" fill="#fff3eb"/>' +
      eyesSvg(82, 118, 98, 8.5) +
      '<path d="M95 104 Q100 100 105 104 Q102 109 100 109 Q98 109 95 104Z" fill="#9a587d"/>' +
      '<path d="M100 109 q0 6 -8 7 M100 109 q0 6 8 7" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="68" cy="113" rx="8" ry="4.5" fill="#f77ea5" opacity=".5"/><ellipse cx="132" cy="113" rx="8" ry="4.5" fill="#f77ea5" opacity=".5"/>' +
      '<path d="M47 106 q5-6 10 0 q-5 6-10 0 M143 106 q5-6 10 0 q-5 6-10 0" fill="#fff4cf" stroke="' + INK + '" stroke-width="2.5"/>';
  };

  ART.svetik = function (p) {
    const defs = linear(p + 'w', [[0, '#9bead6'], [.5, '#4fc1ba'], [1, '#2c8a9a']]) +
      linear(p + 'b', [[0, '#fff6db'], [.6, '#f5dcb0'], [1, '#dbad8a']]) +
      radial(p + 'g', [[0, '#fff3a6', .85], [.55, '#ffe77c', .35], [1, '#ffe77c', 0]]);
    const wings = '<g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round">' +
      '<path d="M96 104 C72 62 37 54 25 74 C14 93 38 122 95 119Z" fill="url(#' + p + 'w)"/>' +
      '<path d="M104 104 C128 62 163 54 175 74 C186 93 162 122 105 119Z" fill="url(#' + p + 'w)"/>' +
      '<path d="M95 122 C67 122 47 138 53 154 C63 171 88 153 100 131Z" fill="url(#' + p + 'w)"/>' +
      '<path d="M105 122 C133 122 153 138 147 154 C137 171 112 153 100 131Z" fill="url(#' + p + 'w)"/></g>' +
      '<g fill="#ffe88a" opacity=".95"><circle cx="51" cy="86" r="11"/><circle cx="149" cy="86" r="11"/><circle cx="71" cy="144" r="8"/><circle cx="129" cy="144" r="8"/></g>' +
      '<g fill="#fff6dc" opacity=".9"><circle cx="33" cy="78" r="3"/><circle cx="167" cy="78" r="3"/><circle cx="58" cy="61" r="2.5"/><circle cx="142" cy="61" r="2.5"/><circle cx="51" cy="151" r="2.2"/><circle cx="149" cy="151" r="2.2"/></g>';
    return SHADOW + defs +
      '<circle cx="56" cy="98" r="47" fill="url(#' + p + 'g)"/><circle cx="144" cy="98" r="47" fill="url(#' + p + 'g)"/>' +
      wings +
      '<path d="M91 76 Q78 60 78 42 M109 76 Q122 60 122 42" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="78" cy="40" r="7" fill="#ffe16e" stroke="' + INK + '" stroke-width="3.5"/><circle cx="122" cy="40" r="7" fill="#ffe16e" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="132" rx="21" ry="31" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M85 128 Q100 135 115 128 M87 141 Q100 147 113 141" fill="none" stroke="#cf9d79" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M90 158 Q85 167 82 170 M110 158 Q115 167 118 170" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="100" cy="96" r="28" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M88 71 Q92 60 100 62 Q107 58 112 71" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      eyesSvg(89, 111, 96, 6.5) +
      '<path d="M94 107 Q100 113 106 107" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="81" cy="105" rx="5.5" ry="3.5" fill="#f49d8c" opacity=".65"/><ellipse cx="119" cy="105" rx="5.5" ry="3.5" fill="#f49d8c" opacity=".65"/>' +
      '<g fill="#fff8c8"><circle cx="27" cy="128" r="2.5"/><circle cx="174" cy="125" r="2.2"/><circle cx="163" cy="40" r="2"/><circle cx="37" cy="41" r="2"/></g>';
  };

  ART.dukh = function (p) {
    const defs = radial(p + 'sun', [[0, '#fff7c4'], [.45, '#ffd766'], [.82, '#f49a43'], [1, '#e36d3f']], .5, .45, .62) +
      linear(p + 'b', [[0, '#6577c0'], [.55, '#3a3e83'], [1, '#262453']]) +
      linear(p + 'w', [[0, '#a7f2df'], [.45, '#54bdba'], [1, '#f4c65e']]) +
      linear(p + 'f', [[0, '#ffe68e'], [.45, '#5cc0be'], [.75, '#4b5ca4'], [1, '#34316d']]) +
      radial(p + 'g', [[0, '#fff8c8'], [.6, '#ffd55d'], [1, '#ef9a3d']]);
    let rays = '';
    for (let i = 0; i < 16; i++) {
      rays += '<path d="M100 8 L106 38 L100 51 L94 38Z" fill="' + (i % 2 ? '#ffd45d' : '#fff0a1') +
        '" opacity=".8" transform="rotate(' + (i * 22.5) + ' 100 92)"/>';
    }
    const tail = '<g stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round">' +
      '<path d="M100 132 C74 151 54 170 47 190 C64 194 83 174 100 143Z" fill="url(#' + p + 'f)"/>' +
      '<path d="M100 132 C130 151 150 170 157 190 C140 194 121 174 100 143Z" fill="url(#' + p + 'f)"/>' +
      '<path d="M100 136 C86 158 80 176 83 197 C95 190 101 173 100 154Z" fill="url(#' + p + 'f)"/>' +
      '<path d="M100 136 C114 158 120 176 117 197 C105 190 99 173 100 154Z" fill="url(#' + p + 'f)"/></g>' +
      '<g fill="#ffe27a" stroke="' + INK + '" stroke-width="2.5"><circle cx="58" cy="181" r="6"/><circle cx="142" cy="181" r="6"/><circle cx="88" cy="185" r="4.5"/><circle cx="112" cy="185" r="4.5"/></g>';
    const wingL = '<path d="M84 105 C64 83 36 69 15 81 C15 104 42 125 87 122 C76 133 58 139 44 142 C65 149 91 139 103 126Z" fill="url(#' + p + 'w)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M31 90 Q52 101 77 113 M43 112 Q60 111 77 120 M66 132 Q83 127 92 123" fill="none" stroke="#d8fff2" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
    return SHADOW + defs +
      '<g opacity=".6">' + rays + '</g>' +
      '<circle cx="100" cy="92" r="65" fill="url(#' + p + 'sun)" opacity=".92"/>' +
      '<circle cx="100" cy="92" r="73" fill="none" stroke="#ffe99b" stroke-width="2.5" opacity=".7"/>' +
      '<circle cx="100" cy="92" r="79" fill="none" stroke="#ffe99b" stroke-width="1.5" opacity=".35" stroke-dasharray="3 7"/>' +
      tail +
      '<g>' + wingL + '</g><g transform="translate(200 0) scale(-1 1)">' + wingL + '</g>' +
      '<ellipse cx="100" cy="131" rx="25" ry="34" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M86 113 Q100 101 114 113 Q121 132 100 147 Q79 132 86 113Z" fill="url(#' + p + 'g)" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M100 121 L108 132 L100 142 L92 132Z" fill="#fff4bb" opacity=".9"/>' +
      '<circle cx="100" cy="93" r="27" fill="url(#' + p + 'b)" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M100 68 C92 45 100 27 106 12 C110 32 117 35 114 48 C126 38 132 31 137 18 C142 46 125 62 112 69Z" fill="url(#' + p + 'g)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="88" cy="93" rx="7" ry="8.5" fill="#fff5d4" stroke="' + INK + '" stroke-width="3.2"/><ellipse cx="89" cy="94" rx="3.6" ry="5.4" fill="#2e3261"/><circle cx="88" cy="91" r="1.8" fill="#fff"/>' +
      '<ellipse cx="112" cy="93" rx="7" ry="8.5" fill="#fff5d4" stroke="' + INK + '" stroke-width="3.2"/><ellipse cx="111" cy="94" rx="3.6" ry="5.4" fill="#2e3261"/><circle cx="110" cy="91" r="1.8" fill="#fff"/>' +
      '<path d="M96 103 L100 115 L104 103Z" fill="#ffe17a" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="78" cy="105" rx="5" ry="3" fill="#f2928c" opacity=".65"/><ellipse cx="122" cy="105" rx="5" ry="3" fill="#f2928c" opacity=".65"/>' +
      '<g fill="#fff2a8"><circle cx="27" cy="40" r="2.5"/><circle cx="173" cy="46" r="2.5"/><circle cx="35" cy="139" r="2"/><circle cx="166" cy="145" r="2"/><path d="M151 22 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2Z"/><path d="M41 25 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5-4 -4-1.5 4-1.5Z"/></g>';
  };

  function monsterArt(id, extraClass) {
    const fn = ART[id] || ART.iskra;
    const p = nextId('mz');
    const inner = fn(p + '_');
    return '<svg class="monster-art ' + (extraClass || '') + '" viewBox="0 0 200 200" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  /* ——————————————————————— Фоны сражений ——————————————————————— */

  function pines(xs, baseY, color, scale, opacity) {
    let s = '<g fill="' + color + '" opacity="' + (opacity == null ? 1 : opacity) + '">';
    xs.forEach((x, i) => {
      const sc = scale * (1 + ((i * 37) % 5) * .06);
      const y = baseY + ((i * 13) % 9);
      s += '<path d="M' + x + ' ' + (y - 90 * sc) + ' L' + (x + 28 * sc) + ' ' + y + ' L' + (x - 28 * sc) + ' ' + y + 'Z"/>' +
        '<rect x="' + (x - 4 * sc) + '" y="' + y + '" width="' + (8 * sc) + '" height="' + (25 * sc) + '"/>';
    });
    return s + '</g>';
  }

  function battleBg(zone) {
    const z = zone === 'village' || zone === 'lake' || zone === 'ruins' || zone === 'final' || zone === 'forest' ? zone : 'forest';
    let inner = '';
    if (z === 'forest') {
      const xs = [30, 82, 138, 690, 742, 802, 862, 924, 982];
      inner = '<defs>' +
        linear('bgs', [[0, '#bfe9df'], [.5, '#e9f4d7'], [1, '#f6e6b5']]) +
        radial('bgg', [[0, '#fff8ce', .95], [.5, '#ffe9a2', .42], [1, '#ffe9a2', 0]]) +
        linear('bgl', [[0, '#8fc9a3'], [1, '#4b9676']]) +
        linear('bgground', [[0, '#6bb681'], [.55, '#45956e'], [1, '#286955']]) + '</defs>' +
        '<rect width="1000" height="560" fill="url(#bgs)"/>' +
        '<circle cx="755" cy="104" r="185" fill="url(#bgg)"/>' +
        '<circle cx="755" cy="104" r="55" fill="#fff4bd" opacity=".82"/>' +
        '<path d="M0 285 Q140 195 300 268 T600 248 T1000 260 V560 H0Z" fill="#a7d1ac" opacity=".72"/>' +
        '<path d="M0 316 Q170 244 400 302 T760 288 T1000 300 V560 H0Z" fill="url(#bgl)"/>' +
        '<g opacity=".88">' + pines(xs, 312, '#3e8370', .85) + pines([60, 118, 180, 232, 880, 940], 340, '#357565', .62) + '</g>' +
        '<path d="M0 365 Q200 324 430 357 T1000 350 V560 H0Z" fill="url(#bgground)"/>' +
        '<path d="M0 430 Q140 393 310 424 T700 411 T1000 430 V560 H0Z" fill="#3b8063" opacity=".55"/>' +
        '<g opacity=".22" fill="#fff3bf"><path d="M640 0 H820 L500 380 H360Z"/><path d="M840 0 H930 L660 350 H585Z"/></g>' +
        '<g fill="#2e6f5b" opacity=".8"><ellipse cx="40" cy="500" rx="105" ry="60"/><ellipse cx="966" cy="492" rx="112" ry="65"/></g>' +
        '<g fill="#3e8f70" opacity=".8"><ellipse cx="24" cy="475" rx="72" ry="43"/><ellipse cx="978" cy="462" rx="76" ry="46"/></g>' +
        '<g fill="#fff2c4" opacity=".65"><circle cx="112" cy="338" r="4"/><circle cx="160" cy="372" r="3"/><circle cx="840" cy="394" r="4"/><circle cx="884" cy="326" r="3"/><circle cx="420" cy="320" r="3"/></g>';
    } else if (z === 'village') {
      inner = '<defs>' +
        linear('bgs', [[0, '#9dd9e5'], [.55, '#d8efe3'], [1, '#fbe6b4']]) +
        radial('bgg', [[0, '#fff8d4', .95], [.5, '#ffe899', .4], [1, '#ffe899', 0]]) +
        linear('bgl', [[0, '#a9d5a2'], [1, '#5fa681']]) +
        linear('bgground', [[0, '#8fc38d'], [.55, '#62a878'], [1, '#3d8066']]) + '</defs>' +
        '<rect width="1000" height="560" fill="url(#bgs)"/>' +
        '<circle cx="260" cy="112" r="180" fill="url(#bgg)"/><circle cx="260" cy="112" r="54" fill="#fff6c9" opacity=".9"/>' +
        '<g fill="#fff" opacity=".6"><ellipse cx="540" cy="104" rx="78" ry="21"/><ellipse cx="592" cy="93" rx="56" ry="19"/><ellipse cx="810" cy="162" rx="62" ry="16"/></g>' +
        '<path d="M0 300 Q150 224 320 286 T650 273 T1000 286 V560 H0Z" fill="#a9d0a2" opacity=".82"/>' +
        '<path d="M0 342 Q180 272 430 326 T1000 318 V560 H0Z" fill="url(#bgl)"/>' +
        '<g stroke="#324640" stroke-width="5" stroke-linejoin="round">' +
        '<rect x="84" y="240" width="108" height="92" rx="5" fill="#f4e1b5"/><path d="M64 248 L138 183 L212 248Z" fill="#dd795c"/>' +
        '<rect x="168" y="194" width="20" height="45" fill="#bd6850"/><rect x="127" y="280" width="24" height="52" fill="#7a523a"/><rect x="100" y="275" width="20" height="22" fill="#ffe494"/>' +
        '<rect x="770" y="234" width="122" height="98" rx="5" fill="#f0dcb1"/><path d="M750 242 L832 172 L914 242Z" fill="#518d84"/>' +
        '<rect x="860" y="190" width="20" height="48" fill="#b9604e"/><rect x="816" y="280" width="24" height="52" fill="#7a523a"/><rect x="780" y="272" width="22" height="24" fill="#ffe494"/><rect x="862" y="272" width="22" height="24" fill="#ffe494"/>' +
        '</g>' +
        '<g stroke="#6d5139" stroke-width="5" fill="#d6b37e"><rect x="8" y="366" width="16" height="48"/><rect x="52" y="366" width="16" height="48"/><rect x="96" y="366" width="16" height="48"/><rect x="140" y="366" width="16" height="48"/><path d="M8 382 H156 M8 398 H156"/></g>' +
        '<path d="M0 356 Q200 308 440 350 T1000 338 V560 H0Z" fill="url(#bgground)"/>' +
        '<path d="M0 438 Q160 398 360 432 T760 420 T1000 438 V560 H0Z" fill="#4c9470" opacity=".5"/>' +
        '<g fill="#f9d66b"><circle cx="330" cy="352" r="4"/><circle cx="353" cy="360" r="3"/><circle cx="668" cy="344" r="4"/><circle cx="690" cy="352" r="3"/><circle cx="450" cy="405" r="3"/><circle cx="740" cy="400" r="4"/></g>' +
        '<g fill="#fff6d5"><circle cx="356" cy="398" r="3"/><circle cx="372" cy="407" r="2.5"/><circle cx="612" cy="390" r="3"/></g>';
    } else if (z === 'lake') {
      inner = '<defs>' +
        linear('bgs', [[0, '#7dc3e4'], [.5, '#c6e7e3'], [1, '#fae3b6']]) +
        radial('bgg', [[0, '#fff9d7', .95], [.5, '#ffe9a0', .4], [1, '#ffe9a0', 0]]) +
        linear('bgw', [[0, '#5cb7d2'], [.45, '#3d97c4'], [1, '#2e77af']]) +
        linear('bgground', [[0, '#7dbb9d'], [.5, '#4c9a84'], [1, '#2f7168']]) + '</defs>' +
        '<rect width="1000" height="560" fill="url(#bgs)"/>' +
        '<circle cx="790" cy="102" r="160" fill="url(#bgg)"/><circle cx="790" cy="102" r="48" fill="#fff4bf" opacity=".9"/>' +
        '<path d="M0 290 L130 190 L248 275 L410 156 L574 276 L700 210 L840 288 L1000 190 V360 H0Z" fill="#8cbfd1" opacity=".82"/>' +
        '<path d="M0 310 L110 242 L235 303 L410 210 L560 300 L722 254 L845 310 L1000 242 V360 H0Z" fill="#6ba6b0" opacity=".82"/>' +
        '<path d="M0 300 H1000 V560 H0Z" fill="url(#bgw)"/>' +
        '<g fill="none" stroke="#d6f6f3" stroke-width="3" stroke-linecap="round" opacity=".5">' +
        '<path d="M90 346 q30-10 60 0 M300 328 q40-12 80 0 M580 354 q34-12 68 0 M830 334 q28-9 56 0"/>' +
        '<path d="M170 392 q38-12 76 0 M440 385 q44-13 88 0 M720 400 q36-11 72 0"/></g>' +
        '<path d="M0 410 Q200 372 450 408 T1000 392 V560 H0Z" fill="url(#bgground)"/>' +
        '<path d="M0 470 Q160 434 370 465 T780 454 T1000 470 V560 H0Z" fill="#2c766b" opacity=".55"/>' +
        '<g stroke="#3e6f4d" stroke-width="6" stroke-linecap="round" fill="none"><path d="M45 490 Q34 428 52 390 M66 490 Q70 432 84 400 M88 490 Q100 450 94 422 M940 492 Q926 435 945 398 M918 492 Q920 446 904 414"/></g>' +
        '<g fill="#7b5a3c"><ellipse cx="52" cy="385" rx="8" ry="21" transform="rotate(15 52 385)"/><ellipse cx="945" cy="393" rx="8" ry="22" transform="rotate(-12 945 393)"/><ellipse cx="903" cy="410" rx="6" ry="17" transform="rotate(-20 903 410)"/></g>' +
        '<g fill="#8bd6b6"><ellipse cx="160" cy="514" rx="72" ry="22"/><ellipse cx="858" cy="506" rx="88" ry="26"/></g>';
    } else if (z === 'ruins') {
      inner = '<defs>' +
        linear('bgs', [[0, '#3a3d70'], [.45, '#8e6585'], [.78, '#e99a78'], [1, '#f7c684']]) +
        radial('bgg', [[0, '#fff1b5', .95], [.45, '#ffd268', .5], [1, '#ffd268', 0]]) +
        linear('bgw', [[0, '#756d86'], [1, '#3d3d5f']]) +
        linear('bgground', [[0, '#857c7e'], [.6, '#5d5965'], [1, '#363a4c']]) + '</defs>' +
        '<rect width="1000" height="560" fill="url(#bgs)"/>' +
        '<g fill="#fff3c2" opacity=".7"><circle cx="120" cy="60" r="2"/><circle cx="310" cy="88" r="2.5"/><circle cx="455" cy="44" r="1.8"/><circle cx="610" cy="70" r="2"/><circle cx="900" cy="50" r="2.5"/><circle cx="820" cy="108" r="1.6"/><circle cx="210" cy="128" r="1.5"/></g>' +
        '<circle cx="655" cy="245" r="220" fill="url(#bgg)"/>' +
        '<circle cx="655" cy="245" r="80" fill="#ffe49a" opacity=".85"/>' +
        '<path d="M0 305 L120 248 L210 290 L330 216 L460 294 L590 254 L740 302 L880 240 L1000 296 V420 H0Z" fill="#6c617b" opacity=".85"/>' +
        '<path d="M0 323 Q180 284 370 320 T760 306 T1000 324 V560 H0Z" fill="url(#bgground)"/>' +
        '<g stroke="#29293d" stroke-width="5" stroke-linejoin="round">' +
        '<path d="M52 410 L84 156 L132 150 L146 410Z" fill="#77708a"/><path d="M64 410 L88 175 L120 170 L128 410Z" fill="#9a91a1"/>' +
        '<path d="M880 412 L884 180 L938 146 L966 180 L958 412Z" fill="#6e6883"/><path d="M894 412 L898 191 L934 168 L947 193 L942 412Z" fill="#9189a0"/>' +
        '<path d="M188 408 L212 246 L240 238 L262 408Z" fill="#655f7b"/>' +
        '<path d="M710 410 L730 262 L760 254 L780 410Z" fill="#605b77"/></g>' +
        '<g fill="#4d4968" opacity=".75"><rect x="0" y="420" width="1000" height="140"/></g>' +
        '<g fill="none" stroke="#35344d" stroke-width="4" opacity=".6"><path d="M70 510 H260 V446 M310 510 H470 M520 490 H680 V450 M730 510 H900"/><path d="M140 560 V500 H230 M600 560 V520 H760"/></g>' +
        '<g fill="#ffbb6d" opacity=".6"><circle cx="180" cy="380" r="5"/><circle cx="820" cy="360" r="4"/><circle cx="300" cy="480" r="3"/><circle cx="690" cy="492" r="4"/></g>' +
        '<g fill="#3b3854" opacity=".8"><ellipse cx="34" cy="500" rx="95" ry="58"/><ellipse cx="975" cy="510" rx="90" ry="58"/></g>';
    } else {
      inner = '<defs>' +
        linear('bgs', [[0, '#131632'], [.48, '#272752'], [.8, '#5e3f71'], [1, '#bd6c67']]) +
        radial('bgg', [[0, '#fff8c1', 1], [.25, '#ffd968', .85], [.55, '#f79443', .35], [1, '#f79443', 0]]) +
        radial('bgr', [[0, '#ffd36b', .95], [.6, '#ffb659', .2], [1, '#ffb659', 0]]) +
        linear('bgground', [[0, '#373963'], [.55, '#25294f'], [1, '#171c3b']]) + '</defs>' +
        '<rect width="1000" height="560" fill="url(#bgs)"/>' +
        '<g fill="#fff1b9"><circle cx="96" cy="68" r="2.4"/><circle cx="210" cy="130" r="1.8"/><circle cx="330" cy="54" r="2"/><circle cx="446" cy="112" r="1.5"/><circle cx="598" cy="58" r="2.2"/><circle cx="704" cy="128" r="1.8"/><circle cx="872" cy="72" r="2.4"/><circle cx="920" cy="170" r="1.6"/><circle cx="158" cy="208" r="1.5"/><circle cx="766" cy="210" r="1.6"/></g>' +
        '<circle cx="500" cy="240" r="380" fill="url(#bgr)"/>' +
        '<circle cx="500" cy="240" r="205" fill="url(#bgg)"/>' +
        '<g fill="none" stroke="#ffe69a" opacity=".7"><circle cx="500" cy="240" r="228" stroke-width="3"/><circle cx="500" cy="240" r="254" stroke-width="2" stroke-dasharray="5 12"/></g>' +
        '<path d="M0 370 Q160 315 320 360 T640 346 T1000 366 V560 H0Z" fill="url(#bgground)"/>' +
        '<g fill="none" stroke="#e8b561" stroke-width="3" opacity=".45"><path d="M70 510 L190 480 L260 520 L370 480"/><path d="M620 500 L710 470 L760 500 L910 470 L970 500"/></g>' +
        '<g stroke="#0f1430" stroke-width="5" stroke-linejoin="round"><path d="M20 480 L46 250 L78 239 L94 480Z" fill="#2b315e"/><path d="M906 483 L922 242 L958 248 L986 483Z" fill="#2b315e"/></g>' +
        '<g fill="#ffd266" opacity=".85"><circle cx="56" cy="286" r="5"/><circle cx="943" cy="272" r="5"/></g>' +
        '<g fill="#323261" opacity=".9"><ellipse cx="30" cy="520" rx="100" ry="56"/><ellipse cx="975" cy="516" rx="100" ry="58"/></g>';
    }
    return '<svg class="battle-bg-svg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  }

  /* ——————————————————————— Экспорт ——————————————————————— */

  window.MZArt = {
    INK: INK,
    icon: icon,
    typeBadge: typeBadge,
    TYPE_GLYPH: TYPE_GLYPH,
    SEAL_INFO: SEAL_INFO,
    sealMedal: sealMedal,
    monsterArt: monsterArt,
    battleBg: battleBg,
    artIds: Object.keys(ART)
  };
})();
