document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = question.classList.contains('active');

            // Close all other FAQs (Optional, keeps layout clean)
            document.querySelectorAll('.faq-question').forEach(q => {
                if (q !== question) {
                    q.classList.remove('active');
                    q.nextElementSibling.style.maxHeight = '0';
                    q.nextElementSibling.classList.remove('active');
                }
            });

            // Toggle current
            question.classList.toggle('active', !isOpen);
            answer.classList.toggle('active', !isOpen);

            if (!isOpen) {
                // Use scrollHeight for accurate calculation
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
        // Calculate scroll amount based on item width + gap
        const getScrollAmount = () => {
            const firstItem = carousel.querySelector('.testimonial-item');
            if (!firstItem) return carousel.offsetWidth;
            const style = window.getComputedStyle(carousel);
            const gap = parseInt(style.gap) || 0;
            return firstItem.offsetWidth + gap;
        };

        prevButton.addEventListener('click', () => {
            carousel.scrollBy({
                left: -getScrollAmount(),
                behavior: 'smooth'
            });
        });

        nextButton.addEventListener('click', () => {
            carousel.scrollBy({
                left: getScrollAmount(),
                behavior: 'smooth'
            });
        });
    }
});
