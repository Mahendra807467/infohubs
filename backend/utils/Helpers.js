export function validateQueryParam(param, name) {
  if (!param || typeof param !== "string" || param.trim() === "") {
    const err = new Error(`${name} is required`);
    err.status = 400;
    throw err;
  }
  return param.trim();
}
