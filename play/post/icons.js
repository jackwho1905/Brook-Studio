/* 桌面图标 48×48，泡泡头像 64×64。每个内联图形仅带本图用到的渐变。 */
(() => {
  'use strict';
  let serial = 0;
  const colors = {
    steel: 'fff e6edf5 a9b8c7 768ba0',
    rim: '8aacc6 38536b 1d3045',
    glass: 'r c6ffff 48cfff 088de0 15488d',
    sky: 'd6ffff 64d4ff 269fe3 155eb4',
    sea: 'r 8affff 13b3ec 0670c4 153a8d',
    deep: '57abdf 286ba8 16316a',
    mint: 'r f4ffcf bce94e 58bb34 1d8735',
    green: 'e9ffa7 9ee448 56b625 128232',
    leaf: '9ee746 43af36 007955',
    cream: 'fff fff1bc ffc646 ff9620',
    amber: 'fff98e ffd83d ffa71f d97100',
    scarlet: 'ffb992 ff6248 e13322 971825',
    paper: 'fff fbfdfd d7e7f5',
    charcoal: '646d77 333f4a 152434',
    lilac: 'ffeaff dca7ff a95bc8 7142a7',
    skin: 'ffdfb7 ffefcd ffc396',
    fur: 'fff09b ffb247 ef7133',
    blush: 'fff2ee ffacbf e86488 ca3452',
    pond: '407395 82bcce f3c895',
    hair: '77574a 443545 221b2e',
    dusk: '182b58 837fa6 f0ab90',
    bloom: 'r fff8b9 ffd642 ff8e29',
    bean: 'r ffdda1 9b5931 632f29'
  };
  function draw(id, size, portrait) {
    const box = portrait ? 64 : 48, prefix = 'pp' + (++serial) + '-';
    const defs = new Map();
    const ink = '#30465b', edge = '#154e83', brown = '#9b5a11', white = '#fff';
    function paint(name) {
      if (!name) return 'none';
      if (!Object.hasOwn(colors, name)) return name;
      if (!defs.has(name)) {
        const stops = colors[name].split(' ');
        const radial = stops[0] === 'r';
        if (radial) stops.shift();
        const tag = radial ? 'radialGradient' : 'linearGradient';
        const axis = radial ? 'cx="33%" cy="24%" r="77%"' : 'x2="0%" y2="100%"';
        const content = stops.map((color, i) => `<stop offset="${i / (stops.length-1)}" stop-color="#${color}"/>`).join('');
        defs.set(name, `<${tag} id="${prefix + name}" ${axis}>${content}</${tag}>`);
      }
      return `url(#${prefix + name})`;
    }
    const style = (f, s, w = 1.5, a = 1) => ` fill="${paint(f)}"` +
      (s ? ` stroke="${paint(s)}" stroke-width="${w}"` : '') + (a < 1 ? ` opacity="${a}"` : '') + '/>';
    const p = (d, ...args) => `<path d="${d}"` + style(...args);
    const l = (d, s, w, a) => p(d, null, s, w, a);
    const b = (x, y, w, h, r, ...args) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"` + style(...args);
    const e = (x, y, rx, ry, ...args) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"` + style(...args);
    const c = (x, y, r, ...args) => e(x, y, r, r, ...args);
    const g = (transform, svg) => `<g transform="${transform}">${svg}</g>`;
    const repeat = (n, svg, x, y) => Array.from({length:n}, (_,i) => g(`rotate(${i*360/n} ${x} ${y})`, svg)).join('');
    const shadow = e(24,43,19,2.8,'#172839',null,0,.24);
    const shine = (x, y, rx, ry) => e(x,y,rx,ry,white,null,0,.54);
    const sheet = () => p('M8 3H30L40 13V44H8Z','paper','#61758b') +
      p('M30 3V14H40Z','steel','#61758b',1) + l('M10 42V5H28',white,1.6);
    const watch = () => c(24,24,20,'steel','#324b67',2) + c(24,24,16,'paper','#5f84a3',1.3) +
      repeat(12, l('M24 10v2','#5b7690',1.7),24,24) +
      l('M24 14V24L32 28','#183859',3.6) + l('M21 27L32 15','#e53721',1.4) + c(24,24,2.2,'scarlet','#a62620',.9);
    const display = () => p('M13 35L31 31L40 36L23 41L13 39Z','steel',ink) +
      p('M20 26L29 25L30 34L22 36Z','rim',ink) +
      p('M4 9L33 4L41 7V29L35 34L4 31Z','steel',ink,1.7) +
      p('M35 9L41 7V29L35 34Z','rim',ink,1) + p('M4 9L35 6V34L4 31Z','steel',ink,1) +
      p('M7 12L32 9V29L7 27Z','sea','#294b69',1.8) + p('M8 13L31 10V13L8 22Z',white,null,0,.37) +
      l('M9 25Q15 18 22 23T30 19','#a9f7ff',1.1,.7) + l('M11 25Q17 21 23 25T30 23','#dcfffd',1,.58) +
      c(31,31,1,'#afff71','#315d1a',.6);
    const bubble = (x, y, r, f, s) => c(x,y,r,f,s,1.2) + shine(x-r*.26,y-r*.43,r*.38,r*.21);
    const eye = (x, y, r) => e(x,y,r,r*1.25,'#241e2b') + c(x-r*.25,y-r*.52,r*.45,white);
    const dot = (x, y) => c(x,y,1.1,white);
    const bg = f => b(0,0,64,64,0,f);
    const icons = {
      pc: () => shadow + display() +
        p('M4 36L29 39L37 42L34 45L2 41Z','steel',ink,1.3) +
        l('M6 38l21 2.2M11 40l19 2','#5a6d83',1.2) + e(41,39,3.3,4.1,'steel',ink,1.2) + l('M41 36v2',ink,1),
      folder: () => shadow + p('M4 8Q4 6 7 6H18L23 11H42Q44 11 44 14V36L5 40Z','cream',brown) +
        p('M6 14L38 11L41 33L9 36Z','paper','#a48141',1) +
        p('M9 17L43 15L40 36L7 37Z','paper','#ba9c66',1) +
        p('M3 18H19L23 21H46L41 41H4Z','cream',brown,1.7) +
        l('M6 38L5 20H18L22 23H43','#fff9cd',1.9) + l('M31 36h7','#ca8629',1.5),
      trash: () => shadow + p('M7 10L11 39Q24 47 37 39L41 10Z','steel',ink) +
        e(24,10,17,6.5,'rim',ink) + p('M11 12L16 3L23 8L29 1L38 9L35 14Q25 18 11 12Z','paper','#6f8395',1) +
        l('M18 7L24 11L30 6L34 11','#9cb5c0',1) +
        p('M6 9C14 17 36 17 42 9V14C35 22 12 22 6 14Z','steel',ink,1) +
        l('M12 19L14 37M17 21L18 39M22 21L23 40M28 21L27 40M34 19L32 38M38 17L36 36',white,2,.56) +
        repeat(3,p('M17 24L21 18L26 18L30 25L33 24L30 30L23 28L26 26L23 21L20 26Z','leaf','#eaffe2',.8),24,29),
      web: () => shadow + g('rotate(-28 24 24)',
        e(24,24,24.4,9,null,'#c07a12',4.4) + e(24,24,24.4,9,null,'#ffdd49',2.6) +
        c(24,24,18.8,'sea','#06427e',1.7) +
        e(24,24,9.2,18.6,null,'#91eeff',1.1,.75) + e(24,24,18.4,8,null,'#91eeff',1.1,.75) +
        l('M5 24H43M24 5V43','#91eeff',1.1,.72) +
        p('M11 15L18 10L24 12L22 16L18 17L20 20L15 22L12 20ZM27 10L36 15L35 19L30 18L28 22L23 20L25 15ZM21 23L29 25L30 30L26 33L23 40L20 35L20 30L16 29L16 26Z','#8eeecd',null,0,.72) +
        shine(25,12,9.5,4.8) + l('M0 24A24 9 0 0 0 48 24','#c67708',5) +
        l('M0 23.7A24 9 0 0 0 48 23.7','#ffd531',3.2) + l('M.3 23.8A24 9 0 0 0 47.7 23.8','#fffdb6',1.1)),
      chat: () => shadow + bubble(35,8,5.3,'mint','#407f25') + bubble(43,17,2.8,'mint','#407f25') +
        p('M15 38Q6 43 3 39Q8 36 7 30C2 20 10 9 21 10C27 9 29 5 28 2Q36 6 35 15C42 19 43 31 36 37Q28 44 15 38Z','glass',edge,1.9) +
        l('M10 22Q12 13 22 13T30 8','#bfffff',2) +
        p('M12 30Q12 18 24 19Q36 18 38 29Q38 40 25 40Q12 40 12 30Z','paper',edge,1.1) +
        p('M14 17Q21 12 26 15Q31 19 27 22Q22 26 20 21Q20 18 23 18Q25 18 24 20',null,edge,1.6) +
        e(16,32,3,1.7,'#fa9f9e') + e(34,31,3,1.7,'#fa9f9e') + eye(19,28,2.2) + eye(31,27,2.2) +
        p('M22 32Q26 34 29 31Q27 39 22 32Z','#ff7d77','#472d4a',1.1) + bubble(9,35,6,'mint','#407f25'),
      note: () => shadow + g('rotate(-8 23 24)',
        b(6,5,32,38,2,'deep',edge) + b(7,6,29,35,1,'paper','#526983',1) + b(7,6,29,7,1,'sky') +
        l('M11 18H30M11 23H30M11 28H27M11 33H22','#7da8cd',1.4) +
        l('M12 4V10M18 4V10M24 4V10M30 4V10',ink,2.6) + l('M12 4V9M18 4V9M24 4V9M30 4V9',white,1.2)) +
        g('rotate(35 33 28)',b(29,7,8,26,1,'amber',brown) + b(29,6,8,6,1,'scarlet','#843d30',1) +
          b(29,11,8,4,0,'steel',ink,1) + l('M31 16V32','#fff8ae',2) +
          p('M29 33L33 42L37 33Z','#ffe6aa',brown,1.2) + p('M31 38L33 42L35 38Z',ink)),
      photo: () => shadow + g('rotate(10 24 23)',b(6,6,35,33,1,'paper',ink) + b(9,9,29,23,0,'dusk') +
        c(31,16,4,'cream')) + g('rotate(-9 23 25)',b(3,12,39,31,1,'paper','#3a5e76') +
        b(6,15,33,23,0,'sky','#7da3b5',1) + c(15,22,4.8,'cream') + l('M8 19h3M20 23h5M23 21h8',white,2.4,.8) +
        p('M6 33L16 24L21 27L30 19L39 29V38H6Z','leaf','#44752e',.8) +
        p('M6 30Q21 32 23 34Q28 30 39 28V38H6Z','green') + l('M7 39H38',white,1)),
      games: () => shadow + p('M23 12Q22 4 30 5T42 3',null,ink,2.7) +
        p('M6 18Q10 9 18 13L30 13Q39 9 42 18L46 34Q44 44 37 40L30 33H18L10 40Q2 44 2 34Z','rim','#172f49',2) +
        p('M6 17Q10 8 18 12H30Q39 8 42 17L46 32Q44 40 37 37L30 30H18L10 37Q2 40 2 32Z','steel',ink,1.4) +
        l('M6 26L8 18Q10 12 17 14H31Q37 12 40 17',white,1.6,.8) +
        p('M10 16H15V20H19V25H15V29H10V25H6V20H10Z','charcoal','#102133',1) +
        bubble(33,25,3.2,'mint','#226341') + bubble(38,19,3.3,'scarlet','#892922') +
        bubble(30,17,2.9,'amber',brown) + l('M21 25H23M26 25H28',ink,2.5),
      mail: () => shadow + b(3,9,42,31,3,'cream',brown,2) +
        p('M4 38L20 22H28L44 38Z','cream',brown,1.2) +
        p('M3 11L21 27Q24 30 27 27L45 11Q45 9 42 9H6Q3 9 3 11Z','cream',brown,1.3) +
        l('M6 11H42L24 25Z','#fffde5',1.8) + bubble(24,27,5.3,'scarlet','#b03323'),
      music: () => shadow + b(19,29,10,12,2,'rim',ink) + e(24,41,13,3.5,'steel',ink) +
        l('M9 19V23C9 39 39 39 39 23V19',ink,5) + l('M9 19V23C9 39 39 39 39 23V19','steel',2.6) +
        b(14,3,20,27,9,'steel',ink,1.7) + l('M17 10H21M17 15H21M17 20H21M27 10H31M27 15H31M27 20H31',ink,2.4) +
        l('M24 6V24',white,2.6,.78) + bubble(37,35,8,'scarlet','#8b2417'),
      settings: () => shadow + repeat(8,b(19,3,10,14,1,'steel',ink,1.6),24,24) +
        c(24,24,16.5,'steel',ink) + c(24,24,12.6,'rim',white,1) + c(24,24,9.4,'sea',ink) + shine(23,20,6,3),
      start: () => ['scarlet','mint','sky','amber'].map((f,i) =>
        g(`rotate(${i*90} 24 24)`,p('M24 24L8 9L23 3Q26 7 25 15Z',f,'#193b59',1.1) +
        p('M24 24L8 9L20 12Z','#332665',null,0,.26) + l('M11 9L22 5',white,1.5,.75))).join('') +
        c(24,24,4.2,'paper',ink,1),
      star: () => shadow + p('M24 3L30.5 16L45 18L34 28.5L37 43L24 36L11 43L14 28.5L3 18L17.5 16Z','amber',brown,1.9) +
        p('M24 6V25L7 20L19 18Z','#fffbd0') + p('M24 25L41 20L32 28L34 39Z','#ef8e12') +
        p('M24 25L24 34L14 39Z','#ffdd48'),
      history: () => g('translate(6 0) scale(.89)',watch()) +
        p('M3 21L19 28L12 31C16 40 27 43 38 37Q25 52 7 35L2 39Z','green','#24642a',1.7),
      home: () => shadow + p('M9 20L24 7L39 20V42H9Z','cream',brown,1.8) +
        b(17,25,13,17,1,'deep',ink) + c(27,34,1.5,'amber') + b(32,6,6,15,1,'scarlet','#89291c') +
        p('M2 21L24 3L46 21L42 26L24 11L6 26Z','scarlet','#88281d',1.8) +
        l('M6 20L24 5L40 18','#ffd4ae',1.5) + c(24,19,3,'glass',edge,1.2),
      search: () => g('rotate(-44 20 19)',b(17,29,6,12,1,'steel',ink) + b(15,37,10,17,3,'deep',ink,2) +
        l('M18 39V51','#8be1ff',1.6) + c(20,19,15,'steel',ink,2) + c(20,19,11.7,'glass',edge,1.4) +
        l('M12 20Q12 11 20 11',white,2.6,.88) + shine(26,24,2,2)),
      save: () => b(5,4,38,40,2,'deep','#162f51',2) + b(11,5,24,14,1,'steel',ink) +
        b(27,8,5,9,0,'charcoal') + b(11,23,26,20,1,'paper',ink) + b(11,23,26,4,0,'sky') +
        l('M15 31H33M15 36H33','#81a0c1',1.7) + b(7,38,2,3,0,'steel'),
      sound: () => p('M3 17H11L23 6V42L11 31H3Z','sky',edge,2) + l('M11 18V30',edge,1.5) +
        l('M5 19H12L21 11',white,1.8,.9) + (id==='mute' ?
          l('M30 17L43 31M43 17L30 31','#cc2921',5.5) :
          l('M29 16Q36 24 29 32M35 11Q47 24 35 37','#1b6094',3.6)),
      net: () => g('translate(16 0) scale(.7)',display()) + g('translate(1 15) scale(.73)',display()) +
        l('M35 30V36H30','#267c2a',3.1) + c(35,36,4,'mint','#257834'),
      back: () => g(`rotate(${id==='down'?-90:id==='next'?180:0} 24 24)`,
        c(24,24,21,'sky',edge,2) + c(24,24,18.7,null,'#a9f1ff',1.2) + shine(24,14,13,6) +
        p('M10 24L24 10V18H37V30H24V38Z',white,'#12538e',1.7)),
      refresh: () => repeat(2,p('M5 24C5 6 25 -1 37 10L43 5V22L26 21L32 15Q18 6 12 24Z','green','#1a6a36',1.8),24,24),
      clock: watch,
      post: () => p('M3 8Q3 5 7 5H41Q45 5 45 9V30Q45 34 40 34H24L11 44L14 34H7Q3 34 3 30Z','paper','#48769c',2.2) +
        l('M11 14H36M11 20H33M11 26H27','#4989b6',2.6),
      pin: () => g('rotate(40 24 24)',p('M21 25L24 48L27 25Z','steel',ink,1.8) +
        p('M16 10L15 21L9 26V29H39V26L33 21L32 10Z','scarlet','#892426',1.8) +
        b(12,3,24,9,3,'scarlet','#892426',1.8) + l('M16 6H31M20 15L19 21L15 25','#ffdfcd',2.4)),
      file: () => shadow + sheet() + l('M14 19H34M14 24H34M14 29H32M14 34H26','#869bb5',2),
      help: () => c(24,24,21,'glass',edge,2) + shine(24,14,14,7) +
        l('M16 17C16 7 33 7 32 17C32 23 24 22 24 28',white,5.3) + c(24,35,3.1,white)
    };
    const faces = {
      me: () => bg('pond') + dot(8,13) + dot(43,5) + dot(59,27) +
        p('M9 29L8 6Q8 1 24 14Q32 10 41 14Q58 0 57 8L55 29Q68 55 43 60L45 66H19L21 60Q-4 55 9 29Z','fur','#7d3d28',2) +
        p('M12 23L11 10L21 17ZM45 17L54 10L52 24Z','#f28f7e') +
        p('M20 14L26 13L26 23ZM29 12H36L32 26ZM39 14L44 15L38 23ZM5 33L15 36L4 38ZM60 33L50 36L61 38Z','#a55224') +
        e(32,49,22,12,'#fff6da') + e(24,44,10,8,'#fff6da') + e(40,44,10,8,'#fff6da') +
        eye(21,33,4.3) + eye(43,33,4.3) + p('M28 40Q32 38 36 40L32 44Z','#a34033') +
        l('M24 46Q29 51 32 44Q35 51 40 46','#6e3027',1.7) +
        l('M14 44L1 41M15 48L2 51M50 44L63 41M49 48L62 51','#68382b',1.2) +
        l('M18 60Q32 65 46 60','#c83422',4) + c(32,63,4,'amber',brown,1),
      yu: () => bg('dusk') + c(57,11,3,'#ffe6ac') + dot(6,27) + dot(44,4) + dot(3,32) +
        p('M7 50Q11 44 9 32C6 -6 58 -3 55 33Q53 48 59 51Q36 63 7 50Z','hair','#21192c',2) +
        p('M11 65Q13 51 27 50L39 50Q50 52 54 65Z','sky','#263352',1.6) +
        p('M27 48V54L33 60L39 54V48Z','skin','#a96c61',1.2) +
        p('M14 31Q14 49 33 52Q51 49 51 30L39 15L20 22Z','skin','#512f3b',1.2) +
        e(21,40,4,1.9,'#f5a592') + e(43,40,4,1.9,'#f5a592') +
        eye(24,35,3.3) + eye(40,35,3.3) + l('M20 31L26 32M44 31L38 32','#3f2632',1.8) +
        l('M30 44Q33 46 35 43','#ad534b',1.6) +
        p('M11 42C4 1 48 -9 54 27L52 44L45 28L39 18Q36 25 27 30L30 23Q22 29 17 31L16 44Z','hair') +
        l('M14 23Q19 14 26 13M31 13L29 15M39 12L44 16','#a47a6b',2.2,.73) +
        l('M10 36C5 -7 60 -7 54 36','#212b48',5) + l('M10 36C5 -7 60 -7 54 36','#c9eaff',2.6) +
        e(10,37,6,10,'blush','#512638',2) + e(54,37,6,10,'blush','#512638',2) +
        l('M7 34V39M57 34V39',white,2) + l('M53 45Q53 55 45 64','#20223b',1.7) +
        p('M14 54L24 50L32 60L40 50L50 54L33 65Z','paper',ink,1),
      boat: () => bg('pond') + c(43,20,9,'#ffdc96') +
        p('M0 32L14 21L17 25L24 22L37 32L46 28L50 29L64 16V47H0Z','#617f8c') +
        p('M0 19L10 33L15 31L32 40L43 36L48 37L64 29V44H0Z','#274961') +
        b(0,40,64,24,0,'pond') + l('M38 42H48M35 45H45M46 48H51M32 56H43M5 52H17M24 59H39','#fff0c0',1.4,.73) +
        p('M13 46L26 43L32 33L40 45L48 44L39 54H22Z','paper','#20405a',1.3) +
        p('M32 33L32 47L23 45Z','#89a6b4') + l('M13 46L33 48L47 44','#708b9e',1.3) +
        l('M10 12Q14 10 16 14Q17 10 21 10M23 17Q26 16 27 18Q28 15 31 15',ink,1.3),
      stone: () => bg('green') + g('rotate(-8 32 32)',
        p('M14 67Q15 47 33 47Q49 47 50 67Z','charcoal') +
        p('M9 35C7 0 49 -2 55 31Q62 55 33 59Q4 56 9 35Z','paper','#322b32',2) +
        p('M22 11Q9 3 3 24Q-3 40 9 37Q17 34 22 11ZM39 10Q46 2 55 13Q69 31 58 36L51 34Q46 44 38 35Q31 25 39 10Z','charcoal','#252129',1.7) +
        eye(22,29,4.4) + eye(43,29,4.4) + e(32,43,15,9,'#fff6e3') +
        p('M27 45Q28 63 34 56Q38 54 37 45Z','blush','#502b38',1.2) +
        l('M21 43Q25 50 32 43Q39 50 43 43','#482d2a',2.2) +
        p('M24 38Q25 33 39 36Q41 41 32 44Q24 42 24 38Z','#292638') + shine(30,37,3,1.2) +
        l('M18 56Q31 62 46 56','#de4426',4) + c(32,61,4,'amber',brown,1)),
      lin: () => bg('deep') + Array.from({length:21},(_,i)=>dot(i*17%63,i*23%64)).join('') +
        c(51,12,5,'#fff3ae') + p('M0 43Q25 36 64 46V64H0Z','#bcddef') +
        l('M22 56L3 39M9 44V38M44 55L61 34M56 40L62 39','#503630',2.6) +
        c(31,59,21,'paper','#3b6482',1.3) + c(31,29,17,'paper','#3b6482',1.4) +
        g('rotate(-10 31 21)',p('M16 19Q18 -2 34 5Q45 9 45 19Z','scarlet','#843133',1.4) +
        c(21,6,4.6,'paper') + b(13,15,36,7,3,'scarlet','#843133',1.4) +
        l('M17 19H44','#ffc392',1.6)) + eye(24,28,2) + eye(37,28,2) +
        p('M32 30L47 33L31 35Z','amber',brown,1.3) +
        l('M25 37Q31 41 37 37',ink,1.7) + c(31,53,2.4,ink) + c(31,61,2.4,ink) +
        p('M18 45L8 58L17 63L25 46Z','scarlet','#8c2225',1.3) +
        p('M17 39Q30 46 45 39L48 45Q30 54 14 45Z','scarlet','#8c2225',1.5) + l('M13 55L18 58M16 51L20 54','#ffeaa7',1.8),
      admin: () => bg('sky') + c(11,9,6,'cream') + e(52,52,21,8,'leaf') + e(22,61,24,7,'leaf') +
        e(32,56,17,14,'green','#295037',1.7) + e(32,61,12,10,'#eff290') +
        e(32,35,28,19,'green','#174c38',2) + c(18,22,12.6,'green','#174c38',1.7) + c(46,22,12.6,'green','#174c38',1.7) +
        e(32,34,23,10,'#8adb45') + c(18,22,9,white) + c(46,22,9,white) +
        eye(20,22,5.2) + eye(44,22,5.2) + e(12,36,5,2.8,'#fe967e') + e(52,36,5,2.8,'#fe967e') +
        p('M16 38Q30 41 48 38Q31 61 16 38Z','#c73d54','#1a5834',1.7) +
        e(32,46,6,2,'#ff869b') + c(29,33,1,'#315637') + c(35,33,1,'#315637'),
      guest: () => bg('sky') + l('M26 60H56M5 12H26M9 9H19',white,4,.7) +
        p('M31 64Q9 63 5 46Q26 45 31 61Q39 45 61 46Q53 63 31 64Z','leaf','#27743f',1.5) +
        l('M31 43V64','#3b822d',4) + repeat(14,e(31,13,5.7,12,'bloom','#b3641c',1),31,28) +
        c(31,28,15.5,'bean','#9b5627',1.5) + repeat(15,c(31,15,1.2,'#f7bd66'),31,28) +
        eye(25,26,2) + eye(37,26,2) + l('M25 32Q31 39 37 32','#ffe1a7',1.8),
      no: () => bg('steel') + p('M4 64Q3 45 24 41L24 36Q17 30 18 19C18 1 46 1 46 19Q47 30 40 36V41Q61 45 60 64Z','paper','#84929e',1.6),
      black: () => bg('#080709') + e(31,35,26,17,'#120f10') + e(12,21,8,11,'#030203') + e(52,21,8,11,'#030203') +
        c(14,22,.8,'#564e43') + c(50,22,.6,'#604841') +
        p('M6 29Q30 47 58 26Q36 70 6 29Z','#3f2824') + p('M8 31Q31 45 56 29Q34 63 8 31Z','#040303') +
        Array.from({length:11},(_,i)=>{
          const x = i*4+10, t = Math.abs(i-5), y = 38 - t*t*.25 - i*.13, h = 8-t*.9 + Math.sin(i*2);
          return g(`translate(${x} ${y}) rotate(${(5-i)*5})`,
            p(`M0 0L4 0L3.4 ${h}L1 ${h-.3}Z`,i%3?'#d4cbb5':'#af9e8b','#271b18',.42));
        }).join('') + l('M19 45Q31 52 45 43','#9c8873',1.4)
    };
    const art = portrait ? faces : icons;
    const alias = {mute:'sound', next:'back', down:'back'};
    const key = !portrait && Object.hasOwn(alias,id) ? alias[id] : id;
    const body = Object.hasOwn(art,key) ? art[key]() : (portrait ? faces.no() : icons.file());
    size = Math.max(1, Number(size) || box);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${box} ${box}" aria-hidden="true" focusable="false" style="display:inline-block;flex-shrink:0;vertical-align:middle;pointer-events:none" stroke-linecap="round" stroke-linejoin="round"><defs>${[...defs.values()].join('')}</defs>${body}</svg>`;
  }
  window.ico = (id, size=16) => draw(id,size,false);
  window.face = (id, size=40) => draw(id,size,true);
})();
