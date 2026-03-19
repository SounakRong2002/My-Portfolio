// Smooth scrolling for navigation links
console.log('Script loaded successfully!');
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar height
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Active navigation highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Add active class styles
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #3498db;
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    console.log('Contact form initialized');
    
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!contactForm) {
        console.error('Contact form not found!');
        return;
    }
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get and validate form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Client-side validation
        if (!name || !email || !subject || !message) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please fill in all fields';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please enter a valid email address';
            return;
        }
        
        const formData = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        const submitBtn = document.querySelector('.submit-btn');
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
  const response = await fetch('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const result = await response.json();

  if (response.ok) {
    formMessage.className = 'form-message success';
    formMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
    document.getElementById('contactForm').reset();
  } else {
    throw new Error(result.message || 'Failed to send message');
  }
} catch (error) {
  formMessage.className = 'form-message error';
  formMessage.textContent = error.message;

            
            // Provide more specific error messages
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                formMessage.textContent = 'Network error: Please make sure the server is running on port 3000. If you\'re using Live Server, the contact form should now work.';
            } else if (error.message.includes('Failed to fetch')) {
                formMessage.textContent = 'Connection failed: Please check your internet connection and ensure the backend server is running.';
            } else if (error.message.includes('CORS')) {
                formMessage.textContent = 'CORS error: The request was blocked. Please ensure you\'re accessing the site correctly.';
            } else {
                formMessage.textContent = 'Failed to send message. Please try again later.';
            }
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
});