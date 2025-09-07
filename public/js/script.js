// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Handle booking form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(bookingForm);
            const data = {
                name: formData.get('name'),
                seats: formData.get('seats')
            };
            
            try {
                const response = await fetch('/book-ticket', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('Ticket booking request received! We will contact you soon.');
                    bookingForm.reset();
                } else {
                    alert('Error booking ticket. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error booking ticket. Please try again.');
            }
        });
    }
    
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            };
            
            try {
                const response = await fetch('/send-message', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('Message sent successfully! We will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('Error sending message. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error sending message. Please try again.');
            }
        });
    }
    
    // Handle "Book Tickets" buttons in movie cards
    const bookTicketButtons = document.querySelectorAll('.btn-yellow');
    bookTicketButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Scroll to booking form
            const bookingForm = document.querySelector('.booking-card');
            if (bookingForm) {
                bookingForm.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Handle "Enjoy your movie experience" button
    const enjoyButton = document.querySelector('.btn-gradient');
    if (enjoyButton) {
        enjoyButton.addEventListener('click', function() {
            alert('Thank you for choosing our movie ticket booking service! Enjoy your movie! 🎬');
        });
    }
    
    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only handle smooth scrolling for same-page links
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Add loading animation to forms
    function showLoading(button) {
        const originalText = button.textContent;
        button.textContent = 'Loading...';
        button.disabled = true;
        
        return function hideLoading() {
            button.textContent = originalText;
            button.disabled = false;
        };
    }
    
    // Enhanced form submission with loading states
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            const submitButton = this.querySelector('button[type="submit"]');
            const hideLoading = showLoading(submitButton);
            
            // Hide loading after 2 seconds (adjust based on your needs)
            setTimeout(hideLoading, 2000);
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const submitButton = this.querySelector('button[type="submit"]');
            const hideLoading = showLoading(submitButton);
            
            // Hide loading after 2 seconds (adjust based on your needs)
            setTimeout(hideLoading, 2000);
        });
    }
});