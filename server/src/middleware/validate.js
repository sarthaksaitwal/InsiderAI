import ApiError from '../utils/ApiError.js';

/**
 * Runs a validator against req.body. A validator returns
 * { value, errors } where errors maps field names to messages.
 * On success the sanitised value replaces req.body.
 */
export default function validate(validator) {
  return (req, _res, next) => {
    const { value, errors } = validator(req.body ?? {});
    if (Object.keys(errors).length > 0) {
      return next(ApiError.badRequest('Some fields need attention.', errors));
    }
    req.body = value;
    return next();
  };
}
