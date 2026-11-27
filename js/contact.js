const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = {
    name: {
      input: contactForm.elements.name,
      validate: (value) => value.trim().length >= 2 ? "" : "Please enter your full name."
    },
    email: {
      input: contactForm.elements.email,
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address."
    },
    subject: {
      input: contactForm.elements.subject,
      validate: (value) => value.trim().length >= 3 ? "" : "Please add a subject."
    },
    message: {
      input: contactForm.elements.message,
      validate: (value) => value.trim().length >= 10 ? "" : "Please enter a message of at least 10 characters."
    }
  };

  function showFieldError(fieldName) {
    const field = fields[fieldName];
    const error = field.validate(field.input.value);
    const group = field.input.closest(".form-group");
    const errorElement = group.querySelector(".error-message");
    group.classList.toggle("invalid", Boolean(error));
    field.input.setAttribute("aria-invalid", String(Boolean(error)));
    errorElement.textContent = error;
    return !error;
  }

  Object.keys(fields).forEach((fieldName) => {
    const input = fields[fieldName].input;
    input.addEventListener("blur", () => showFieldError(fieldName));
    input.addEventListener("input", () => {
      if (input.closest(".form-group").classList.contains("invalid")) showFieldError(fieldName);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Object.keys(fields).map(showFieldError).every(Boolean);
    const status = contactForm.querySelector(".form-status");

    if (!isValid) {
      status.textContent = "Please review the highlighted fields.";
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    status.textContent = "Thank you! This demo is ready to connect to your email service.";
    contactForm.reset();
  });
}