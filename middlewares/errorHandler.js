function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Something went wrong on the server';
  console.error(`[ERROR] ${err.message}`);
  res.status(statusCode).json({ success: false, error: message });
}
module.exports = errorHandler;