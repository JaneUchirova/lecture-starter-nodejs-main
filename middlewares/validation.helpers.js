const getModelKeys = (model) => Object.keys(model);

const hasOnlyAllowedFields = (data, allowedFields) =>
  Object.keys(data).every((field) => allowedFields.includes(field));

const hasRequiredFields = (data, requiredFields) =>
  requiredFields.every((field) => Object.prototype.hasOwnProperty.call(data, field));

const hasAtLeastOneAllowedField = (data, allowedFields) =>
  Object.keys(data).some((field) => allowedFields.includes(field));

const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

const isGmail = (value) =>
  isNonEmptyString(value) && /^[A-Z0-9._%+-]+@gmail\.com$/i.test(value);

const isPhone = (value) => typeof value === "string" && /^\+380\d{9}$/.test(value);

const isNumberInRange = (value, min, max) =>
  typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;

const isPassword = (value) => typeof value === "string" && value.length >= 3;

const buildValidationError = (message) => {
  const error = new Error(message);
  error.status = 400;
  return error;
};

export {
  buildValidationError,
  getModelKeys,
  hasAtLeastOneAllowedField,
  hasOnlyAllowedFields,
  hasRequiredFields,
  isGmail,
  isNonEmptyString,
  isNumberInRange,
  isPassword,
  isPhone,
};
