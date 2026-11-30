    (function () {
      var radios = document.querySelectorAll('input[name="belop"]');
      var btn = document.getElementById('vipps-btn');
      var effect = document.getElementById('amount-effect');
      if (!radios.length || !btn || !effect) return;

      function update() {
        var chosen = document.querySelector('input[name="belop"]:checked');
        if (!chosen) return;
        btn.textContent = 'Gi ' + chosen.value + ' kr med Vipps';
        effect.textContent = chosen.getAttribute('data-effect') || '';
      }

      radios.forEach(function (r) { r.addEventListener('change', update); });
      update();
    })();

  const radios = document.querySelectorAll('input[name="belop"]');
  const customInput = document.getElementById('custom-belop');
  const vippsBtn = document.getElementById('vipps-btn');
  const vippsTekst = document.getElementById('vipps-tekst');

  function valgtBelop() {
    const valgt = document.querySelector('input[name="belop"]:checked').value;
    if (valgt === 'annet') {
      const n = parseInt(customInput.value, 10);
      return n > 0 ? n : null;
    }
    return parseInt(valgt, 10);
  }

  function oppdater() {
    const belop = valgtBelop();
    vippsTekst.textContent = belop ? `Gi ${belop} kr med Vipps` : 'Gi med Vipps';
  }

  radios.forEach(r => r.addEventListener('change', () => {
    if (r.value === 'annet' && r.checked) {
      // vent til feltet er synlig før fokus
      setTimeout(() => customInput.focus(), 0);
    }
    oppdater();
  }));

  customInput.addEventListener('input', oppdater);
  oppdater();
