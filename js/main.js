// Reserve link widths using their visible labels.
document.querySelectorAll('nav a, .footer > a').forEach(a => { a.dataset.label = a.textContent; const span = document.createElement("span"); span.textContent = a.textContent; a.replaceChildren(span); });
document.querySelectorAll('.project-back-link').forEach(link => {
  link.addEventListener('click', event => {
    if (!document.referrer) return;
    const previousPage = new URL(document.referrer);
    if (previousPage.origin !== location.origin) return;
    event.preventDefault();
    history.back();
  });
});
// Add your own image paths here when ready. Empty array disables the effect.
const images = [
  // 'assets/images/cursor/01.webp',
  // 'assets/images/cursor/02.webp',
];
const hero = document.querySelector('.hero');
const trail = document.querySelector('.trail');
if (hero && trail && images.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches) {
  const ready=[];
  images.forEach(src=>{const img=new Image();img.onload=()=>ready.push(src);img.src=src;});
  let last=null,index=0;
  hero.addEventListener('pointerleave',()=>{last=null;});
  hero.addEventListener('pointermove',e=>{
    if (!ready.length || e.pointerType==='touch') return;
    if(last && Math.hypot(e.clientX-last.x,e.clientY-last.y)<70)return;
    last={x:e.clientX,y:e.clientY};
    const rect=hero.getBoundingClientRect();
    const img=new Image();img.src=ready[index++%ready.length];img.alt='';
    img.style.left=`${e.clientX-rect.left}px`;img.style.top=`${e.clientY-rect.top}px`;
    img.addEventListener('animationend',()=>img.remove(),{once:true});
    trail.append(img);
  });
}

// Make the lower lines extend exactly to the right edge of the final "A" in "SOY ELISA".
const nameLine = document.querySelector('.name');
const lowerLines = document.querySelectorAll('.profession, .extra');
const alignLowerLines = () => {
  if (!nameLine || !nameLine.firstChild) return;
  const intro = nameLine.parentElement;
  const text = nameLine.textContent;
  const finalAIndex = text.indexOf('A');
  if (finalAIndex === -1) return;
  const range = document.createRange();
  range.setStart(nameLine.firstChild, 0);
  range.setEnd(nameLine.firstChild, finalAIndex + 1);
  const introRect = intro.getBoundingClientRect();
  const targetWidth = range.getBoundingClientRect().right - introRect.left;
  lowerLines.forEach(line => {
    line.style.width = `${targetWidth}px`;
  });
};
if (nameLine && lowerLines.length) {
  alignLowerLines();
  addEventListener('resize', alignLowerLines);
  if (document.fonts) document.fonts.ready.then(alignLowerLines);
}

const aboutCollage = document.querySelector('.about-collage');
if (aboutCollage) {
  let tappedImage = null;
  let tapTimer = null;

  aboutCollage.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;

    const hitArea = event.target.closest('.collage-hit-area');
    const image = hitArea
      ? aboutCollage.querySelector(`.collage-${hitArea.dataset.collageItem}`)
      : event.target.closest('.collage-item');

    if (!image || image.classList.contains('collage-box')) return;

    clearTimeout(tapTimer);
    tappedImage?.classList.remove('is-tapped');
    image.classList.remove('is-tapped');
    void image.offsetWidth;
    image.classList.add('is-tapped');
    tappedImage = image;
    tapTimer = setTimeout(() => {
      image.classList.remove('is-tapped');
      if (tappedImage === image) tappedImage = null;
      tapTimer = null;
    }, 350);
  });
}

// Aurevia image 7 lightbox
const aureviaButton = document.querySelector('.mesa-07-button');
const aureviaLightbox = document.querySelector('.aurevia-lightbox');
const aureviaClose = document.querySelector('.aurevia-lightbox-close');
const aureviaZoomImage = aureviaLightbox?.querySelector('.aurevia-lightbox-stage img');

if (aureviaButton && aureviaLightbox) {
  aureviaButton.addEventListener('click', () => {
    aureviaLightbox.showModal();
  });

  aureviaClose?.addEventListener('click', () => aureviaLightbox.close());

  aureviaZoomImage?.addEventListener('click', () => {
    aureviaZoomImage.classList.toggle('is-zoomed');
  });

  aureviaLightbox.addEventListener('click', event => {
    if (event.target === aureviaLightbox) aureviaLightbox.close();
  });

  aureviaLightbox.addEventListener('close', () => {
    aureviaZoomImage?.classList.remove('is-zoomed');
  });
}


// Lightboxes de las plantillas de proyectos
const projectLightboxButtons = document.querySelectorAll('.project-lightbox-button');
const projectLightbox = document.querySelector('.project-lightbox');
const projectLightboxClose = document.querySelector('.project-lightbox-close');
const projectZoomImage = projectLightbox?.querySelector('.project-lightbox-stage img');

