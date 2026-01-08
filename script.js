document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const passwordError = document.getElementById('passwordError');

    form.addEventListener('submit', function(event) {
        // Reset error messages
        passwordError.textContent = '';
        password.style.borderColor = '#ccc';
        confirmPassword.style.borderColor = '#ccc';

        let isValid = true;

        // Validate Password Match
        if (password.value !== confirmPassword.value) {
            event.preventDefault(); // Stop form submission
            passwordError.textContent = 'Passwords do not match.';
            password.style.borderColor = '#dc3545';
            confirmPassword.style.borderColor = '#dc3545';
            isValid = false;
        }

        if (isValid) {
            // In a real application, you would send data to a server here.
            // For now, we will just alert success.
            event.preventDefault(); // Preventing default for demo purposes
            alert('Student Registration Successful!');
            console.log('Form Data Submitted');
            
            // Optional: Reset form
            // form.reset();
        }
    });

    // 3D Tilt Animation Logic
    const container = document.querySelector('.container');
    
    document.addEventListener('mousemove', (e) => {
        // Calculate rotation based on mouse position relative to the center of the screen
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        container.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
});
