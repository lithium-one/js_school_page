document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');

    let currentIndex = 0;
    const totalItems = carouselItems.length;

    function updateCarousel() {
        carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });
    let autoSlideInterval = setInterval(nextSlide, 5000);

    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    });

    const modalOverlay = document.getElementById('modal-overlay');
    const learnMoreBtn = document.getElementById('learn-more-btn');
    const closeModalBtn = document.querySelector('.close-modal');

    learnMoreBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    function closeModal() {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeModalBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
            closeModal();
        }
    });

    const bookingForm = document.getElementById('booking-form');
    const submitBtn = document.getElementById('submit-btn');

    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const birthYearInput = document.getElementById('birth-year');
    const phoneInput = document.getElementById('phone');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const birthYearError = document.getElementById('birth-year-error');
    const phoneError = document.getElementById('phone-error');

    const phoneRegex = /^\d{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    function validatePhone() {
        const phoneValue = phoneInput.value.trim();
        const isValid = phoneRegex.test(phoneValue);

        if (!isValid && phoneValue !== '') {
            phoneInput.classList.add('error');
            phoneError.style.display = 'block';
            return false;
        } else {
            phoneInput.classList.remove('error');
            phoneError.style.display = 'none';
            return true;
        }
    }
    function validateBirthYear() {
        const birthYearValue = birthYearInput.value.trim();
        const currentYear = new Date().getFullYear();

        if (birthYearValue.length !== 4 ||
            birthYearValue < 1900 ||
            birthYearValue > currentYear) {

            if (birthYearValue !== '') {
                birthYearInput.classList.add('error');
                birthYearError.style.display = 'block';
                return false;
            }
        } else {
            birthYearInput.classList.remove('error');
            birthYearError.style.display = 'none';
            return true;
        }

        return true;
    }
    function validateEmail() {
        const emailValue = emailInput.value.trim();
        const isValid = emailRegex.test(emailValue);

        if (!isValid && emailValue !== '') {
            emailInput.classList.add('error');
            emailError.style.display = 'block';
            return false;
        } else {
            emailInput.classList.remove('error');
            emailError.style.display = 'none';
            return true;
        }
    }

    function validateName() {
        const nameValue = fullNameInput.value.trim();

        if (nameValue === '') {
            fullNameInput.classList.add('error');
            nameError.style.display = 'block';
            return false;
        } else {
            fullNameInput.classList.remove('error');
            nameError.style.display = 'none';
            return true;
        }
    }

    phoneInput.addEventListener('input', validatePhone);
    birthYearInput.addEventListener('input', validateBirthYear);
    emailInput.addEventListener('input', validateEmail);
    fullNameInput.addEventListener('input', validateName);

    function saveFormData() {
        const formData = {
            fullName: fullNameInput.value,
            email: emailInput.value,
            birthYear: birthYearInput.value,
            phone: phoneInput.value,
            from: document.getElementById('from').value,
            to: document.getElementById('to').value,
            departureDate: document.getElementById('departure-date').value,
            passengers: document.getElementById('passengers').value
        };

        localStorage.setItem('bookingFormData', JSON.stringify(formData));
    }

    function loadFormData() {
        const savedData = localStorage.getItem('bookingFormData');

        if (savedData) {
            const formData = JSON.parse(savedData);

            fullNameInput.value = formData.fullName || '';
            emailInput.value = formData.email || '';
            birthYearInput.value = formData.birthYear || '';
            phoneInput.value = formData.phone || '';
            document.getElementById('from').value = formData.from || '';
            document.getElementById('to').value = formData.to || '';
            document.getElementById('departure-date').value = formData.departureDate || '';
            document.getElementById('passengers').value = formData.passengers || '1';

            validateName();
            validateEmail();
            validateBirthYear();
            validatePhone();
        }
    }

    const formInputs = bookingForm.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('input', saveFormData);
        input.addEventListener('change', saveFormData);
    });
    loadFormData();
    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault(); //чтобы не ломалось ничего, пусть страничка не перезагружается постоянно

        const isFormValid = validateName() && validateEmail() && validateBirthYear() && validatePhone();

        if (!isFormValid) {
            alert('Пожалуйста, заполните все обязательные поля корректно');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        try {
            const formData = {
                fullName: fullNameInput.value,
                email: emailInput.value,
                birthYear: birthYearInput.value,
                phone: phoneInput.value,
                from: document.getElementById('from').value,
                to: document.getElementById('to').value,
                departureDate: document.getElementById('departure-date').value,
                passengers: document.getElementById('passengers').value,
                timestamp: new Date().toISOString()
            };

            const response = await fetch('https://www.example012312321test.com/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            if (response.status !== 200) {
                new Error('Ошибка сервера');
            }

        } catch (error) {
            console.error('Ошибка при отправке формы:', error);
            alert('Произошла ошибка при отправке данных');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Забронировать билет';
        }
    });

    window.addEventListener('beforeunload', saveFormData);

    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});