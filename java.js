document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('form-contacto');
    const responseMessage = document.getElementById('form-response');
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    let currentIndex = 0;
    let carouselInterval;

    const moveToSlide = (track, targetSlide) => {
        track.style.transform = `translateX(-${targetSlide.style.left})`;
        slides.forEach(slide => slide.classList.remove('current-slide'));
        targetSlide.classList.add('current-slide');
    };

    const moveToNext = () => {
        const nextIndex = (currentIndex + 1) % slides.length;
        const targetSlide = slides[nextIndex];
        moveToSlide(carouselTrack, targetSlide);
        currentIndex = nextIndex;
    };

    const startAutoPlay = () => {
        carouselInterval = setInterval(moveToNext, 2500);
    };

    const stopAutoPlay = () => {
        clearInterval(carouselInterval);
    };

    if (carouselTrack && slides.length > 0) {
        slides.forEach((slide, index) => {
            slide.style.left = `${100 * index}%`;
        });

        carouselTrack.parentElement.addEventListener('mouseenter', stopAutoPlay);
        carouselTrack.parentElement.addEventListener('mouseleave', startAutoPlay);

        startAutoPlay();
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevenir el envío tradicional de HTML

            // Captura de datos (por si deseas conectarlo a una API)
            const formData = {
                nombre: document.getElementById('nombre').value,
                correo: document.getElementById('correo').value,
                telefono: document.getElementById('telefono').value,
                preparatoria: document.getElementById('preparatoria') ? document.getElementById('preparatoria').value : '',
                mensaje: document.getElementById('mensaje').value
            };

            console.log('Datos listos para enviar:', formData);

            // Simulación de respuesta de backend exitosa
            responseMessage.textContent = `¡Gracias por tu interés, ${formData.nombre}! Hemos recibido tu solicitud. Pronto nos comunicaremos contigo al correo ${formData.correo}.`;
            responseMessage.className = 'hidden-message success';

            // Limpiar el formulario
            contactForm.reset();
        });
    }
});
