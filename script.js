const emailForm = document.getElementById('notify-form');
const emailInput = document.getElementById('email');
const errorNoti = document.getElementById('error-noti');

function clicksubmit() {
  emailForm.addEventListener('submit', (e) => {
    e.preventDefault();

    errorNoti.hidden = true;
    errorNoti.classList.remove('error-display');
    errorNoti.classList.remove('success-display');

    let emailInputValue = emailInput.value.trim();
    let emailType = emailInput.validity.typeMismatch;

    if (emailInputValue === '' || emailType) {
      errorNoti.textContent = 'Please enter a valid email address';
      errorNoti.hidden = false;
      errorNoti.classList.add('error-display');
    }

    let formValid = emailInput.checkValidity();

    if (formValid === true && emailInputValue !== '' && emailType === false) {
      errorNoti.hidden = false;
      errorNoti.textContent = 'Valid email address';
      errorNoti.classList.add('success-display');
    }
  });

  emailInput.addEventListener('input', () => {
    errorNoti.hidden = true;
    errorNoti.classList.remove('error-display');
    errorNoti.classList.remove('success-display');
  });
}

if (emailForm !== null && errorNoti !== null && emailInput !== null) {
  clicksubmit();
}
