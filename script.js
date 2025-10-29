document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links

    document.querySelectorAll('nav a').forEach(anchor => {

        anchor.addEventListener('click', function (e) {

            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({

                behavior: 'smooth'

            });

        });

    });

    // You can add more interactive JavaScript here, e.g.,

    // - Form submission handling (requires a backend or a service like Formspree)

    // - Dynamic content loading

    // - Animations

});