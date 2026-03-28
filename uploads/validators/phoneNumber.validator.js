export const validatePhone = (phone) => {
  const regex = /^\+998\d{9}$/;
  return regex.test(phone);
};