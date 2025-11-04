export const validateFormData = (email, password, fullName, isSignInForm) => {
  const checkEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const checkPassword =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password
    );
  const checkFullName = /^[a-zA-Z]+(\s[a-zA-Z]+)*$/.test(fullName);

  if (!checkEmail) {
    return "Invalid email format.";
  }

  if (!checkPassword) {
    return "Password must be at least 8 characters long and contain at least one letter, one number, and one special character (@$!%*?&).";
  }

  if (!isSignInForm && !checkFullName) {
    return "Full name must contain only letters and spaces.";
  }

  return null;
};
