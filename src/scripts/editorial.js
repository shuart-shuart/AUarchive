import './offscreen-pause.js';
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const pause = $('#pause');
pause.onclick = () => {
  const label = document.documentElement.classList.toggle('paused')
    ? 'Resume motion'
    : 'Pause motion';
  pause.setAttribute('aria-label', label);
  pause.title = label;
};
const hero = $('.hero');
if ($('#change')) {
  const describe = () =>
    ($('#edition').textContent =
      hero.dataset.layout + ' / ' + hero.dataset.move);
  describe();
  $('#change').onclick = () => {
    const choices = ['displace', 'open', 'gather'];
    const n = choices.indexOf(hero.dataset.move) + 1;
    if (n === 3)
      hero.dataset.layout =
        hero.dataset.layout === 'stacked' ? 'displaced' : 'stacked';
    hero.dataset.move = choices[n % 3];
    describe();
  };
}
function type(parent, kind) {
  parent.dataset.type = kind;
  parent.querySelectorAll('.han').forEach((e) => {
    const letter = e.alt || e.textContent,
      name = { 拙: 'zhuo', 研: 'yan', 坊: 'fang' }[letter];
    const node = document.createElement(kind === 'c' ? 'b' : 'img');
    node.className = 'han ' + name;
    if (kind === 'c') {
      node.textContent = letter;
      node.lang = 'zh-Hans';
    } else {
      node.src = document.body.dataset.base + 'logo/char-' + name + '-ink.svg';
      node.alt = letter;
    }
    e.replaceWith(node);
  });
}
if ($('#controls')) {
  const f = $('#controls');
  const update = () => {
    hero.dataset.layout = f.elements.layout.value;
    hero.dataset.move = f.elements.move.value;
    type(hero, f.elements.type.value);
  };
  f.onchange = update;
  update();
  type($('.samples [data-type=c]'), 'c');
}
if ($('#find')) {
  const f = $('#find'),
    q = $('input'),
    y = f.elements.year,
    rows = all('.record');
  const update = () => {
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(f)) if (v) params.set(k, v);
    history.replaceState(
      null,
      '',
      location.pathname +
        (params.size ? '?' + params : '') +
        location.hash.split('?')[0],
    );
    let n = 0;
    for (const r of rows) {
      r.hidden = !(
        (!f.elements.origin.value ||
          r.dataset.origin === f.elements.origin.value) &&
        (!f.elements.tag.value ||
          JSON.parse(r.dataset.tags).includes(f.elements.tag.value)) &&
        r.textContent.toLowerCase().includes(q.value.trim().toLowerCase()) &&
        (!y.value ||
          (+r.dataset.year <= +y.value && +r.dataset.end >= +y.value))
      );
      if (!r.hidden) n++;
    }
    $('[role=status]').textContent = n + ' / ' + rows.length + ' records';
  };
  const query = new URLSearchParams(
    location.search || location.hash.split('?')[1] || '',
  );
  for (const key of ['year', 'q', 'origin', 'tag'])
    f.elements[key].value = query.get(key) || '';
  if (q.value) $('#index').scrollIntoView();
  f.oninput = update;
  f.onsubmit = (e) => e.preventDefault();
  f.onreset = () => requestAnimationFrame(update);
  update();
}
if ($('#again')) {
  let index = 0;
  $('#again').onclick = () => {
    index = (index + 1) % 5;
    all('.paths path:not(.trail)').forEach((el, i) => {
      el.style.strokeWidth = index === i ? '1.6' : '.6';
      el.style.opacity = index === i ? 1 : 0.46;
    });
    const track = $('#track' + index),
      pt = track.getPointAtLength(
        track.getTotalLength() * (0.34 + 0.08 * index),
      );
    $('.network b').style.left = pt.x / 12 - 4 + '%';
    $('.network b').style.top = pt.y / 4.6 - 13 + '%';
    $('.network .circle').style.left = pt.x / 12 - 16 + '%';
  };
}
