const nav = document.querySelector('.site-nav');
const toggle = document.querySelector('.nav-toggle');

if (nav && toggle) {
    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
    });
}

const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Teşekkürler! Mesajınız iletildi.');
        form.reset();
    });
}
