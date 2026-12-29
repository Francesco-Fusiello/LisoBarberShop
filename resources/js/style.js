
//counter home
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');

  const startCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    // Legge quanti decimali vuoi (se non c'è l'attributo, usa 0)
    const decimals = counter.getAttribute('data-decimals') || 0;
    let current = 0;

    // Incremento proporzionato al target
    const increment = target / 100;

    const update = () => {
      if (current < target) {
        current += increment;
        // Applica i decimali richiesti (0 per interi, 1 per le stelle)
        counter.innerText = (current > target ? target : current).toFixed(decimals);
        setTimeout(update, 20);
      } else {
        counter.innerText = target.toFixed(decimals);
      }
    };

    update();
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        startCounter(counter);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => {
    observer.observe(counter);
  });
});

// per gallery

document.addEventListener("DOMContentLoaded", function () {
  const images = Array.from(document.querySelectorAll('[data-image]'));
  let currentIndex = 0;
  const modalImage = document.getElementById('modalImage');

  const imageModal = document.getElementById('imageModal');
  let savedScrollY = 0;

  imageModal?.addEventListener('show.bs.modal', () => {
    savedScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.width = '100%';
  });

  imageModal?.addEventListener('hidden.bs.modal', () => {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, savedScrollY);
  });



  if (!modalImage || images.length === 0) return;

  // Apertura immagine
  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentIndex = index;
      modalImage.src = img.dataset.image;
    });
  });

  // Freccia precedente
  document.getElementById('prevImage')?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    modalImage.src = images[currentIndex].dataset.image;
  });

  // Freccia successiva
  document.getElementById('nextImage')?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    modalImage.src = images[currentIndex].dataset.image;
  });

  // ===============================
  // SWIPE MOBILE / TABLET
  // ===============================

  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  modalImage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;

    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  modalImage.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;

    touchEndX = e.changedTouches[0].clientX;
    touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Deve essere uno swipe principalmente orizzontale
    if (Math.abs(deltaX) < 50) return;
    if (Math.abs(deltaX) < Math.abs(deltaY)) return;

    // Swipe verso sinistra → immagine successiva
    if (deltaX < 0) {
      currentIndex = (currentIndex + 1) % images.length;
    }

    // Swipe verso destra → immagine precedente
    else {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
    }

    modalImage.src = images[currentIndex].dataset.image;
  }, { passive: true });

});

