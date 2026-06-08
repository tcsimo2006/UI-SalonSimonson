let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll <= header.offsetHeight) {
        header.classList.remove('hide');
    } else if (currentScroll > lastScroll) {
        header.classList.add('hide');
    } else {
        header.classList.remove('hide');
    }

    lastScroll = currentScroll;
});

const btncontact = document.querySelector('#btnContact');
const divcontact = document.querySelector('.contactUs');
btncontact.addEventListener('click', () => {
    divcontact.scrollIntoView({ behavior: 'smooth' });
})

window.addEventListener('load', () => {
    const hash = window.location.hash
    if (hash) {
        divcontact.scrollIntoView({ behavior: 'smooth' });
    }
})

const btnSend = document.querySelector(".submitBtn");
btnSend.addEventListener('click', () => {
    alert('Message Sent Succesfully!');
});