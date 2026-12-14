let button = document.getElementById('theme');

button.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});


const image = document.querySelector('.image-wrapper');
const about = document.querySelector('.about-text');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            image.classList.add('show');
            about.classList.add('show');
        } 
        else {
            image.classList.remove('show');
            about.classList.remove('show');
        }
    });
}, {
    threshold: 0.2
});
observer.observe(image);