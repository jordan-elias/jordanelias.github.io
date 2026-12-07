/* Creative block card deck: pen-and-paper prompts for drawing and writing.
   Everything runs in the browser. Nothing is stored or sent anywhere. */
(function () {
  'use strict';

  var WHY = {
    limit: 'A limit turns "anything" into a question you can answer.',
    stakes: 'Lower stakes make it easier to start, because there is less to protect.',
    judge: 'It is hard to be precious about something you expect to be rough.',
    chance: 'Letting chance choose takes one decision off your plate.',
    small: 'Small and quick means there is little to lose and something to look at.',
    explore: 'Exploring before settling is what the more original artists in one classic study did.',
    swap: 'Changing the medium or the angle can loosen a stuck idea.',
    form: 'A fixed form gives your attention somewhere to go.',
    listen: 'Starting from what is already in front of you replaces the blank page.'
  };

  var CARDS = [
    /* drawing */
    { t: 'draw', m: 5, h: 'Draw with both hands at once', s: [
      'Put a pen or pencil in each hand and rest both on the middle of a page.',
      'Draw at the same time so that each hand makes a mirror image of the other, left and right.',
      'Keep going for five minutes. Tidy is not the goal.'], w: 'judge' },
    { t: 'draw', m: 5, h: 'Blind contour drawing', s: [
      'Choose an object: your hand, a mug, a plant.',
      'Put your pen on the paper. Look only at the object, never at the page.',
      'Move your eyes slowly along its edges while your pen follows. Do not lift the pen.',
      'After five minutes, look at what you made.'], w: 'judge' },
    { t: 'draw', m: 8, h: 'Draw with your other hand', s: [
      'Choose an object on your desk.',
      'Draw it with the hand you do not usually draw with, or any other way that gives you less control.',
      'No erasing and no starting over. Stop after eight minutes.'], w: 'judge' },
    { t: 'draw', m: 5, h: 'One continuous line', s: [
      'Choose an object or a face.',
      'Draw it without lifting the pen from the paper at any point.',
      'When the pen has to cross something it has already drawn, let it.'], w: 'limit' },
    { t: 'draw', m: 5, h: 'Three lines only', s: [
      'Choose anything: a tree, a person, a feeling.',
      'Draw it using exactly three lines.',
      'Draw it again with three different lines. Compare them.'], w: 'limit' },
    { t: 'draw', m: 8, h: 'Scribble, then find something', s: [
      'Scribble across a page for one minute with a loose hand, without lifting the pen.',
      'Turn the page around until you can see a face, an animal or a place in it.',
      'Outline what you see. Add only as much detail as you want.'], w: 'chance' },
    { t: 'draw', m: 6, h: 'Thirty of the same shape', s: [
      'Draw a small circle, square or triangle.',
      'Draw the same shape twenty-nine more times, each small and quick.',
      'Change one thing each time: size, angle, line weight, or what is inside it.'], w: 'explore' },
    { t: 'draw', m: 8, h: 'Turn the page', s: [
      'Draw anything for two minutes.',
      'Turn the page a quarter turn and keep drawing from where it is now.',
      'Turn it again after two more minutes. Do this three times in all.'], w: 'swap' },
    { t: 'draw', m: 5, h: 'The three centimeter square', s: [
      'Draw a square three centimeters wide.',
      'Make a whole drawing inside it.',
      'Make a second one inside a different small square, using the first as a starting point.'], w: 'small' },
    { t: 'draw', m: 6, h: 'Ugly first, then one beautiful thing', s: [
      'Draw an object as clumsily and unattractively as you can for three minutes.',
      'Pick one small area.',
      'Spend the last three minutes making that one area as lovely as you can.'], w: 'stakes' },
    { t: 'draw', m: 7, h: 'Draw what you hear', s: [
      'Close your eyes and listen to the room for one minute.',
      'Pick one sound. Draw it with lines, shapes or marks, not pictures.',
      'Repeat with two more sounds on the same page.'], w: 'listen' },
    { t: 'draw', m: 8, h: 'Draw the stuck thing as a diagram', s: [
      'Name what you are stuck on in a few words.',
      'Draw it as boxes, arrows and labels. No pictures.',
      'Circle the one box that surprises you most.'], w: 'swap' },

    /* writing */
    { t: 'write', m: 10, h: 'Free write, then choose words by chance', s: [
      'Write without stopping for five minutes. If you get stuck, repeat the last word until something comes.',
      'Read it through once. Without choosing, circle ten words: point at the page with your eyes closed, or use a die to pick lines.',
      'Write each circled word at the end of its own new line, leaving space before it.',
      'Fill in the beginning of each line so that it ends on its word. Read what you have.'], w: 'chance' },
    { t: 'write', m: 10, h: 'Blackout poetry', s: [
      'Take a printed page you can mark: a newspaper, a leaflet, a book page you do not need.',
      'Read quickly and circle ten to fifteen words that catch you, moving forward down the page.',
      'Black out everything else with a marker or pen.',
      'Read your words in order. Add nothing and move nothing.'], w: 'chance' },
    { t: 'write', m: 10, h: 'A poem of exactly twenty words', s: [
      'Choose a subject you can see right now.',
      'Write a poem of exactly twenty words. Count them.',
      'If it ends up at twenty-two, take two out. Do not add.'], w: 'form' },
    { t: 'write', m: 8, h: 'Without the letter e', s: [
      'Choose a short thing to describe: your morning, a room, a person.',
      'Write four sentences about it without using the letter e.',
      'Cross out any word that slips through and replace it.'], w: 'limit' },
    { t: 'write', m: 10, h: 'Fifty, twenty-five, ten', s: [
      'Choose an object near you.',
      'Write about it in exactly fifty words.',
      'Rewrite it in twenty-five words, then in ten.'], w: 'form' },
    { t: 'write', m: 7, h: 'Ten first lines', s: [
      'Choose a subject: an object, a place, a person.',
      'Write ten different opening lines for a piece about it.',
      'Do not write any second lines. Underline the one you most want to read on from.'], w: 'explore' },
    { t: 'write', m: 7, h: 'Write the worst version', s: [
      'Take what you are working on, or a piece you wish you were working on.',
      'Write the worst possible version of it. Aim for terrible.',
      'Stop after six minutes. Circle one line that is somehow better than you meant.'], w: 'stakes' },
    { t: 'write', m: 8, h: 'Cut-up', s: [
      'Write eight short lines on anything.',
      'Cut the page into strips, one line each.',
      'Shuffle the strips and lay them out in the order they fall.',
      'Rearrange only two strips. Read the result aloud.'], w: 'chance' },
    { t: 'write', m: 8, h: 'Ten things it does not have to be', s: [
      'Think of a piece you are working on or want to start.',
      'List ten things it does not have to be: finished, original, good, long.',
      'Pick one from the list and start the piece with it as your only rule.'], w: 'stakes' },
    { t: 'write', m: 10, h: 'Write an instruction for someone else', s: [
      'Write a one-sentence instruction for a piece of art or music that someone else could follow.',
      'Make it specific enough that two people would produce different but recognizably related results.',
      'Do not make the piece yourself. Do one more instruction.'], w: 'swap' }
  ];

  var els = {
    deck: document.getElementById('cb-deck'),
    type: document.getElementById('cb-type'),
    draw: document.getElementById('cb-draw'),
    card: document.getElementById('cb-card'),
    kind: document.getElementById('cb-kind'),
    text: document.getElementById('cb-text'),
    steps: document.getElementById('cb-steps'),
    why: document.getElementById('cb-why'),
    timerBox: document.getElementById('cb-timer-box'),
    timerBtn: document.getElementById('cb-timer-btn'),
    timerOut: document.getElementById('cb-timer-out'),
    clock: document.getElementById('cb-clock'),
    status: document.getElementById('cb-status'),
    count: document.getElementById('cb-count')
  };
  if (!els.deck || !els.draw) return;

  var seen = {};        // indexes seen in the current pass, per filter
  var current = null;
  var tick = null;

  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      var a = new Uint32Array(1);
      var max = Math.floor(4294967296 / n) * n;
      do { window.crypto.getRandomValues(a); } while (a[0] >= max);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function pool() {
    var f = els.type.value;
    var out = [];
    for (var i = 0; i < CARDS.length; i++) {
      if (f === 'any' || CARDS[i].t === f) out.push(i);
    }
    return out;
  }

  function stopTimer() {
    if (tick) { clearInterval(tick); tick = null; }
    els.timerBtn.textContent = 'Start a timer';
    els.timerBtn.setAttribute('aria-pressed', 'false');
  }

  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function showCard(i) {
    var c = CARDS[i];
    current = i;
    stopTimer();
    els.kind.textContent = c.t === 'draw' ? 'Drawing' : 'Writing';
    els.text.textContent = c.h;
    els.steps.textContent = '';
    for (var k = 0; k < c.s.length; k++) {
      var li = document.createElement('li');
      li.textContent = c.s[k];
      els.steps.appendChild(li);
    }
    els.why.textContent = 'Why this might help. ' + WHY[c.w];
    els.timerBox.hidden = false;
    els.timerOut.textContent = 'Suggested time: about ' + c.m + ' minutes. The timer is optional.';
    els.clock.textContent = '';
    els.status.textContent = '';
    els.card.hidden = false;
    els.card.setAttribute('data-type', c.t);
  }

  function draw() {
    var p = pool();
    var key = els.type.value;
    var s = seen[key] || (seen[key] = []);
    var left = p.filter(function (i) { return s.indexOf(i) === -1; });
    if (left.length === 0) { s.length = 0; left = p.slice(); }
    if (left.length > 1 && current !== null) {
      left = left.filter(function (i) { return i !== current; });
    }
    var pick = left[randInt(left.length)];
    s.push(pick);
    showCard(pick);
    els.count.textContent = 'Cards left before the deck reshuffles: ' + (p.length - s.length);
    els.text.focus({ preventScroll: false });
  }

  function startTimer() {
    if (current === null) return;
    if (tick) { stopTimer(); els.clock.textContent = ''; return; }
    var left = CARDS[current].m * 60;
    els.timerBtn.textContent = 'Stop the timer';
    els.timerBtn.setAttribute('aria-pressed', 'true');
    els.status.textContent = '';
    els.clock.textContent = fmt(left);
    tick = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        stopTimer();
        els.clock.textContent = '0:00';
        els.status.textContent = 'Time is up. Stop where you are, or keep going if you like.';
      } else {
        els.clock.textContent = fmt(left);
      }
    }, 1000);
  }

  els.draw.addEventListener('click', draw);
  els.timerBtn.addEventListener('click', startTimer);
  els.type.addEventListener('change', function () {
    current = null;
    els.card.hidden = true;
    stopTimer();
    els.clock.textContent = '';
    els.status.textContent = '';
    els.count.textContent = '';
  });
})();
