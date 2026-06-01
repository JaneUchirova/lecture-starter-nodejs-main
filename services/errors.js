const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const notFoundError = (message) => createError(message, 404);

export { createError, notFoundError };
