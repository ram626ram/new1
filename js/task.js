const text = document.querySelector('.test-text');

text.innerHTML = 'Привет, <b>мир!</b> Меня зовут <i>Михаил</i>.';
text.style.background = 'lightblue';
text.style.color = 'blue';
text.style.border = '2px solid blue';

const email = document.getElementById('email');
email.value = 'mail@mail.ru';
email.setAttribute('disabled', 'disabled');

const remember = document.getElementById('remember');
remember.checked = true;
    
const btn = document.getElementById('btn');
btn.textContent = 'Войти';

const linkContainer = document.getElementById('link-container');

const link = document.createElement('a');
link.textContent = 'ссылка на сайт';
link.setAttribute('href', 'https://midis.ru/');
link.setAttribute('target', '_blank');
link.classList.add('site-link');

linkContainer.append(link);

const start = document.getElementById('start');
const ball = document.getElementById('ball');

start.addEventListener('click', function () {
    ball.classList.add('move-ball');
});