(() => {
  const donationOptions = document.querySelectorAll('input[name="belop"]');
  const customRadio = document.getElementById('belop-annet');
  const customInput = document.getElementById('custom-belop');
  const selectedAmount = document.getElementById('selected-amount');
  const vippsButton = document.getElementById('vipps-btn');

  if (!donationOptions.length || !customRadio || !customInput || !selectedAmount || !vippsButton) {
    return;
  }

  const getValidVippsUrl = () => {
    const value = vippsButton.dataset.vippsUrl;
    const valid = typeof value === 'string'
      && /^https:\/\/qr\.vipps\.no\/donations\/\d{1,6}(?:\?reference=[A-Za-z0-9_%+ -]{1,50})?$/.test(value);
    return valid ? value : null;
  };

  const configuredVippsUrl = getValidVippsUrl();
  if (configuredVippsUrl) {
    vippsButton.href = configuredVippsUrl;
  }

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('nb-NO').format(amount);
  };

  const getSelectedOption = () => {
    return document.querySelector('input[name="belop"]:checked');
  };

  const updateDonationChoice = () => {
    const selectedOption = getSelectedOption();
    const isCustom = selectedOption && selectedOption.value === 'custom';

    if (isCustom) {
      const amount = Number(customInput.value);
      selectedAmount.textContent = Number.isSafeInteger(amount) && amount > 0
        ? `Du har valgt ${formatAmount(amount)} kr. Beløpet bekreftes i Vipps.`
        : 'Skriv inn et beløp over 0 kr. Beløpet bekreftes i Vipps.';
      return;
    }

    if (selectedOption) {
      selectedAmount.textContent = `Du har valgt ${formatAmount(Number(selectedOption.value))} kr. Beløpet bekreftes i Vipps.`;
    }
  };

  donationOptions.forEach((option) => {
    option.addEventListener('change', () => {
      updateDonationChoice();
      if (option === customRadio) {
        customInput.focus();
      }
    });
  });

  customInput.addEventListener('input', updateDonationChoice);

  vippsButton.addEventListener('click', (event) => {
    const selectedOption = getSelectedOption();
    const isCustom = selectedOption && selectedOption.value === 'custom';

    if (isCustom) {
      const amount = Number(customInput.value);
      if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000) {
        event.preventDefault();
        customInput.focus();
        selectedAmount.textContent = 'Skriv inn et gyldig beløp mellom 1 og 1 000 000 kr.';
        return;
      }
    }

    if (!configuredVippsUrl) {
      event.preventDefault();
      window.alert('Lenken fører ikke til vipps enda');
      return;
    }

    vippsButton.href = configuredVippsUrl;
  });

  updateDonationChoice();
})();

const copyBtn = document.getElementById('copy-kontonr');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const nr = document.getElementById('kontonr').textContent.replace(/\s/g, '');
    try {
      await navigator.clipboard.writeText(nr);
      copyBtn.textContent = 'Kopiert!';
      setTimeout(() => (copyBtn.textContent = 'Kopier'), 2000);
    } catch (e) {
      copyBtn.textContent = 'Kopier manuelt';
    }
  });
}
// Navbar: glass over hero, hvit med skygge etter hero
(() => {
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero, .article-hero');
  if (!header || !hero) return;

  const update = () => {
    const offset = header.offsetHeight;
    const passedHero = hero.getBoundingClientRect().bottom <= offset;
    header.classList.toggle('is-scrolled', passedHero);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
})();

// Mobilmeny (hamburger): glir ned ovenfra
(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!header || !toggle || !menu) return;

  const setOpen = (open) => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
  };

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia('(min-width: 781px)');
  const onChange = (event) => {
    if (event.matches) setOpen(false);
  };
  if (typeof desktop.addEventListener === 'function') {
    desktop.addEventListener('change', onChange);
  } else {
    desktop.addListener(onChange);
  }
})();
