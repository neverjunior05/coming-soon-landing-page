// ========================================
// Countdown Timer Logic
// ========================================

/**
 * Set the launch date for the countdown
 * Format: Year, Month (0-indexed), Day, Hour, Minute, Second
 * Example: December 31, 2024, 00:00:00
 */
const launchDate = new Date(2024, 11, 31, 0, 0, 0).getTime();

/**
 * Main countdown function
 * Calculates the remaining time and updates the DOM
 */
function updateCountdown() {
    // Get current date and time
    const now = new Date().getTime();
    
    // Calculate the difference between launch date and now
    const timeRemaining = launchDate - now;

    // If countdown is finished (time remaining is negative or zero)
    if (timeRemaining <= 0) {
        // Set all countdown values to 0
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        
        // Clear the interval to stop the countdown
        clearInterval(countdownInterval);
        return;
    }

    // Calculate days, hours, minutes, and seconds
    // 1 day = 24 hours x 60 minutes x 60 seconds x 1000 milliseconds
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    
    // Get remaining hours after removing complete days
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    // Get remaining minutes after removing complete hours
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    
    // Get remaining seconds after removing complete minutes
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Update the DOM with calculated values
    // Using padStart to ensure two-digit format (e.g., "05" instead of "5")
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Run updateCountdown every 1000 milliseconds (1 second)
// This creates the "live" countdown effect
const countdownInterval = setInterval(updateCountdown, 1000);

// Run once immediately to avoid initial delay
updateCountdown();

// ========================================
// Email Form Validation Logic
// ========================================

/**
 * Get references to the form elements
 */
const signupForm = document.getElementById('signup-form');
const emailInput = document.getElementById('email-input');
const formMessage = document.getElementById('form-message');

/**
 * Form submit event handler
 * Validates the email and shows appropriate message
 */
signupForm.addEventListener('submit', function(event) {
    // Prevent the form from actually submitting (no backend)
    event.preventDefault();

    // Get the email value from the input field
    const email = emailInput.value.trim();

    // Remove any existing message classes
    formMessage.classList.remove('success', 'error');

    // Validate the email
    // Check if email is empty
    if (email === '') {
        formMessage.textContent = 'Please enter your email address.';
        formMessage.classList.add('error');
        return;
    }

    // Check if email format is valid using simple validation
    // Must contain @ and a dot after @
    if (!email.includes('@') || !email.includes('.', email.indexOf('@'))) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.classList.add('error');
        return;
    }

    // If we reach here, the email is valid
    // Show success message
    formMessage.textContent = "Thank you! You've been added to our waitlist.";
    formMessage.classList.add('success');

    // Clear the input field
    emailInput.value = '';
});

// ========================================
// Additional Enhancements
// ========================================

/**
 * Optional: Add keyboard support for form submission
 * Pressing Enter while focused on input triggers form submit
 */
emailInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        signupForm.dispatchEvent(new Event('submit'));
    }
});