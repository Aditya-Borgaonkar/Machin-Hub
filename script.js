let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function changeSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function autoSlide() {
    let next = (currentSlide + 1) % slides.length;
    changeSlide(next);
}

setInterval(autoSlide, 4000);

function toggleDetails(id, btn) {
    const details = document.getElementById(id);
    const allDetails = document.querySelectorAll('.details');
    const allButtons = document.querySelectorAll('.toggle-btn');

    allDetails.forEach(detail => {
        if (detail.id !== id && detail.classList.contains('active')) {
            detail.classList.remove('active');
        }
    });

    allButtons.forEach(button => {
        if (button !== btn && button.classList.contains('active')) {
            button.classList.remove('active');
        }
    });

    details.classList.toggle('active');
    btn.classList.toggle('active');
}

function signup(type) {
    const messages = {
        supplier: 'Supplier Sign Up - List your machines and start earning',
        customer: 'Customer Sign Up - Find and rent equipment',
        both: 'Sign up for both Supplier and Customer access'
    };
    alert(messages[type] + '\n\nComing soon!');
}

function openWhatsApp() {
    const phoneNumber = '919373761594';
    const message = encodeURIComponent('Welcome to Machine Hub! How can we help you?');
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
}