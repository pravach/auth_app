export const validateUsername = (username) =>
  username.length >= 3 && username.length <= 20;

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePassword = (password) =>
  password.length >= 6;

export const validateFullName = (name) =>
  name.length >= 2;