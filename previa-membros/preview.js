const $ = (selector) => document.querySelector(selector);
const login = $('#login');
const app = $('#app');
function showApp() { login.hidden = true; app.hidden = false; window.scrollTo(0, 0); }
function showLogin() { app.hidden = true; login.hidden = false; $('#sent-view').hidden = true; $('#login-form-view').hidden = false; window.scrollTo(0, 0); }
$('#login-form').addEventListener('submit', (event) => { event.preventDefault(); $('#email-display').textContent = $('#email').value; $('#login-form-view').hidden = true; $('#sent-view').hidden = false; });
$('#back-login').addEventListener('click', showLogin);
$('#preview-today').addEventListener('click', showApp);
$('#enter-demo').addEventListener('click', showApp);
$('#logout').addEventListener('click', showLogin);
$('#date').textContent = new Intl.DateTimeFormat('pt-BR', {weekday:'long', day:'numeric', month:'long'}).format(new Date());
document.querySelectorAll('[data-placeholder]').forEach((button) => button.addEventListener('click', () => { const message = $('#app-message'); message.textContent = `${button.dataset.placeholder}: tela prevista para a próxima etapa.`; message.hidden = false; message.scrollIntoView({behavior:'smooth', block:'nearest'}); }));
