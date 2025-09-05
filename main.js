document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            question.classList.toggle('active');
            answer.classList.toggle('active');

            if (answer.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });

    // Testimonial Carousel functionality
    const carousel = document.querySelector('.testimonial-carousel');
    const prevButton = document.querySelector('.carousel-prev');
    const nextButton = document.querySelector('.carousel-next');

    if (carousel && prevButton && nextButton) {
        prevButton.addEventListener('click', () => {
            carousel.scrollBy({
                left: -carousel.offsetWidth, // Scroll by the width of the carousel
                behavior: 'smooth'
            });
        });

        nextButton.addEventListener('click', () => {
            carousel.scrollBy({
                left: carousel.offsetWidth, // Scroll by the width of the carousel
                behavior: 'smooth'
            });
        });

        // Optional: Auto-scroll functionality
        // let scrollInterval = setInterval(() => {
        //     if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth) {
        //         carousel.scrollLeft = 0; // Loop back to start
        //     } else {
        //         carousel.scrollBy({ left: carousel.offsetWidth, behavior: 'smooth' });
        //     }
        // }, 5000); // Change slide every 5 seconds

        // // Pause auto-scroll on hover
        // carousel.addEventListener('mouseenter', () => clearInterval(scrollInterval));
        // carousel.addEventListener('mouseleave', () => {
        //     scrollInterval = setInterval(() => {
        //         if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth) {
        //             carousel.scrollLeft = 0;
        //         } else {
        //             carousel.scrollBy({ left: carousel.offsetWidth, behavior: 'smooth' });
        //         }
        //     }, 5000);
        // });
    }
});