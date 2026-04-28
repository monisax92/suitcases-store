export function initLoginModal() {
  const openBtn = document.querySelector('#login-btn');
  if (!openBtn) return;
  
  const modal =
  (document.querySelector('#login-modal') as HTMLElement) ||
  createLoginModal();

  // open modal on user-icon click
  openBtn.addEventListener('click', () => {
    modal.classList.add('is-active');
  });

  // close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('is-active');
    }
  });

  initTogglePasswordVisibility(modal);
  loginFormValidation(modal);
}

function createLoginModal(): HTMLElement {
  const modal = document.createElement('div');
  modal.id = 'login-modal';
  modal.className = 'modal';

  modal.innerHTML = `
    <div class="modal-content">
      <form class="login-form">

        <div class="form-group">
          <label for="email">Email address <span>*</span></label>
          <input id="email" type="email" />
        </div>

        <div class="form-group">
          <label for="password">Password <span>*</span></label>
          <div class="password-field">
            <input id="password" type="password" class="password-field__input" />

            <button type="button" class="password-field__toggle">
              <img src="/src/assets/icons/eye-icon.svg" alt="Show/hide">
            </button>
          </div>
        </div>

        <div class="login-form__row">
          <label class="checkbox remember-me-checkbox">
            <input id="remember-me" type="checkbox" />
            <span class="checkbox-box"></span>
            <span>Remember me</span>
          </label>
          <a href="#" class="login-form__forgot">
            Forgot Your Password?
          </a>
        </div>

        <button type="submit" class="btn">LOG IN</button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  return modal;
}

function initTogglePasswordVisibility(modal: Element) {
  const toggle = modal.querySelector<HTMLElement>(".password-field__toggle");
  const input = modal.querySelector<HTMLInputElement>("#password");
  
  toggle?.addEventListener("click", () => {
    if (!input) return;
    
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
  });
}

function loginFormValidation(modal: Element) {
  const form = modal.querySelector<HTMLFormElement>('form');
  const emailInput = modal.querySelector<HTMLInputElement>('#email');
  const passwordInput = modal.querySelector<HTMLInputElement>('#password');

  if (!form || !emailInput || !passwordInput) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // remove error styling while user edits
  emailInput.addEventListener('input', () => {
    emailInput.classList.remove('error');
  });

  passwordInput.addEventListener('input', () => {
    passwordInput.classList.remove('error');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    const isEmailValid = emailRegex.test(email);
    const isPasswordValid = password.length > 0;

    emailInput.classList.toggle('error', !isEmailValid);
    passwordInput.classList.toggle('error', !isPasswordValid);

    if (isEmailValid && isPasswordValid) {
      modal.classList.remove('is-active');
      form.reset();
    }
  });
}
