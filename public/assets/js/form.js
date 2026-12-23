/* ToyWorld enquiry form: regular expression validation.
   Uses document to build the form, regular expressions to check
   each field, and window.alert to show results. */

window.addEventListener('load', function () {
  var container = document.getElementById('enquiry-app');
  if (!container) {
    window.alert('The enquiry form area was not found on this page.');
    return;
  }

  // ---------- Regular expressions ----------
  var PATTERNS = {
    // Letters (including accented), spaces, apostrophes, dots, and hyphens. 2 to 50 characters.
    name: /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ .'\-]{1,49}$/,

    // Standard email: local part, @, domain, and a top-level domain of 2+ letters.
    email: /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/,

    // Indian mobile: optional +91 or 0, then 10 digits starting with 6 to 9.
    // Spaces and hyphens are removed before this test.
    mobile: /^(\+91|0)?[6-9]\d{9}$/,

    // Message: any text, no HTML tags such as <script>.
    noHtml: /<[^>]*>/
  };

  // ---------- Create the form ----------
  var form = document.createElement('form');
  form.id = 'enquiry-form';
  form.setAttribute('novalidate', '');

  var nameField = createField('Name', 'name', 'text');
  var contactField = createField('Email / mobile', 'contact', 'text');
  var messageField = createField('Message', 'message', 'textarea');

  var button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Send enquiry';

  var status = document.createElement('p');
  status.className = 'js-status';
  status.setAttribute('role', 'status');

  form.appendChild(nameField.wrap);
  form.appendChild(contactField.wrap);
  form.appendChild(messageField.wrap);
  form.appendChild(button);
  form.appendChild(status);
  container.appendChild(form);

  // ---------- Live character count for the message ----------
  var counter = document.createElement('p');
  counter.className = 'js-counter';
  messageField.wrap.appendChild(counter);
  messageField.input.addEventListener('input', updateCounter);
  updateCounter();

  function updateCounter() {
    counter.textContent = messageField.input.value.length + ' / 500 characters';
  }

  // ---------- Helper: build one labelled field ----------
  function createField(labelText, name, type) {
    var wrap = document.createElement('div');
    wrap.className = 'js-field';

    var label = document.createElement('label');
    label.htmlFor = 'enquiry-' + name;
    label.textContent = labelText;

    var input;
    if (type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
      input.maxLength = 500;
    } else {
      input = document.createElement('input');
      input.type = 'text';
    }
    input.id = 'enquiry-' + name;
    input.name = name;

    var error = document.createElement('p');
    error.className = 'js-error';

    wrap.appendChild(label);
    wrap.appendChild(input);
    wrap.appendChild(error);

    return { wrap: wrap, input: input, error: error };
  }

  // ---------- Validation functions ----------
  function isValidName(value) {
    return PATTERNS.name.test(value);
  }

  function isValidContact(value) {
    if (PATTERNS.email.test(value)) {
      return true;
    }
    // Remove spaces and hyphens before testing the mobile pattern
    var digitsOnly = value.replace(/[\s\-]/g, '');
    return PATTERNS.mobile.test(digitsOnly);
  }

  function isValidMessage(value) {
    if (value.length < 10 || value.length > 500) {
      return false;
    }
    return !PATTERNS.noHtml.test(value);
  }

  function showError(field, message) {
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validate() {
    var ok = true;

    var name = nameField.input.value.trim();
    if (!isValidName(name)) {
      showError(nameField, 'Use 2 to 50 letters. Numbers and symbols are not allowed.');
      ok = false;
    } else {
      showError(nameField, '');
    }

    var contact = contactField.input.value.trim();
    if (!isValidContact(contact)) {
      showError(contactField, 'Enter a valid email address, or a 10-digit Indian mobile number starting with 6 to 9.');
      ok = false;
    } else {
      showError(contactField, '');
    }

    var message = messageField.input.value.trim();
    if (!isValidMessage(message)) {
      showError(messageField, 'Write 10 to 500 characters. HTML tags such as <script> are not allowed.');
      ok = false;
    } else {
      showError(messageField, '');
    }

    return ok;
  }

  // ---------- Submit: validate, then show the result ----------
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!validate()) {
      status.textContent = 'Please correct the highlighted fields.';
      window.alert('Your enquiry was not sent. Please correct the highlighted fields.');
      return;
    }

    var enquiry = {
      name: nameField.input.value.trim(),
      contact: contactField.input.value.trim(),
      message: messageField.input.value.trim(),
      submittedAt: new Date().toLocaleString()
    };

    window.alert(
      'Enquiry received!\n\n' +
      'Name: ' + enquiry.name + '\n' +
      'Email / mobile: ' + enquiry.contact + '\n' +
      'Message: ' + enquiry.message + '\n' +
      'Time: ' + enquiry.submittedAt
    );

    status.textContent = 'Thank you, ' + enquiry.name + '. Our team will reply to you soon.';
    form.reset();
    updateCounter();
  });
});