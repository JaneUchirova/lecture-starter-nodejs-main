import { FIGHTER } from "../models/fighter.js";
import {
  buildValidationError,
  getModelKeys,
  hasAtLeastOneAllowedField,
  hasOnlyAllowedFields,
  hasRequiredFields,
  isNonEmptyString,
  isNumberInRange,
} from "./validation.helpers.js";

const validateFighterFields = (data) => {
  if ("name" in data && !isNonEmptyString(data.name)) {
    return false;
  }

  if ("power" in data && !isNumberInRange(data.power, 1, 100)) {
    return false;
  }

  if ("defense" in data && !isNumberInRange(data.defense, 1, 10)) {
    return false;
  }

  if ("health" in data && !isNumberInRange(data.health, 80, 120)) {
    return false;
  }

  return true;
};

const createFighterValid = (req, res, next) => {
  const fighterFields = getModelKeys(FIGHTER);
  const allowedFields = fighterFields.filter((field) => field !== "id");
  const requiredFields = allowedFields.filter((field) => field !== "health");
  const data = req.body;

  if (
    "id" in data ||
    !hasOnlyAllowedFields(data, allowedFields) ||
    !hasRequiredFields(data, requiredFields) ||
    !validateFighterFields(data)
  ) {
    res.err = buildValidationError("Fighter entity to create isn't valid");
  }

  next();
};

const updateFighterValid = (req, res, next) => {
  const fighterFields = getModelKeys(FIGHTER);
  const allowedFields = fighterFields.filter((field) => field !== "id");
  const data = req.body;

  if (
    "id" in data ||
    !hasOnlyAllowedFields(data, allowedFields) ||
    !hasAtLeastOneAllowedField(data, allowedFields) ||
    !validateFighterFields(data)
  ) {
    res.err = buildValidationError("Fighter entity to update isn't valid");
  }

  next();
};

export { createFighterValid, updateFighterValid };
