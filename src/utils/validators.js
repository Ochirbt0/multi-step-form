import { isEmail, isEmpty, isPhoneNumber } from "./validation-utils";

export const validateStepOne = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.firstName)) {
    errors.firstName = "Нэр оруулна уу!";
  }
  if (isEmpty(formValues.lastName)) {
    errors.lastName = "Овгоо оруулна уу!";
  }
  if (isEmpty(formValues.userName)) {
    errors.userName = "Хэрэглэгчийн нэр оруулна уу!";
  }

  const isValid = Object.keys(errors).length === 0;

  return { errors, isValid };
};

export const validateStepTwo = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.email)) {
    errors.email = "Мэйл хаягаа оруулна уу";
  } else {
    if (!isEmail(formValues.email)) {
      errors.email = "Зөв мэйл хаяг оруулна уу";
    }
  }
  if (isEmpty(formValues.phoneNumber)) {
    errors.phoneNumber = "Утасны дугаараа оруулна уу.";
  } else {
    if (!isPhoneNumber(formValues.phoneNumber)) {
      errors.phoneNumber = "8 оронтой дугаар оруулна уу.";
    }
  }
  if (isEmpty(formValues.password)) {
    errors.password = "Нууц үгээ оруулна уу";
  }
  if (formValues.password.length < "6") {
    errors.password = "6 оронтой тоо оруулна уу";
  } else {
    formValues.password;
  }

  if (isEmpty(formValues.confirmPassword)) {
    errors.confirmPassword = "Нууц үгээ давтаж оруулна уу";
  }
  if (formValues.password !== formValues.confirmPassword) {
    errors.confirmPassword = "Таны оруулсан нууц үг таарахгүй байна.";
  } else {
    formValues.confirmPassword;
  }
  {
  }
  const isValid = Object.keys(errors).length === 0;

  return { errors, isValid };
};

export const validateStepThree = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.birthDay)) {
    errors.birthDay = "Төрсөн өдрөө оруулна уу";
  } else if (formValues.birthDay > new Date()) {
    errors.birthDay = "odoogoos ih bhgui";
  } else if (formValues.birthDay) {
  }
  if (isEmpty(formValues.profile)) {
    errors.profile = "Профайл зурагаа оруулна уу";
  }

  const isValid = Object.keys(errors).length === 0;

  return { errors, isValid };
};
