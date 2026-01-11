// Form Handling for Consultation and Contact Forms
document.addEventListener('DOMContentLoaded', function() {
    // Consultation Form
    const consultationForm = document.getElementById('consultationForm');
    const successMessage = document.getElementById('successMessage');
    
    if (consultationForm) {
        consultationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Get form data
                const formData = {
                    name: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    date: document.getElementById('preferredDate').value,
                    time: document.getElementById('preferredTime').value,
                    message: document.getElementById('message').value,
                    timestamp: new Date().toISOString()
                };
                
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;
                
                // In a real application, this would send data to a server
                setTimeout(() => {
                    // Show success message
                    successMessage.style.display = 'block';
                    successMessage.classList.add('fade-in');
                    
                    // Reset form
                    consultationForm.reset();
                    
                    // Restore button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);
                    
                    // Save to localStorage for demonstration
                    try {
                        const existingData = JSON.parse(localStorage.getItem('expeditionera_submissions') || '[]');
                        existingData.push(formData);
                        localStorage.setItem('expeditionera_submissions', JSON.stringify(existingData));
                    } catch (error) {
                        console.log('LocalStorage not available');
                    }
                    
                }, 1500);
            }
        });
        
        // Set minimum date to today
        const dateInput = document.getElementById('preferredDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Get form data
                const formData = {
                    name: document.getElementById('contactName').value,
                    email: document.getElementById('contactEmail').value,
                    subject: document.getElementById('contactSubject').value,
                    message: document.getElementById('contactMessage').value,
                    timestamp: new Date().toISOString()
                };
                
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    // Show success message
                    contactSuccess.style.display = 'block';
                    contactSuccess.classList.add('fade-in');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Restore button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        contactSuccess.style.display = 'none';
                    }, 5000);
                    
                    // Save to localStorage for demonstration
                    try {
                        const existingData = JSON.parse(localStorage.getItem('expeditionera_contacts') || '[]');
                        existingData.push(formData);
                        localStorage.setItem('expeditionera_contacts', JSON.stringify(existingData));
                    } catch (error) {
                        console.log('LocalStorage not available');
                    }
                    
                }, 1500);
            }
        });
    }
    
    // Real-time validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(this.value.trim())) {
                    this.classList.add('error');
                    this.style.borderColor = 'var(--accent-color)';
                    
                    // Create or show error message
                    let errorMsg = this.nextElementSibling;
                    if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        this.parentNode.insertBefore(errorMsg, this.nextSibling);
                    }
                    errorMsg.textContent = 'Please enter a valid email address';
                    errorMsg.style.display = 'block';
                } else {
                    this.classList.remove('error');
                    this.style.borderColor = '';
                    const errorMsg = this.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-message')) {
                        errorMsg.style.display = 'none';
                    }
                }
            }
        });
    });
    
    // Character counter for message fields
    const messageFields = document.querySelectorAll('textarea');
    messageFields.forEach(textarea => {
        const charCount = document.createElement('div');
        charCount.className = 'char-count';
        charCount.style.fontSize = '0.9rem';
        charCount.style.color = 'var(--text-secondary)';
        charCount.style.textAlign = 'right';
        charCount.style.marginTop = '5px';
        textarea.parentNode.appendChild(charCount);
        
        function updateCharCount() {
            const currentLength = textarea.value.length;
            charCount.textContent = `${currentLength} characters`;
            
            if (currentLength > 500) {
                charCount.style.color = 'var(--accent-color)';
            } else if (currentLength > 300) {
                charCount.style.color = 'var(--warning-color)';
            } else {
                charCount.style.color = 'var(--text-secondary)';
            }
        }
        
        textarea.addEventListener('input', updateCharCount);
        updateCharCount(); // Initial count
    });
});

// Enhanced validation function
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        // Remove previous error styles
        field.classList.remove('error');
        const parent = field.parentElement;
        const existingError = parent.querySelector('.error-message');
        if (existingError) {
            existingError.style.display = 'none';
        }
        
        // Check validation
        if (!field.value.trim()) {
            isValid = false;
            showError(field, 'This field is required');
        } else if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value.trim())) {
                isValid = false;
                showError(field, 'Please enter a valid email address');
            }
        } else if (field.type === 'date') {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                showError(field, 'Please select a future date');
            }
        }
        
        // Real-time validation
        field.addEventListener('input', function() {
            if (this.value.trim()) {
                this.classList.remove('error');
                this.style.borderColor = '';
                const parent = this.parentElement;
                const errorMsg = parent.querySelector('.error-message');
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                }
            }
        });
    });
    
    return isValid;
}

function showError(field, message) {
    field.classList.add('error');
    field.style.borderColor = 'var(--accent-color)';
    
    let errorMsg = field.nextElementSibling;
    if (!errorMsg || !errorMsg.classList.contains('error-message')) {
        errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.style.color = 'var(--accent-color)';
        errorMsg.style.fontSize = '0.9rem';
        errorMsg.style.marginTop = '5px';
        field.parentNode.insertBefore(errorMsg, field.nextSibling);
    }
    
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}