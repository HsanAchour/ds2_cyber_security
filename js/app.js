/**
 * Presentation Controller & Live Cryptographic Demos
 */
window.App = (function () {
  let idx = 0;
  let playing = false;
  let playTimer = null;
  let bobCheat = false;
  let tampered = false;

  const ov = document.getElementById('ov');
  const countEl = document.getElementById('count');
  const chapEl = document.getElementById('chap-badge');
  const progEl = document.querySelector('#prog i');
  const notesEl = document.getElementById('notes');
  const ctrlEl = document.getElementById('ctrl');
  const drawerEl = document.getElementById('drawer');
  const drawerGrid = document.getElementById('drawer-grid');
  const helpEl = document.getElementById('help');

  // Compact synchronous SHA-256 (returns Uint8Array(32))
  // Works everywhere including file:// and matches Node.js crypto.createHash('sha256')
  const K = new Uint32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ]);

  function sha256Bytes(bytes) {
    const l = bytes.length;
    const bitLen = l * 8;
    const padLen = ((l + 9 + 63) & ~63);
    const padded = new Uint8Array(padLen);
    padded.set(bytes);
    padded[l] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(padLen - 4, bitLen >>> 0, false);
    dv.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);

    let h0=0x6a09e667, h1=0xbb67ae85, h2=0x3c6ef372, h3=0xa54ff53a;
    let h4=0x510e527f, h5=0x9b05688c, h6=0x1f83d9ab, h7=0x5be0cd19;
    const w = new Uint32Array(64);

    for (let i = 0; i < padLen; i += 64) {
      for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4, false);
      for (let j = 16; j < 64; j++) {
        const s0 = ((w[j-15]>>>7)|(w[j-15]<<25)) ^ ((w[j-15]>>>18)|(w[j-15]<<14)) ^ (w[j-15]>>>3);
        const s1 = ((w[j-2]>>>17)|(w[j-2]<<15)) ^ ((w[j-2]>>>19)|(w[j-2]<<13)) ^ (w[j-2]>>>10);
        w[j] = (w[j-16] + s0 + w[j-7] + s1) | 0;
      }
      let a=h0, b=h1, c=h2, d=h3, e=h4, f=h5, g=h6, h=h7;
      for (let j = 0; j < 64; j++) {
        const S1 = ((e>>>6)|(e<<26)) ^ ((e>>>11)|(e<<21)) ^ ((e>>>25)|(e<<7));
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[j] + w[j]) | 0;
        const S0 = ((a>>>2)|(a<<30)) ^ ((a>>>13)|(a<<19)) ^ ((a>>>22)|(a<<10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
      }
      h0=(h0+a)|0; h1=(h1+b)|0; h2=(h2+c)|0; h3=(h3+d)|0;
      h4=(h4+e)|0; h5=(h5+f)|0; h6=(h6+g)|0; h7=(h7+h)|0;
    }

    const out = new Uint8Array(32);
    const odv = new DataView(out.buffer);
    [h0,h1,h2,h3,h4,h5,h6,h7].forEach((val, idx) => odv.setUint32(idx * 4, val, false));
    return out;
  }

  function toHex(bytes) {
    return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function toReverseHex(bytes) {
    let s = '';
    for (let i = bytes.length - 1; i >= 0; i--) s += bytes[i].toString(16).padStart(2, '0');
    return s;
  }

  function hexToInt256LE(hex) {
    const out = new Uint8Array(32);
    for (let i = 0, j = 31; i < hex.length; i += 2, j--) {
      out[j] = parseInt(hex.substr(i, 2), 16);
    }
    return out;
  }

  function init() {
    Scene3D.init();
    buildDrawer();
    bindEvents();

    const hashMatch = location.hash.match(/slide-(\d+)/);
    const startIdx = hashMatch ? Math.max(0, Math.min(SLIDES.length - 1, parseInt(hashMatch[1], 10) - 1)) : 0;
    go(startIdx, true);

    setTimeout(() => {
      document.getElementById('load').classList.add('gone');
    }, 550);
  }

  function buildDrawer() {
    drawerGrid.innerHTML = SLIDES.map((s, i) => `
      <div class="d-item" data-idx="${i}" onclick="App.go(${i}); App.toggleDrawer(false);">
        <div class="d-item-num">${String(i + 1).padStart(2, '0')} · ${s.chap}</div>
        <div class="d-item-title">${s.title}</div>
      </div>
    `).join('');
  }

  function go(newIdx, immediate = false) {
    idx = Math.max(0, Math.min(SLIDES.length - 1, newIdx));
    const s = SLIDES[idx];

    // Reset interactive states when changing slides
    bobCheat = false;
    tampered = false;
    Scene3D.setBobCheat(false);
    Scene3D.setTampered(false);
    Scene3D.setHighlightLayer(-1);

    document.body.classList.toggle('light', !!s.light);
    Scene3D.setScene(s.scene, !!s.light);

    countEl.textContent = `${idx + 1} / ${SLIDES.length}`;
    chapEl.textContent = s.chap;
    progEl.style.width = `${((idx + 1) / SLIDES.length) * 100}%`;
    notesEl.innerHTML = s.note || '';
    history.replaceState(null, '', `#slide-${idx + 1}`);

    document.querySelectorAll('.d-item').forEach((el, i) => {
      el.classList.toggle('current', i === idx);
    });

    const render = () => {
      ov.innerHTML = s.html;
      ov.classList.remove('out');
      requestAnimationFrame(() => {
        ov.querySelectorAll('.rv, .stamp, .bar').forEach(el => el.classList.add('on'));
      });
    };

    if (immediate) {
      render();
    } else {
      ov.classList.add('out');
      setTimeout(render, 240);
    }
  }

  function next() {
    if (idx < SLIDES.length - 1) go(idx + 1);
    else if (playing) togglePlay();
  }

  function prev() {
    if (idx > 0) go(idx - 1);
  }

  function togglePlay() {
    playing = !playing;
    const btn = ctrlEl.querySelector('[data-a="play"]');
    btn.classList.toggle('act', playing);
    btn.textContent = playing ? '⏸ Pause' : '▶ Lecture';
    if (playing) {
      playTimer = setInterval(next, 6500);
    } else {
      clearInterval(playTimer);
    }
  }

  function toggleDrawer(force) {
    const show = force !== undefined ? force : !drawerEl.classList.contains('show');
    drawerEl.classList.toggle('show', show);
  }

  function bindEvents() {
    ctrlEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const a = btn.dataset.a;
      if (a === 'prev') prev();
      else if (a === 'next') next();
      else if (a === 'play') togglePlay();
      else if (a === 'grid') toggleDrawer();
      else if (a === 'notes') {
        notesEl.classList.toggle('show');
        btn.classList.toggle('act', notesEl.classList.contains('show'));
      } else if (a === 'fs') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      } else if (a === 'help') {
        helpEl.classList.toggle('show');
      }
    });

    document.getElementById('brand').addEventListener('click', () => toggleDrawer());
    document.getElementById('drawer-close').addEventListener('click', () => toggleDrawer(false));

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(SLIDES.length - 1);
      else if (e.key === 'g' || e.key === 'G') toggleDrawer();
      else if (e.key === 'p' || e.key === 'P') togglePlay();
      else if (e.key === 'n' || e.key === 'N') {
        notesEl.classList.toggle('show');
      } else if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      } else if (e.key === 'h' || e.key === 'H') {
        document.body.classList.toggle('hud-hidden');
      } else if (e.key === '?') {
        helpEl.classList.toggle('show');
      } else if (e.key === 'Escape') {
        helpEl.classList.remove('show');
        toggleDrawer(false);
      }
    });

    // Touch swipe
    let touchX = 0;
    window.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].screenX; }, { passive: true });
    window.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchX;
      if (dx < -50) next();
      else if (dx > 50) prev();
    }, { passive: true });
  }

  // Interactive Demos
  function runLiveSha(val) {
    const out = document.getElementById('sha-output');
    if (!out) return;
    const bytes = new TextEncoder().encode(val);
    const hash = sha256Bytes(bytes);
    out.textContent = toHex(hash);
    Scene3D.bumpHash();
  }

  function toggleBobCheat() {
    bobCheat = !bobCheat;
    Scene3D.setBobCheat(bobCheat);
    const btn = document.getElementById('btn-bob-cheat');
    const st = document.getElementById('bob-status');
    if (btn) btn.textContent = bobCheat ? '✓ Rétablir le réseau honnête' : '⚡ Simuler la triche de Bob (3D)';
    if (st) st.innerHTML = bobCheat
      ? '<span style="color:var(--rose);font-weight:700">✗ REJETÉ par Tunis, Paris &amp; Tokyo !</span>'
      : 'État : Réseau synchronisé ✓';
  }

  function toggleTamper() {
    tampered = !tampered;
    Scene3D.setTampered(tampered);
    const btn = document.getElementById('btn-tamper');
    if (btn) btn.textContent = tampered ? '↺ Restaurer la chaîne intacte' : '💥 Altérer le Bloc 1 (Effet Domino 3D)';
  }

  function runLiveMiner(prefix) {
    const out = document.getElementById('miner-out');
    if (!out) return;
    const msgBytes = new TextEncoder().encode('hello world');
    const buf = new Uint8Array(msgBytes.length + 4);
    buf.set(msgBytes, 0);
    const dv = new DataView(buf.buffer);

    const t0 = performance.now();
    let nonce = 0;
    let revHex = '';
    while (true) {
      dv.setUint32(msgBytes.length, nonce, true);
      const h = sha256Bytes(buf);
      revHex = toReverseHex(h);
      if (revHex.startsWith(prefix)) break;
      nonce++;
    }
    const dt = (performance.now() - t0).toFixed(2);
    out.innerHTML = `<b>✓ Trouvé !</b> proof='${prefix}' · nonce=${nonce} (LE: ${toHex(buf.slice(msgBytes.length))}) · <b>${dt} ms</b><br>hash: ${revHex}`;
  }

  function verifyGenesis() {
    const out = document.getElementById('genesis-out');
    if (!out) return;
    const header = new Uint8Array(80);
    const dv = new DataView(header.buffer);
    dv.setUint32(0, 1, true); // version
    // previousBlockHash = 32 zero bytes (4..36)
    const merkleLE = hexToInt256LE('4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b');
    header.set(merkleLE, 36);
    const unixTime = Math.floor(new Date('Sat Jan 03 2009 18:15:05 GMT+0000').getTime() / 1000);
    dv.setUint32(68, unixTime, true);
    dv.setUint32(72, 0x1d00ffff, true);
    dv.setUint32(76, 2083236893, true);

    const h1 = sha256Bytes(header);
    const h2 = sha256Bytes(h1);
    const genesisHash = toReverseHex(h2);
    out.innerHTML = `<b>✓ Double SHA-256 vérifié (80 octets) :</b><br>${genesisHash}`;
  }

  function stepRustAttack(step) {
    const out = document.getElementById('rust-attack-out');
    if (!out) return;
    const msgs = {
      1: '<span style="color:var(--teal);font-weight:700">✓ Étape 1 — chaîne intacte → Ok(())</span><br>Les 3 verrous passent sur les blocs 0, 1 et 2.',
      2: '<span style="color:var(--rose);font-weight:700">✗ Étape 2 — contenu modifié → Err("bloc 1 : contenu altéré (empreinte du contenu incorrecte)")</span><br>Verrou 1 déclenché : merkle_root_hash != sha256d("Bob -> Eve : 400").',
      3: '<span style="color:var(--must);font-weight:700">✗ Étape 3 — empreinte contenu MAJ → Err("bloc 1 : la preuve-de-travail n\'est pas satisfaite")</span><br>Verrou 2 déclenché : le nouveau hash ne respecte plus la cible bits.',
      4: '<span style="color:var(--verm);font-weight:700">✗ Étape 4 — bloc 1 re-miné → Err("bloc 2 : l\'empreinte du bloc précédent ne correspond plus")</span><br>Verrou 3 déclenché : il faudrait re-miner aussi tous les blocs suivants !'
    };
    out.innerHTML = msgs[step] || '';
  }

  return {
    init,
    go,
    next,
    prev,
    toggleDrawer,
    runLiveSha,
    toggleBobCheat,
    toggleTamper,
    runLiveMiner,
    verifyGenesis,
    stepRustAttack
  };
})();

window.addEventListener('DOMContentLoaded', App.init);
