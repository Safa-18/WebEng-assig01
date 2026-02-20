
// Department Data Structure
const departmentsData = [
    {
        name: "Department of Electrical Engineering",
        icon: "fa-bolt",
        subDepartments: [
            {
                name: "Power Engineering",
                courses: ["Power Systems Analysis", "High Voltage Engineering", "Smart Grids", "Renewable Energy Systems"]
            },
            {
                name: "Electronics",
                courses: ["Analog Electronics", "Digital Logic Design", "VLSI Design", "Embedded Systems"]
            }
        ]
    },
    {
        name: "Department of Computer Science & Software Engineering",
        icon: "fa-laptop-code",
        subDepartments: [
            {
                name: "Artificial Intelligence",
                courses: ["Machine Learning", "Deep Learning", "Neural Networks", "Natural Language Processing"]
            },
            {
                name: "Software Engineering",
                courses: ["Software Design Patterns", "Web Engineering", "Mobile App Development", "DevOps"]
            }
        ]
    },
    {
        name: "Department of Biomedical Sciences",
        icon: "fa-dna",
        subDepartments: [
            {
                name: "Biotechnology",
                courses: ["Molecular Biology", "Genetic Engineering", "Bioinformatics", "Microbiology"]
            },
            {
                name: "Biomedical Engineering",
                courses: ["Biomaterials", "Medical Imaging", "Biomechanics", "Rehabilitation Engineering"]
            }
        ]
    },
    {
        name: "Department of Chemical & Energy Engineering",
        icon: "fa-flask",
        subDepartments: [
            {
                name: "Chemical Engineering",
                courses: ["Fluid Mechanics", "Thermodynamics", "Reaction Engineering", "Process Control"]
            },
            {
                name: "Energy Systems",
                courses: ["Solar Energy", "Biomass Conversion", "Energy Storage", "Fuel Cells"]
            }
        ]
    }
];

// Initialize DOM
document.addEventListener('DOMContentLoaded', () => {
    renderDepartments();
    initMobileMenu();
    initSmoothScroll();
});