// Modifica prodotto 
document.addEventListener('DOMContentLoaded', function () {
  window.Livewire?.on('scrollToForm', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const successToastEl = document.getElementById('successToast');
  if (successToastEl) {
    const toast = new bootstrap.Toast(successToastEl);
    toast.show();
  }
});

//Ricerca prodotto
function productSearch(initialProducts = []) {
  return {
    query: '',
    results: [...initialProducts],  // carica i prodotti iniziali
    search() {
      if (this.query.trim().length < 1) {
        this.results = [...initialProducts]; // torna alla lista iniziale se campo vuoto
        return;
      }
      fetch(`/search-products?q=${encodeURIComponent(this.query)}`)
        .then(res => res.json())
        .then(data => {
          this.results = data;
        });
    },
    truncate(text, maxLength) {
      return text.length > maxLength ? text.substring(0, maxLength) + '…' : text;
    },
    formatPrice(price) {
      return parseFloat(price).toFixed(2).replace('.', ',');
    }
  };
}
//Drawer recensioni laterale
document.addEventListener('DOMContentLoaded', () => {
  const drawer = document.getElementById('reviewDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const openBtn = document.getElementById('openReviewDrawer');
  const closeBtn = document.getElementById('closeDrawerBtn');

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('active');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
  }

  openBtn?.addEventListener('click', e => {
    e.preventDefault();
    openDrawer();
  });

  closeBtn?.addEventListener('click', () => {
    closeDrawer();
  });

  overlay?.addEventListener('click', () => {
    closeDrawer();
  });


  Livewire?.on('closeModal', () => {
    setTimeout(() => {
      closeDrawer();
    }, 2500);
  });
});
//testo recensioni
document.addEventListener("DOMContentLoaded", function () {
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.forEach(function (tooltipTriggerEl) {
    new bootstrap.Tooltip(tooltipTriggerEl)
  })
});
// mosaic.js - reveal sequenziale lento con IntersectionObserver
document.addEventListener("DOMContentLoaded", function () {
  const imgs = Array.from(document.querySelectorAll(".m-img"));

  // assegna order/index per ritardo progressivo (righe/colonne non influenzano)
  imgs.forEach((img, i) => {
    img.dataset.idx = i;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const i = parseInt(img.dataset.idx, 10) || 0;
        // ritardo progressivo + leggero extra per look elegante
        setTimeout(() => img.classList.add("visible"), i * 200);
        observer.unobserve(img); // play once per immagine
      }
    });
  }, { threshold: 0.2 });

  imgs.forEach(img => observer.observe(img));
});

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.reviews-track');
  const originalSlides = Array.from(document.querySelectorAll('.review-slide'));
  let index = 0;
  if (!track || originalSlides.length === 0) return;
  let slideWidth = 0;
  let interval;

  function getVisible() {
    const w = window.innerWidth;
    if (w < 576) return 1;      // mobile
    if (w < 992) return 2;      // tablet
    return 3;                    // desktop
  }

  function setup() {
    const visible = getVisible();
    index = 0;
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';

    // reset track e cloni per loop infinito
    track.innerHTML = '';
    const slides = originalSlides.map(slide => slide.cloneNode(true));
    slides.forEach(slide => track.appendChild(slide));
    slides.forEach(slide => track.appendChild(slide.cloneNode(true))); // duplico tutte le slide

    // aggiorno flex
    Array.from(track.children).forEach(slide => {
      slide.style.flex = `0 0 ${100 / visible}%`;
    });

    // larghezza reale della slide
    const firstSlide = track.querySelector('.review-slide');
    slideWidth = firstSlide.getBoundingClientRect().width;

    // scroll automatico
    if (interval) clearInterval(interval);
    startAutoScroll(visible);
  }

  function startAutoScroll(visible) {
    const childrenCount = track.children.length;
    interval = setInterval(() => {
      index++;
      track.style.transition = 'transform 1s linear';
      track.style.transform = `translateX(-${index * slideWidth}px)`;

      if (index >= childrenCount / 2) { // reset al primo duplicato
        setTimeout(() => {
          track.style.transition = 'none';
          index = 0;
          track.style.transform = 'translateX(0)';
        }, 1000);
      }
    }, 5000);
  }

  // CONTATORE ANNO DINAMICO AUTO
  // Imposta l'anno di partenza
  const startYear = 2017;

  // Data odierna
  const today = new Date();
  let experienceYears = today.getFullYear() - startYear;

  // Aggiorna a marzo ogni anno
  if (today.getMonth() < 2) { // Gennaio=0, Febbraio=1
    experienceYears -= 1;
  }

  // Aggiorna l'attributo data-target del contatore
  const counterElement = document.querySelector('.counter[data-target="experience"]');
  if (counterElement) {
    counterElement.setAttribute('data-target', experienceYears);
  }

  window.addEventListener('error', function (e) {
    if (e.response && e.response.status === 419) {
      alert('La sessione è scaduta. Aggiorna la pagina per continuare.');
      window.location.reload();
    }
  });



  setup();
  window.addEventListener('resize', setup);
});

