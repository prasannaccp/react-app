export const validateEmail = (email: string, mode: "login" | "register") => {
  if (!email) {
    return mode === "login"
      ? "Please enter valid value"
      : "Email is required for registration";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid value";
  }

  return null;
};

export const validatePassword = (password: string, mode: "login" | "register") => {
  if (!password) {
    return mode === "login"
      ? "Please enter your password"
      : "Password is required";
  }

  if (mode === "register" && password.length < 6) {
    return "Password must be at least 6 characters";
  }

  return null;
};