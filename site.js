'use strict';
(function () {
  var PODS = [
    { name: 'Procurement and technical & commercial review', title: 'Procurement and technical & commercial review: our flagship', counts: [0, 0, 2, 1, 1, 0],
      what: 'Technical spec, tender to 4–6 integrators, technical and commercial review of bids and of supply, LTSA and EPC contracts, supplier due diligence and negotiation support.',
      who: 'Two battery technology specialists (cells, PCS, EMS), a contracts lead and a finance analyst.',
      len: 'Typically 10 to 14 weeks' },
    { name: 'Grid connection', counts: [1, 2, 1, 0, 0, 0],
      what: 'Connection strategy, application package, grid code compliance and a review of the studies.',
      who: 'Two grid specialists, a development lead and a controls engineer for the power plant controller.',
      len: 'Typically 4 to 12 weeks' },
    { name: 'Bankability', counts: [0, 0, 1, 1, 2, 0],
      what: 'Revenue model review, warranty and LTSA review, and support through lender technical Q&A.',
      who: 'Two finance and revenue specialists, a contracts lead and a degradation and warranty engineer.',
      len: 'Typically 3 to 8 weeks' },
    { name: "Owner's engineer", counts: [0, 1, 1, 0, 0, 2],
      what: 'Design review, factory and site acceptance testing, commissioning oversight and handover.',
      who: 'Two construction and commissioning engineers, a battery technology specialist and a grid specialist.',
      len: 'Runs through construction' }
  ];

  var cellsEl = document.getElementById('cells');
  var podsEl = document.getElementById('pods');
  if (!cellsEl || !podsEl) return;

  var state = { pod: 0, booted: false };
  var cellNodes = [];

  for (var i = 0; i < 36; i++) {
    var d = document.createElement('div');
    var r = Math.floor(i / 6), c = i % 6;
    d.style.animationDelay = ((5 - r) * 90 + c * 35) + 'ms';
    cellsEl.appendChild(d);
    cellNodes.push(d);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function render() {
    var cur = PODS[state.pod];
    for (var i = 0; i < 36; i++) {
      var r = Math.floor(i / 6), c = i % 6;
      var on = (5 - r) < cur.counts[c];
      var cls = 'cell';
      if (state.booted) cls = on ? 'cell lit' : 'cell';
      else cls = on ? 'cell boothold' : 'cell boot';
      cellNodes[i].className = cls;
    }
    var btns = podsEl.querySelectorAll('button[data-pod]');
    for (var b = 0; b < btns.length; b++) {
      var active = Number(btns[b].getAttribute('data-pod')) === state.pod;
      btns[b].className = active ? 'pod on' : 'pod';
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    var total = cur.counts.reduce(function (a, x) { return a + x; }, 0);
    cellsEl.setAttribute('aria-label', cur.name + ' team: ' + total + ' specialists lit across the guild’s six disciplines');
    setText('pod-title', cur.title || (cur.name + ' team'));
    setText('pod-what', cur.what);
    setText('pod-who', cur.who);
    setText('pod-len', cur.len);
  }

  podsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-pod]');
    if (!btn) return;
    var idx = Number(btn.getAttribute('data-pod'));
    if (!(idx >= 0 && idx < PODS.length)) return;
    state.pod = idx;
    state.booted = true;
    render();
  });

  render();
  setTimeout(function () { state.booted = true; render(); }, 2300);
})();
