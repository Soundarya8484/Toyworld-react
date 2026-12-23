/* Regular expression validation practice.
   Each pattern is tested against the matching input,
   and the result is shown with window.alert. */

var RULES = [
  {
    id: 'r-name',
    label: 'Name',
    // Starts with a letter. Then 1 to 49 letters, spaces, dots, apostrophes, or hyphens.
    pattern: /^[A-Za-z][A-Za-z .'\-]{1,49}$/,
    help: 'Use 2 to 50 letters. No digits or symbols.'
  },
  {
    id: 'r-email',
    label: 'Email',
    // Name part, @, domain, a dot, and a top-level domain of 2+ letters.
    pattern: /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/,
    help: 'Example: name@example.com'
  },
  {
    id: 'r-mobile',
    label: 'Mobile',
    // Optional +91 or 0, then 10 digits starting with 6 to 9.
    pattern: /^(\+91|0)?[6-9]\d{9}$/,
    help: 'Example: 98765 43210 (spaces and hyphens are ignored)',
    clean: true
  },
  {
    id: 'r-pin',
    label: 'PIN code',
    // Exactly 6 digits, first digit 1 to 9.
    pattern: /^[1-9]\d{5}$/,
    help: 'Example: 560100'
  },
  {
    id: 'r-password',
    label: 'Password',
    // Lookaheads: at least one capital, one digit, one symbol. Total length 8 or more.
    pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
    help: 'Example: Toy@2026'
  }
];

window.addEventListener('load', function () {
  var checkAll = document.getElementById('check-all');

  checkAll.addEventListener('click', function () {
    var results = [];

    RULES.forEach(function (rule) {
      var input = document.getElementById(rule.id);
      var value = input.value.trim();

      if (rule.clean) {
        value = value.replace(/[\s\-]/g, '');
      }

      if (value === '') {
        results.push(rule.label + ': nothing entered. Skipped.');
        return;
      }

      if (rule.pattern.test(value)) {
        results.push(rule.label + ': VALID');
      } else {
        results.push(rule.label + ': INVALID. ' + rule.help);
      }
    });

    window.alert(results.join('\n'));
  });
});