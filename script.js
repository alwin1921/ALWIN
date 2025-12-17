// Page-aware JS

// Get the current page
const currentPage = window.location.pathname.split("/").pop(); // e.g., "index.html"

// ---------------------
// PROJECTS PAGE FUNCTIONALITY
// ---------------------
if (currentPage === "projects.html") {
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalDescription = document.getElementById('modalDescription');
  const closeBtn = document.querySelector('.modal .close');

  if (projectCards.length > 0 && modal) {
    const projectData = {
      1: {
        title: "Project 1",
        image: "GINGO_WEEK4_CALLINGCARD (1) (1).png",
        description: "Front Calling Card."
      },
      2: {
        title: "Project 2",
        image: "GINGO_WEEK4_CALLINGCARD (2).png",
        description: "Back Calling Card."
      },
      3: {
        title: "Project 3",
        image: "GINGO_WEEK4_LOGO (1).png",
        description: "Logo Design."
      }
    };

    projectCards.forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.project;
        const data = projectData[id];

        modalTitle.textContent = data.title;
        modalImage.src = data.image;
        modalDescription.textContent = data.description;

        modal.classList.add('visible');
        modal.classList.remove('hidden');
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('visible');
      modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('visible');
        modal.classList.add('hidden');
      }
    });
  }
}

// ---------------------
// CONTACT PAGE FUNCTIONALITY
// ---------------------
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contacts-form');
    if (!form) return;
  
    const inputs = {
      firstName: form.querySelector('input[placeholder="First name"]'),
      lastName: form.querySelector('input[placeholder="Last name"]'),
      email: form.querySelector('input[type="email"]'),
      phone: form.querySelector('input[type="tel"]'),
      message: form.querySelector('textarea'),
      terms: form.querySelector('#terms')
    };
  
    // --- Placeholder text inside inputs ---
    const placeholders = {
      firstName: 'e.g., Juan',
      lastName: 'e.g., Dela Cruz',
      email: 'e.g., juan@email.com',
      phone: 'e.g., +63 912 345 6789',
      message: 'Type your message here...'
    };
  
    Object.entries(placeholders).forEach(([key, text]) => {
      const input = inputs[key];
      if (!input) return;
      input.placeholder = text;
    });
  
    // --- Input Trappings applied always ---
    const trappers = {
      name: (input) => {
        if (!input) return;
        const trap = () => {
          input.value = input.value.replace(/[^a-zA-Z\s'-]/g, '');
        };
        input.addEventListener('input', trap);
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const text = (e.clipboardData || window.clipboardData).getData('text');
          input.value = text.replace(/[^a-zA-Z\s'-]/g, '');
        });
      },
      email: (input) => {
        if (!input) return;
        input.addEventListener('input', () => {
          input.value = input.value.replace(/\s/g, '').toLowerCase();
        });
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const text = (e.clipboardData || window.clipboardData).getData('text');
          input.value = text.replace(/\s/g, '').toLowerCase();
        });
      },
      phone: (input) => {
        if (!input) return;
        const trap = () => {
          input.value = input.value.replace(/[^\d\s\-+()]/g, '');
        };
        input.addEventListener('input', trap);
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const text = (e.clipboardData || window.clipboardData).getData('text');
          input.value = text.replace(/[^\d\s\-+()]/g, '');
        });
      },
      message: (input) => {
        if (!input) return;
        const trap = () => {
          input.value = input.value.replace(/<[^>]*>/g, '');
        };
        input.addEventListener('input', trap);
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const text = (e.clipboardData || window.clipboardData).getData('text');
          input.value += text.replace(/<[^>]*>/g, '');
        });
      }
    };
  
    // Apply trappings to all relevant inputs
    trappers.name(inputs.firstName);
    trappers.name(inputs.lastName);
    trappers.email(inputs.email);
    trappers.phone(inputs.phone);
    trappers.message(inputs.message);
  
    // --- Validators ---
    const validators = {
      firstName: (val) => {
        if (!val.trim()) return 'First name is required';
        if (!/^[a-zA-Z\s'-]+$/.test(val.trim())) return 'Invalid characters in first name';
        if (val.trim().length < 2) return 'First name must be at least 2 characters';
        return '';
      },
      lastName: (val) => {
        if (!val.trim()) return 'Last name is required';
        if (!/^[a-zA-Z\s'-]+$/.test(val.trim())) return 'Invalid characters in last name';
        if (val.trim().length < 2) return 'Last name must be at least 2 characters';
        return '';
      },
      email: (val) => {
        if (!val.trim()) return 'Email is required';
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(val.trim())) return 'Invalid email format';
        return '';
      },
      phone: (val) => {
        if (!val.trim()) return 'Phone number is required';
        const regex = /^[\d\s\-+()]{10,20}$/;
        if (!regex.test(val.trim())) return 'Invalid phone number';
        return '';
      },
      message: (val) => {
        if (!val.trim()) return 'Message is required';
        if (val.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      },
      terms: (checked) => {
        if (!checked) return 'You must agree to the Terms of Service';
        return '';
      }
    };
  
    function showError(input, message) {
      clearError(input);
      input.classList.add('input-error');
      const div = document.createElement('div');
      div.className = 'error-message';
      div.textContent = message;
      input.parentNode.insertBefore(div, input.nextSibling);
    }
  
    function clearError(input) {
      input.classList.remove('input-error');
      const error = input.parentNode.querySelector('.error-message');
      if (error) error.remove();
    }
  
    function validateField(name, input) {
      const value = name === 'terms' ? input.checked : input.value;
      const error = validators[name](value);
      if (error) {
        showError(name === 'terms' ? input.parentNode : input, error);
        return false;
      }
      clearError(name === 'terms' ? input.parentNode : input);
      return true;
    }
  
    // Real-time validation and trapping active even if empty
    Object.entries(inputs).forEach(([name, input]) => {
      if (!input || name === 'terms') return;
      input.addEventListener('blur', () => validateField(name, input));
      input.addEventListener('input', () => validateField(name, input));
    });
  
    // --- Form submission ---
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      Object.entries(inputs).forEach(([name, input]) => {
        if (!validateField(name, input)) valid = false;
      });
      if (!valid) return;
  
      const formData = {
        firstName: sanitize(inputs.firstName.value),
        lastName: sanitize(inputs.lastName.value),
        email: inputs.email.value.trim().toLowerCase(),
        phone: inputs.phone.value.trim(),
        message: sanitize(inputs.message.value)
      };
  
      console.log('Form Data:', formData);
      showSuccessMessage();
      form.reset();
  
      // Reset placeholders
      Object.entries(placeholders).forEach(([key, text]) => {
        if (inputs[key]) inputs[key].placeholder = text;
      });
    });
  
    function sanitize(str) {
      return str
        .trim()
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
    }
  
    function showSuccessMessage() {
      const existing = form.querySelector('.success-message');
      if (existing) existing.remove();
  
      const div = document.createElement('div');
      div.className = 'success-message';
      div.textContent = 'Message sent successfully! I will get back to you soon.';
      form.insertBefore(div, form.firstChild);
  
      setTimeout(() => div.remove(), 5000);
    }
  });
  
  
// ---------------------
// NAVBAR ACTIVE LINK (all pages)
// ---------------------
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});