// ===============================
// GALLERY UPLOAD
// ===============================

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('galleryUploader');
  if (!form) return;

  const input = document.getElementById('imageInput');
  const bar = document.getElementById('uploadBar');
  const percent = document.getElementById('uploadPercent');
  const box = document.getElementById('uploadBox');
  const btn = document.getElementById('uploadBtn');

  if (!input) return;

  // 🔥 FIX IMPORTANTE: prendi il componente GIUSTO
  const component = window.Livewire.find(
    form.closest('[wire\\:id]').getAttribute('wire:id')
  );

  if (!component) {
    console.error('Livewire component non trovato');
    return;
  }

  input.addEventListener('change', function (e) {

    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const img = new Image();

    reader.onload = (event) => {
      img.src = event.target.result;
    };

    reader.readAsDataURL(file);

    img.onload = () => {

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      const maxWidth = 1200;

      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = height * (maxWidth / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {

        const compressedFile = new File([blob], file.name, {
          type: 'image/jpeg',
          lastModified: Date.now()
        });

        // ===============================
        // UI ON
        // ===============================
        box.style.display = 'block';
        btn.disabled = true;

        bar.style.width = '0%';
        percent.innerText = '0%';

        // ===============================
        // LIVEWIRE UPLOAD SAFE
        // ===============================
        component.upload(
          'image',
          compressedFile,

          // SUCCESS
          () => {
            btn.disabled = false;
            percent.innerText = "100%";
            bar.style.width = "100%";

            setTimeout(() => {
              box.style.display = 'none';
              bar.style.width = '0%';
              percent.innerText = '0%';
            }, 1200);
          },

          // ERROR
          () => {
            btn.disabled = false;
            percent.innerText = "Errore";
          },

          // PROGRESS
          (event) => {
            const progress = event.detail.progress;
            bar.style.width = progress + '%';
            percent.innerText = progress + '%';
          }

        );

      }, 'image/jpeg', 0.75);
    };
  });
});

// ===============================
// PRODUCT UPLOAD
// ===============================

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('productUploader');
  if (!container) return;

  const input = document.getElementById('productImageInput');
  const bar = document.getElementById('productUploadBar');
  const percent = document.getElementById('productUploadPercent');
  const box = document.getElementById('productUploadBox');
  const btn = container.closest('form').querySelector('button[type="submit"]');

  // Trova il componente Livewire dei prodotti
  const component = window.Livewire.find(
    container.closest('[wire\\:id]').getAttribute('wire:id')
  );

  input.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const img = new Image();

    reader.onload = (event) => { img.src = event.target.result; };
    reader.readAsDataURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const maxWidth = 1200; // Qualità top per prodotti

      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = height * (maxWidth / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {
        const compressedFile = new File([blob], file.name, {
          type: 'image/jpeg',
          lastModified: Date.now()
        });

        // UI Reset & Show
        box.style.display = 'block';
        if (btn) btn.disabled = true;
        bar.style.width = '0%';
        percent.innerText = '0%';

        // Caricamento su Livewire (proprietà $image)
        component.upload(
          'image',
          compressedFile,
          () => { // SUCCESS
            if (btn) btn.disabled = false;
            percent.innerText = "Caricato con successo";
            bar.style.width = "100%";
            setTimeout(() => { box.style.display = 'none'; }, 2000);
          },
          () => { // ERROR
            if (btn) btn.disabled = false;
            percent.innerText = "Errore nel caricamento";
            bar.style.backgroundColor = "#dc3545";
          },
          (event) => { // PROGRESS
            const progress = event.detail.progress;
            bar.style.width = progress + '%';
            percent.innerText = progress + '%';
          }
        );
      }, 'image/jpeg', 0.80);
    };
  });
});

document.addEventListener("DOMContentLoaded", function () {

  const btn = document.getElementById("booking-btn");

  // 🔒 sicurezza: evita errori se il bottone non esiste
  if (!btn) return;

  const ua = navigator.userAgent || navigator.vendor || window.opera;

  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isAndroid = /Android/.test(ua);

  // 🍏 iOS (iPhone / iPad)
  if (isIOS) {
    btn.href = "https://apps.apple.com/it/app/liso-barber-shop/id6502577739";
  }

  // 🤖 Android
  else if (isAndroid) {
    btn.href = "https://play.google.com/store/search?q=liso+barber+shop&c=apps&hl=it";
  }

  // 💻 Desktop / fallback
  else {
    btn.href = "https://wa.me/393276531477?text=Ciao%20Liso%20Barber%20Shop,%0AVorrei%20prenotare%20un%20appuntamento.%0APotete%20indicarmi%20le%20prime%20disponibilit%C3%A0%3F%0AGrazie!";
    btn.target = "_self";
  }

});

