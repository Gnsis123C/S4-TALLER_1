// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// Add fade-in animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Elementos de error
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Campos del formulario
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    // Expresión regular para validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Expresión regular para detectar números en el nombre
    const numberRegex = /\d/;

    // Función para validar nombre
    function validateName() {
        const nameValue = nameInput.value.trim();

        if (nameValue === '') {
            showError(nameInput, nameError, 'El nombre es obligatorio');
            return false;
        }

        if (numberRegex.test(nameValue)) {
            showError(nameInput, nameError, 'El nombre no puede contener números');
            return false;
        }

        showSuccess(nameInput, nameError);
        return true;
    }

    // Función para validar email
    function validateEmail() {
        const emailValue = emailInput.value.trim();

        if (emailValue === '') {
            showError(emailInput, emailError, 'El email es obligatorio');
            return false;
        }

        if (!emailRegex.test(emailValue)) {
            showError(emailInput, emailError, 'Por favor, introduce un email válido');
            return false;
        }

        showSuccess(emailInput, emailError);
        return true;
    }

    // Función para validar asunto
    function validateSubject() {
        const subjectValue = subjectInput.value.trim();

        if (subjectValue === '') {
            showError(subjectInput, subjectError, 'El asunto es obligatorio');
            return false;
        }

        showSuccess(subjectInput, subjectError);
        return true;
    }

    // Función para validar mensaje
    function validateMessage() {
        const messageValue = messageInput.value.trim();

        if (messageValue === '') {
            showError(messageInput, messageError, 'El mensaje es obligatorio');
            return false;
        }

        showSuccess(messageInput, messageError);
        return true;
    }

    // Función para mostrar error
    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        input.classList.add('input-error');
        input.classList.remove('input-success');
    }

    // Función para mostrar éxito
    function showSuccess(input, errorElement) {
        errorElement.style.display = 'none';
        input.classList.remove('input-error');
        input.classList.add('input-success');
    }

    // Event listeners para validación en tiempo real
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function () {
        if (nameInput.value.trim() !== '') {
            showSuccess(nameInput, nameError);
        }
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function () {
        if (emailInput.value.trim() !== '') {
            showSuccess(emailInput, emailError);
        }
    });

    subjectInput.addEventListener('blur', validateSubject);
    subjectInput.addEventListener('input', function () {
        if (subjectInput.value.trim() !== '') {
            showSuccess(subjectInput, subjectError);
        }
    });

    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', function () {
        if (messageInput.value.trim() !== '') {
            showSuccess(messageInput, messageError);
        }
    });

    // Manejar el envío del formulario
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Validar todos los campos
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        // Si todos los campos son válidos
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Aquí normalmente se enviarían los datos a un servidor
            // Simulamos el envío con un retraso de 1 segundo

            // Ocultar formulario y mostrar mensaje de éxito
            form.style.display = 'none';
            successMessage.style.display = 'block';

            // Opcional: resetear el formulario después de 3 segundos
            setTimeout(function () {
                form.reset();
                // Remover clases de éxito
                const inputs = form.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.classList.remove('input-success');
                });
                // Mostrar formulario de nuevo y ocultar mensaje
                form.style.display = 'block';
                successMessage.style.display = 'none';
            }, 3000);
        }
    });
});