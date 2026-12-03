export default class ApiError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fields = fields;
  }

  static badRequest(message, fields) {
    return new ApiError(400, message, fields);
  }

  static notFound(message = 'The requested resource does not exist.') {
    return new ApiError(404, message);
  }
}