if (projectLightboxButtons.length && projectLightbox) {
  projectLightboxButtons.forEach(button => {
    button.addEventListener('click', () => {
      const sourceImage = button.querySelector('img');
      if (!sourceImage || !projectZoomImage) return;
      projectZoomImage.src = sourceImage.currentSrc || sourceImage.src;
      projectZoomImage.alt = `${sourceImage.alt} ampliada`;
      projectLightbox.showModal();
    });
  });
  projectLightboxClose?.addEventListener('click', () => projectLightbox.close());
  projectZoomImage?.addEventListener('click', () => projectZoomImage.classList.toggle('is-zoomed'));
  projectLightbox.addEventListener('click', event => {
    if (event.target === projectLightbox) projectLightbox.close();
  });
  projectLightbox.addEventListener('close', () => projectZoomImage?.classList.remove('is-zoomed'));
}

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  const nameInput = contactForm.elements.namedItem('nombre');
  const emailInput = contactForm.elements.namedItem('email');
  const submitButton = contactForm.querySelector('.contact-submit');
  const status = contactForm.querySelector('.contact-form-status');
  const success = document.querySelector('.contact-success');
  const fields = [
    { input: nameInput, message: 'Introduce tu nombre.' },
    { input: emailInput, message: 'Introduce tu correo electrónico.' },
  ];

  const getFieldError = ({ input, message }) => {
    const value = input.value;
    if (!value.trim()) return message;
    if (input.name === 'email') {
      const validEmail = /^[^\s@]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(value);
      if (!input.validity.valid || !validEmail) return 'Introduce un correo electrónico válido.';
    }
    return '';
  };

  const updateField = (field, showError) => {
    const wrapper = field.input.closest('.contact-field');
    const error = wrapper.querySelector('.contact-field-error');
    const message = showError ? getFieldError(field) : '';
    const isComplete = !message && Boolean(field.input.value.trim());

    wrapper.classList.toggle('is-invalid', Boolean(message));
    wrapper.classList.toggle('is-filled', isComplete || field.input === document.activeElement);
    field.input.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    return !message;
  };

  fields.forEach(field => {
    field.input.addEventListener('focus', () => {
      const hasError = field.input.closest('.contact-field').classList.contains('is-invalid');
      updateField(field, hasError);
    });
    field.input.addEventListener('blur', () => updateField(field, true));
    field.input.addEventListener('input', () => {
      const shouldValidate = field.input.closest('.contact-field').classList.contains('is-invalid');
      updateField(field, shouldValidate);
    });
  });

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (contactForm.dataset.submitting === 'true') return;

    const valid = fields.map(field => updateField(field, true));
    if (valid.includes(false)) {
      fields[valid.indexOf(false)].input.focus();
      return;
    }

    contactForm.dataset.submitting = 'true';
    contactForm.setAttribute('aria-busy', 'true');
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando…';
    status.textContent = '';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Formspree respondió con estado ${response.status}.`);
      }

      contactForm.hidden = true;
      success.hidden = false;
      requestAnimationFrame(() => success.classList.add('is-visible'));
    } catch (error) {
      console.error('No se pudo enviar el formulario de contacto.', error);
      status.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo.';
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar';
      delete contactForm.dataset.submitting;
      contactForm.removeAttribute('aria-busy');
    }
  });
}

const privacyTrigger = document.querySelector('.privacy-trigger');
const privacyDialog = document.querySelector('.privacy-dialog');
const privacyClose = privacyDialog?.querySelector('.privacy-close');

if (privacyTrigger && privacyDialog && privacyClose) {
  let savedScrollY = 0;
  let returnFocus = null;
  let closeTimer = null;

  const closePrivacyDialog = () => {
    if (!privacyDialog.open || privacyDialog.classList.contains('is-closing')) return;

    privacyDialog.classList.remove('is-visible');
    privacyDialog.classList.add('is-closing');
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300;
    closeTimer = window.setTimeout(() => {
      if (privacyDialog.open) privacyDialog.close();
    }, delay);
  };

  privacyTrigger.addEventListener('click', event => {
    event.preventDefault();
    if (privacyDialog.open) return;

    savedScrollY = window.scrollY;
    returnFocus = event.currentTarget;
    document.documentElement.classList.add('privacy-open');
    document.body.classList.add('privacy-open');
    privacyDialog.showModal();
    requestAnimationFrame(() => privacyDialog.classList.add('is-visible'));
    privacyClose.focus({ preventScroll: true });
  });

  privacyClose.addEventListener('click', closePrivacyDialog);
  privacyDialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    closePrivacyDialog();
  });
  privacyDialog.addEventListener('cancel', event => {
    event.preventDefault();
    closePrivacyDialog();
  });
  privacyDialog.addEventListener('close', () => {
    window.clearTimeout(closeTimer);
    privacyDialog.classList.remove('is-visible', 'is-closing');
    document.documentElement.classList.remove('privacy-open');
    document.body.classList.remove('privacy-open');
    window.scrollTo(0, savedScrollY);
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  });
}
