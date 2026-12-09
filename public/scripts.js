/* =========================================================
   Harborview Web & Maker Club - Vanilla JavaScript
   Pages 262-263: querySelector, addEventListener, classList
   ========================================================= */

/* Mobile Navigation Drawer Toggle (.nav-list-opened) */
const menuToggleBtn = document.querySelector('#menu-toggle');
const menuCloseBtn = document.querySelector('#menu-close');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-list a');

if (menuToggleBtn && navList) {
  menuToggleBtn.addEventListener('click', function () {
    if (navList.classList.contains('nav-list-opened')) {
      navList.classList.remove('nav-list-opened');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      navList.classList.add('nav-list-opened');
      menuToggleBtn.setAttribute('aria-expanded', 'true');
    }
  });
}

if (menuCloseBtn && navList && menuToggleBtn) {
  menuCloseBtn.addEventListener('click', function () {
    navList.classList.remove('nav-list-opened');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
  });
}

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener('click', function () {
    if (navList) {
      navList.classList.remove('nav-list-opened');
    }
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* Range Slider Live Readout */
const experienceRange = document.querySelector('#experience-range');
const rangeValueDisplay = document.querySelector('#range-value');

if (experienceRange && rangeValueDisplay) {
  experienceRange.addEventListener('input', function () {
    rangeValueDisplay.textContent = experienceRange.value;
  });
}

/* Registration Form Completion Progress & Submission */
const regForm = document.querySelector('#club-registration-form');
const progressBar = document.querySelector('#form-progress');
const progressText = document.querySelector('#progress-text');
const formStatus = document.querySelector('#form-status');

function updateFormProgress() {
  if (!regForm || !progressBar || !progressText) {
    return;
  }

  const requiredSelectors = [
    '#full-name',
    '#member-email',
    '#member-password',
    '#member-age',
    '#start-date',
    '#workshop-track',
    '#agree-rules'
  ];

  let completed = 0;
  for (let i = 0; i < requiredSelectors.length; i++) {
    const field = document.querySelector(requiredSelectors[i]);
    if (!field) {
      continue;
    }
    if (field.type === 'checkbox') {
      if (field.checked) {
        completed++;
      }
    } else if (field.value.trim() !== '' && field.checkValidity()) {
      completed++;
    }
  }

  const percent = Math.round((completed / requiredSelectors.length) * 100);
  progressBar.value = percent;
  progressText.textContent = percent + '%';
}

if (regForm) {
  regForm.addEventListener('input', updateFormProgress);
  regForm.addEventListener('change', updateFormProgress);

  regForm.addEventListener('reset', function () {
    if (rangeValueDisplay) {
      rangeValueDisplay.textContent = '5';
    }
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.classList.remove('status-success');
    }
    setTimeout(updateFormProgress, 10);
  });

  regForm.addEventListener('submit', function (event) {
    event.preventDefault();
    updateFormProgress();

    const nameInput = document.querySelector('#full-name');
    const trackSelect = document.querySelector('#workshop-track');
    const memberName = nameInput ? nameInput.value.trim() : 'Member';
    const selectedTrack =
      trackSelect && trackSelect.selectedIndex > 0
        ? trackSelect.options[trackSelect.selectedIndex].text
        : 'selected track';

    if (formStatus) {
      formStatus.textContent =
        'Thank you, ' +
        memberName +
        '! Your registration for ' +
        selectedTrack +
        ' has been recorded for Saturday check-in.';
      formStatus.classList.add('status-success');
    }
  });
}

/* Fixed Back-to-Top Button */
const backToTopBtn = document.querySelector('#back-to-top');

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
