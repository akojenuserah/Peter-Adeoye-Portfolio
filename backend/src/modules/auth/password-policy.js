// Shared password complexity rule for any new/changed admin password.
// Min 8 chars, at least one uppercase letter, one digit, one special
// character, and no whitespace.
const PASSWORD_COMPLEXITY_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`])\S{8,}$/;

const PASSWORD_REQUIREMENTS_MESSAGE =
  'Password must be at least 8 characters and include an uppercase letter, a number, and a special character, with no spaces';

module.exports = { PASSWORD_COMPLEXITY_REGEX, PASSWORD_REQUIREMENTS_MESSAGE };