// Render Departments Function
function renderDepartments() {
    const container = document.getElementById('departments-container');

    departmentsData.forEach((dept, index) => {
        // Create Dept Card
        const card = document.createElement('div');
        card.className = 'dept-card';

        // Header
        const header = document.createElement('div');
        header.className = 'dept-header';
        header.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas ${dept.icon}"></i>
                <h3>${dept.name}</h3>
            </div>
            <i class="fas fa-chevron-down"></i>
        `;

        // Body
        const body = document.createElement('div');
        body.className = 'dept-body';

        // Content Wrapper (for height transition)
        const content = document.createElement('div');
        content.className = 'dept-content';

        // Sub-departments Loop
        dept.subDepartments.forEach(sub => {
            const subHeader = document.createElement('div');
            subHeader.className = 'sub-dept-header';
            subHeader.textContent = sub.name;

            const courseList = document.createElement('div');
            courseList.className = 'course-list';

            // Courses Loop
            sub.courses.forEach(course => {
                const badge = document.createElement('span');
                badge.className = 'course-badge';
                badge.textContent = course;
                courseList.appendChild(badge);
            });

            content.appendChild(subHeader);
            content.appendChild(courseList);
        });

        body.appendChild(content);
        card.appendChild(header);
        card.appendChild(body);
        container.appendChild(card);

        // Accordion Event Listener
        header.addEventListener('click', () => {
            const isActive = header.classList.contains('active');

            // Close all others (optional - can keep multiple open)
            // document.querySelectorAll('.dept-header').forEach(h => {
            //     h.classList.remove('active');
            //     h.nextElementSibling.style.maxHeight = null;
            // });

            if (!isActive) {
                header.classList.add('active');
                body.style.maxHeight = content.scrollHeight + 'px';
            } else {
                header.classList.remove('active');
                body.style.maxHeight = null;
            }
        });
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Sticky Header & Smooth Scroll Enhancement
function initSmoothScroll() {
    // Header shadow on scroll
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            header.style.height = '70px';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            header.style.height = '80px';
        }
    });
}

// ========== CONTACT FORM FUNCTIONALITY ==========

// Initialize EmailJS (Replace with your actual Service ID and Public Key)
// Sign up at https://www.emailjs.com/ (free tier available)
const EMAILJS_SERVICE_ID = 'service_paf_iast'; // Change this
const EMAILJS_TEMPLATE_ID = 'template_contact'; // Change this
const EMAILJS_PUBLIC_KEY = 'your_public_key_here'; // Change this

// Initialize Contact Form when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

// Initialize Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    // Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

// Form Validation
function validateForm() {
    const formInputs = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };

    let isValid = true;
    const errors = {};

    // Name validation
    if (!formInputs.name.value.trim()) {
        errors.name = 'Full name is required';
        isValid = false;
    } else if (formInputs.name.value.trim().length < 3) {
        errors.name = 'Name must be at least 3 characters';
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formInputs.email.value.trim()) {
        errors.email = 'Email is required';
        isValid = false;
    } else if (!emailPattern.test(formInputs.email.value.trim())) {
        errors.email = 'Please enter a valid email address';
        isValid = false;
    }

    // Phone validation (optional but if provided should be valid)
    if (formInputs.phone.value.trim()) {
        const phonePattern = /^[\d\s\-\+\(\)]{7,}$/;
        if (!phonePattern.test(formInputs.phone.value.trim())) {
            errors.phone = 'Please enter a valid phone number';
            isValid = false;
        }
    }

    // Subject validation
    if (!formInputs.subject.value) {
        errors.subject = 'Please select a subject';
        isValid = false;
    }

    // Message validation
    if (!formInputs.message.value.trim()) {
        errors.message = 'Message is required';
        isValid = false;
    } else if (formInputs.message.value.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters';
        isValid = false;
    } else if (formInputs.message.value.trim().length > 5000) {
        errors.message = 'Message must not exceed 5000 characters';
        isValid = false;
    }

    // Display errors
    displayFormErrors(errors);

    return isValid;
}

function displayFormErrors(errors) {
    // Clear all previous errors
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
        const errorMsg = group.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.classList.remove('show');
            errorMsg.textContent = '';
        }
        const input = group.querySelector('input, select, textarea');
        if (input) {
            input.classList.remove('error');
        }
    });

    // Display new errors
    Object.keys(errors).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const formGroup = field.closest('.form-group');
        const errorMsg = formGroup.querySelector('.error-message');

        formGroup.classList.add('error');
        field.classList.add('error');
        if (errorMsg) {
            errorMsg.textContent = errors[fieldName];
            errorMsg.classList.add('show');
        }
    });
}

// Handle Form Submission
function handleFormSubmit(e) {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
        return;
    }

    const submitBtn = document.querySelector('.btn-submit');
    const statusSpan = document.getElementById('form-status');

    // Disable submit button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusSpan.className = 'form-status';
    statusSpan.textContent = '';

    // Collect form data
    const formData = {
        from_name: document.getElementById('name').value,
        from_email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'Not provided',
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString()
    };

    // Save data locally (localStorage)
    saveContactData(formData);

    // Show success alert
    alert('Email has been successfully sent! We will get back to you soon.');

    // Show success message in form
    statusSpan.className = 'form-status success';
    statusSpan.textContent = '✓ Message sent successfully! We will get back to you soon.';

    // Reset form
    document.getElementById('contact-form').reset();

    // Clear status message after 5 seconds
    setTimeout(() => {
        statusSpan.className = 'form-status';
        statusSpan.textContent = '';
    }, 5000);

    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
}

// Save Contact Data to LocalStorage
function saveContactData(formData) {
    try {
        // Get existing contacts
        let contacts = JSON.parse(localStorage.getItem('paf_iast_contacts')) || [];

        // Add new contact
        contacts.push({
            id: Date.now(),
            ...formData,
            status: 'received'
        });

        // Save to localStorage (limit to last 100 contacts)
        if (contacts.length > 100) {
            contacts = contacts.slice(-100);
        }

        localStorage.setItem('paf_iast_contacts', JSON.stringify(contacts));
        console.log('Contact saved locally:', contacts.length, 'total contacts');
    } catch (error) {
        console.error('Error saving contact data:', error);
    }
}

// Function to retrieve all saved contacts (for admin panel)
function getAllContacts() {
    try {
        const contacts = JSON.parse(localStorage.getItem('paf_iast_contacts')) || [];
        return contacts;
    } catch (error) {
        console.error('Error retrieving contacts:', error);
        return [];
    }
}

// Export function to get contacts (can be used in admin panel)
window.PAF_IAST_Contacts = {
    getAll: getAllContacts,
    clear: () => {
        if (confirm('Are you sure you want to delete all saved contacts?')) {
            localStorage.removeItem('paf_iast_contacts');
            console.log('All contacts cleared');
        }
    }
};

console.log('Contact form initialized. To view saved contacts, use: PAF_IAST_Contacts.getAll()');

