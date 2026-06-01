import { USER } from "../models/user.js";
import {
  buildValidationError,
  getModelKeys,
  hasAtLeastOneAllowedField,
  hasOnlyAllowedFields,
  hasRequiredFields,
  isGmail,
  isNonEmptyString,
  isPassword,
  isPhone,
} from "./validation.helpers.js";

const validateUserFields = (data) => {
  if ("firstName" in data && !isNonEmptyString(data.firstName)) {
    return false;
  }

  if ("lastName" in data && !isNonEmptyString(data.lastName)) {
    return false;
  }

  if ("email" in data && !isGmail(data.email)) {
    return false;
  }

  if ("phone" in data && !isPhone(data.phone)) {
    return false;
  }

  if ("password" in data && !isPassword(data.password)) {
    return false;
  }

  return true;
};

const createUserValid = (req, res, next) => {
  const userFields = getModelKeys(USER);
  const allowedFields = userFields.filter((field) => field !== "id");
  const data = req.body;

  if (
    "id" in data ||
    !hasOnlyAllowedFields(data, allowedFields) ||
    !hasRequiredFields(data, allowedFields) ||
    !validateUserFields(data)
  ) {
    res.err = buildValidationError("User entity to create isn't valid");
  }

  next();
};

const updateUserValid = (req, res, next) => {
  const userFields = getModelKeys(USER);
  const allowedFields = userFields.filter((field) => field !== "id");
  const data = req.body;

  if (
    "id" in data ||
    !hasOnlyAllowedFields(data, allowedFields) ||
    !hasAtLeastOneAllowedField(data, allowedFields) ||
    !validateUserFields(data)
  ) {
    res.err = buildValidationError("User entity to update isn't valid");
  }

  next();
};

export { createUserValid, updateUserValid };
