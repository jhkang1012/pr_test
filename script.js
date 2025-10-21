// ==============================
// Smooth Scroll to Contact Section
// ==============================
document.getElementById('ctaButton').addEventListener('click', function() {
    const contactSection = document.getElementById('contactSection');
    contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
});

// ==============================
// Form Validation & Submission
// ==============================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Error message elements
const nameError = document.getElementById('nameError');
const phoneError = document.getElementById('phoneError');

// Validation functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validatePhone(phone) {
    // Korean phone number format validation (010-1234-5678 or 01012345678)
    const phoneRegex = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Real-time validation
nameInput.addEventListener('blur', function() {
    if (!validateName(nameInput.value)) {
        nameInput.classList.add('error');
        nameError.textContent = '성함 및 소속을 입력해주세요 (최소 2자 이상)';
        nameError.classList.add('visible');
    } else {
        nameInput.classList.remove('error');
        nameError.classList.remove('visible');
    }
});

phoneInput.addEventListener('blur', function() {
    if (!validatePhone(phoneInput.value)) {
        phoneInput.classList.add('error');
        phoneError.textContent = '올바른 전화번호 형식을 입력해주세요 (예: 010-1234-5678)';
        phoneError.classList.add('visible');
    } else {
        phoneInput.classList.remove('error');
        phoneError.classList.remove('visible');
    }
});

// Clear error on input
nameInput.addEventListener('input', function() {
    if (nameInput.classList.contains('error')) {
        nameInput.classList.remove('error');
        nameError.classList.remove('visible');
    }
});

phoneInput.addEventListener('input', function() {
    if (phoneInput.classList.contains('error')) {
        phoneInput.classList.remove('error');
        phoneError.classList.remove('visible');
    }
});

// Form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset all errors
    nameInput.classList.remove('error');
    phoneInput.classList.remove('error');
    nameError.classList.remove('visible');
    phoneError.classList.remove('visible');
    
    let isValid = true;
    
    // Validate name
    if (!validateName(nameInput.value)) {
        nameInput.classList.add('error');
        nameError.textContent = '성함 및 소속을 입력해주세요 (최소 2자 이상)';
        nameError.classList.add('visible');
        isValid = false;
    }
    
    // Validate phone
    if (!validatePhone(phoneInput.value)) {
        phoneInput.classList.add('error');
        phoneError.textContent = '올바른 전화번호 형식을 입력해주세요 (예: 010-1234-5678)';
        phoneError.classList.add('visible');
        isValid = false;
    }
    
    // If validation passes
    if (isValid) {
        // Get form data
        const formData = {
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            message: messageInput.value.trim()
        };
        
        // Log form data (in production, this would be sent to a server)
        console.log('Form submitted successfully:', formData);
        
        // Hide form and show success message
        contactForm.style.display = 'none';
        successMessage.classList.add('visible');
        
        // Scroll to success message
        successMessage.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
        
        // Reset form (optional - for when user wants to submit again)
        setTimeout(function() {
            contactForm.reset();
        }, 1000);
    } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
            firstError.focus();
        }
    }
});

// ==============================
// Intersection Observer for Animations
// ==============================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all topic sections
document.querySelectorAll('.topic-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// ==============================
// Phone Number Auto-formatting
// ==============================
phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/[^0-9]/g, '');
    let formattedValue = '';
    
    if (value.length <= 3) {
        formattedValue = value;
    } else if (value.length <= 7) {
        formattedValue = value.slice(0, 3) + '-' + value.slice(3);
    } else if (value.length <= 11) {
        formattedValue = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7);
    } else {
        formattedValue = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7, 11);
    }
    
    e.target.value = formattedValue;
});