document.addEventListener('livewire:initialized', () => {

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'tourImageInput') {
      handleTourUpload(e.target);
    }
  });

  function handleTourUpload(input) {
    const file = input.files[0];
    if (!file) return;

    const form = input.closest('form');
    const tourBar = document.getElementById('tourUploadBar');
    const tourPercent = document.getElementById('tourUploadPercent');
    const tourBox = document.getElementById('tourUploadBox');
    const tourBtn = form.querySelector('button[type="submit"]');

    const component = Livewire.find(form.closest('[wire\\:id]').getAttribute('wire:id'));

    const reader = new FileReader();
    const img = new Image();

    reader.onload = (event) => { img.src = event.target.result; };
    reader.readAsDataURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const maxWidth = 800;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = height * (maxWidth / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {
        const compressedFile = new File([blob], file.name, {
          type: 'image/jpeg',
          lastModified: Date.now()
        });

        if (tourBox) tourBox.style.display = 'block';
        if (tourBtn) tourBtn.disabled = true;

        component.upload('image', compressedFile,
          () => {
            if (tourBtn) tourBtn.disabled = false;
            if (tourPercent) tourPercent.innerText = "Caricato!";
            setTimeout(() => { if (tourBox) tourBox.style.display = 'none'; }, 2000);
          },
          () => {
            if (tourBtn) tourBtn.disabled = false;
            if (tourPercent) tourPercent.innerText = "Errore";
          },
          (event) => {
            const progress = event.detail.progress;
            if (tourBar) tourBar.style.width = progress + '%';
            if (tourPercent) tourPercent.innerText = progress + '%';
          }
        );
      }, 'image/jpeg', 0.80);
    };
  }

  Livewire.on('tour-saved', () => {
    const form = document.getElementById('tourUploader');
    if (form) form.reset();

    const input = document.getElementById('tourImageInput');
    if (input) input.value = '';
  });
});

document.addEventListener('DOMContentLoaded', function () {
  function setupAOSAnchors() {
    const triggers = document.querySelectorAll('.anchor-trigger');
    const isDesktop = window.innerWidth >= 768;

    triggers.forEach(el => {
      if (isDesktop) {
        // Su Desktop: Ancoriamo all'Hero per farle partire insieme
        el.setAttribute('data-aos-anchor', '#hero-section');
      } else {
        // Su Mobile: Rimuoviamo l'ancora, AOS farà apparire ogni card allo scroll
        el.removeAttribute('data-aos-anchor');
      }
    });

    // Forza AOS a ricalcolare le posizioni
    if (typeof AOS !== 'undefined') {
      AOS.refreshHard();
    }
  }

  // Esegui subito al caricamento
  setupAOSAnchors();

  // Esegui anche se ridimensionano la finestra (es. ruotano il telefono)
  window.addEventListener('resize', setupAOSAnchors);
});

// Gestione Selettore Paesi TomSelect
document.addEventListener('livewire:initialized', () => {
  const countrySelect = document.getElementById('country-search');

  if (countrySelect) {
    const ts = new TomSelect("#country-search", {
      create: false,
      sortField: { field: "text", direction: "asc" }
    });

    // Ascolta l'evento inviato dal componente Livewire
    Livewire.on('tour-saved', () => {
      ts.clear(); // Pulisce la tendina
    });
  }
});



document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('navbarNav');

    if (!menu) return;

    menu.addEventListener('show.bs.collapse', function () {
        menu.classList.remove('menu-animating');
        void menu.offsetWidth;
        menu.classList.add('menu-animating');
    });

    menu.addEventListener('hidden.bs.collapse', function () {
        menu.classList.remove('menu-animating');
    });

  function closeMenuOnScroll(event) {
    if (window.innerWidth >= 992) return;

    // Ignora lo scroll effettuato dentro il menu
    if (event.target instanceof Node && menu.contains(event.target)) {
        return;
    }

    if (
        menu.classList.contains('show') ||
        menu.classList.contains('collapsing')
    ) {
        bootstrap.Collapse.getOrCreateInstance(menu, {
            toggle: false
        }).hide();
    }
}

// Intercetta lo scroll anche quando avviene su elementi interni
document.addEventListener('scroll', closeMenuOnScroll, {
    passive: true,
    capture: true
});
});









window.productSearch = productSearch;
