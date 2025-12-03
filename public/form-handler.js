/**
 * AapkiZameen Contact Form Handler
 * Handles form submission and sends data to backend server
 */

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');
  
  if (!contactForm) return;

  // Form submission handler
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Clear previous error messages
    clearErrors();
    
    // Get form values
    const formData = {
      fullName: document.getElementById('fullName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      city: document.getElementById('city').value.trim(),
      location: document.getElementById('location').value.trim(),
      intent: document.getElementById('intent').value,
      budget: document.getElementById('budget').value,
      message: document.getElementById('message').value.trim(),
      consent: document.getElementById('consent').checked
    };

    // Validate form
    if (!validateForm(formData)) {
      return;
    }

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';

    try {
      // Send data to backend
      // IMPORTANT: Replace 'YOUR_VERCEL_BACKEND_URL_HERE' with your actual Vercel backend URL
    //   const backendUrl = 'https://aapkizameen-mail-server.vercel.app';
      const backendUrl = 'http://localhost:5000'; // For local testing
      const apiUrl = `${backendUrl}/api/contact`; // Ensure your Vercel backend has an /api/contact endpoint
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        // Show success message
        showSuccessMessage(successMessage, formData.fullName);
        
        // Reset form
        contactForm.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        // You might want to display the error message from the backend if it exists
        showError('submission', result.message || 'Failed to submit form. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      showError('submission', 'Network error. Please check your connection and try again.');
    } finally {
      // Restore button state
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });

  // Real-time validation for phone number
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      this.value = this.value.replace(/\D/g, '').slice(0, 10);
      validateField('phone');
    });
  }

  // Real-time validation for other fields
  const fields = ['fullName', 'email', 'city', 'location', 'intent', 'consent'];
  fields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener('blur', () => validateField(fieldId));
      field.addEventListener('change', () => validateField(fieldId));
    }
  });
});

/**
 * Validate the entire form
 */
function validateForm(data) {
  let isValid = true;

  // Full Name validation
  if (!data.fullName || data.fullName.length < 2) {
    showError('fullName', 'Please enter a valid full name');
    isValid = false;
  }

  // Phone validation
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length !== 10) {
    showError('phone', 'Please enter a valid 10-digit phone number');
    isValid = false;
  }

  // Email validation (if provided)
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    showError('email', 'Please enter a valid email address');
    isValid = false;
  }

  // City validation
  if (!data.city || data.city.length < 2) {
    showError('city', 'Please enter your city/state');
    isValid = false;
  }

  // Location validation
  if (!data.location || data.location.length < 2) {
    showError('location', 'Please enter interested location');
    isValid = false;
  }

  // Intent validation
  if (!data.intent) {
    showError('intent', 'Please select a buying intent');
    isValid = false;
  }

  // Consent validation
  if (!data.consent) {
    showError('consent', 'Please accept the terms to proceed');
    isValid = false;
  }

  return isValid;
}

/**
 * Validate individual field
 */
function validateField(fieldId) {
  const field = document.getElementById(fieldId);
  const errorElement = document.getElementById(fieldId + 'Error');
  
  if (!field || !errorElement) return;

  let isValid = true;
  let errorMessage = '';

  switch(fieldId) {
    case 'fullName':
      if (!field.value.trim() || field.value.trim().length < 2) {
        isValid = false;
        errorMessage = 'Please enter a valid full name';
      }
      break;
    
    case 'phone':
      const phoneDigits = field.value.replace(/\D/g, '');
      if (phoneDigits.length !== 10) {
        isValid = false;
        errorMessage = 'Please enter a valid 10-digit phone number';
      }
      break;
    
    case 'email':
      if (field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
      break;
    
    case 'city':
      if (!field.value.trim() || field.value.trim().length < 2) {
        isValid = false;
        errorMessage = 'Please enter your city/state';
      }
      break;
    
    case 'location':
      if (!field.value.trim() || field.value.trim().length < 2) {
        isValid = false;
        errorMessage = 'Please enter interested location';
      }
      break;
    
    case 'intent':
      if (!field.value) {
        isValid = false;
        errorMessage = 'Please select a buying intent';
      }
      break;
    
    case 'consent':
      if (!field.checked) {
        isValid = false;
        errorMessage = 'Please accept the terms to proceed';
      }
      break;
  }

  if (!isValid) {
    field.classList.add('input-error');
    errorElement.textContent = errorMessage;
  } else {
    field.classList.remove('input-error');
    errorElement.textContent = '';
  }

  return isValid;
}

/**
 * Show error message for a field
 */
function showError(fieldId, message) {
  const errorElement = document.getElementById(fieldId + 'Error');
  if (errorElement) {
    errorElement.textContent = message;
    const field = document.getElementById(fieldId);
    if (field && field.tagName !== 'SPAN') { // Ensure it's an input/select/textarea, not just a generic span
      field.classList.add('input-error');
    }
  }
}

/**
 * Clear all error messages
 */
function clearErrors() {
  const errorElements = document.querySelectorAll('.form-error');
  errorElements.forEach(el => el.textContent = '');
  
  const errorFields = document.querySelectorAll('.input-error');
  errorFields.forEach(el => el.classList.remove('input-error'));
}

/**
 * Show success message
 */
function showSuccessMessage(successMessage, name) {
  if (!successMessage) return;
  
  const heading = successMessage.querySelector('h3');
  const content = successMessage.querySelector('p');
  
  if (heading) {
    heading.textContent = 'Thank You, ' + name + '!';
  }
  if (content) {
    content.textContent = 'Your consultation request has been successfully submitted. Our team will contact you shortly.';
  }
  
  // Show the success message
  successMessage.style.display = 'block';
  successMessage.classList.add('show');
  
  // Hide after 8 seconds
  setTimeout(() => {
    successMessage.style.display = 'none';
    successMessage.classList.remove('show');
  }, 8000);
}