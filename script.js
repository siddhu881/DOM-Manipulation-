document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', (event) => {
        
        event.preventDefault();

        let errors = [];

        
        if (name.value.trim() === '') {
            errors.push('Name is required');
        }

        if (email.value.trim() === '') {
            errors.push('Email is required');
        }

        if (message.value.trim() === '') {
            errors.push('Message is required');
        }

        
        if (email.value.trim() !== '' && !isValidEmail(email.value)) {
            errors.push('Please enter a valid email address');
        }

        
        if (errors.length > 0) {
            errorMessage.innerText = errors.join(', ');
        } else {
            errorMessage.innerText = '';
            alert('Form submitted successfully!');
            
            form.reset();
        }
    });

   
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});