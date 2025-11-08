// Switch top tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const panels = {
  login: document.getElementById('loginPanel'),
  signup: document.getElementById('signupPanel')
};
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.getAttribute('data-target');
    Object.values(panels).forEach(p => p.classList.add('d-none'));
    document.querySelector(target).classList.remove('d-none');
  });
});

// Stacked toggle wiring: input holder is next sibling of toggle
function wireLabelToggle(groupAttr){
  document.querySelectorAll(`.label-toggle[data-group="${groupAttr}"]`).forEach(toggle => {
    toggle.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        toggle.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.getAttribute('data-value');

        // input-holder is the next sibling of .label-toggle
        const holder = toggle.nextElementSibling;
        const pwdBlock = holder.querySelector('.password-input');
        const otpBlock = holder.querySelector('.otp-input');

        if (pwdBlock) pwdBlock.classList.toggle('d-none', mode !== 'password');
        if (otpBlock) otpBlock.classList.toggle('d-none', mode !== 'otp');

        // Flip required attributes on active field
        const pwd = holder.querySelector('input[type="password"]');
        const otp = holder.querySelector('input[placeholder*="OTP"]');
        if (pwd) pwd.required = (mode === 'password');
        if (otp) otp.required = (mode === 'otp');
      });
    });
  });
}

wireLabelToggle('loginMode');
wireLabelToggle('signupMode');

// Initialize default required states
document.addEventListener('DOMContentLoaded', () => {
  const loginPwd = document.getElementById('loginPassword');
  const loginOtp = document.getElementById('loginOtp');
  if (loginPwd) loginPwd.required = true;
  if (loginOtp) loginOtp.required = false;

  const signupPwd = document.getElementById('signupPassword');
  const signupOtp = document.getElementById('signupOtp');
  if (signupPwd) signupPwd.required = false;
  if (signupOtp) signupOtp.required = true;
});

// Show/hide password
document.querySelectorAll('[data-toggle="password"]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.getAttribute('data-target'));
    const isPwd = target.getAttribute('type') === 'password';
    target.setAttribute('type', isPwd ? 'text' : 'password');
    const icon = btn.querySelector('i');
    icon.classList.toggle('bi-eye');
    icon.classList.toggle('bi-eye-slash');
  });
});

// Functional reCAPTCHA (Sign Up only)
let captchaSignupId = null;

// Called by API when loaded (see index.html script tag)
function onRecaptchaApiLoad(){
  if (!window.grecaptcha) return;
  grecaptcha.ready(() => {
    try {
      // Google test site key for local/dev
      captchaSignupId = grecaptcha.render('captchaSignup', {
        sitekey: '6LcuAgYsAAAAAAd-F7zJ3CeVO5EoRY4EVVmOvCNT'
      });
    } catch (e) {
      console.warn('reCAPTCHA render failed:', e);
    }
  });
}

// Basic validation + captcha gating
function validateForm(form){
  if(!form.checkValidity()){
    form.classList.add('was-validated');
    return false;
  }
  return true;
}

document.getElementById('loginForm').addEventListener('submit', e=>{
  e.preventDefault();
  if(!validateForm(e.currentTarget)) return;
  alert('Login submitted (demo). Connect to your backend.');
});

document.getElementById('signupForm').addEventListener('submit', e=>{
  e.preventDefault();
  if(!validateForm(e.currentTarget)) return;
  const ok = window.grecaptcha && captchaSignupId !== null && grecaptcha.getResponse(captchaSignupId);
  if(!ok){
    alert('Please verify the captcha.');
    return;
  }
  alert('Register submitted (demo). Connect to your backend.');
  try { grecaptcha.reset(captchaSignupId); } catch {}
});