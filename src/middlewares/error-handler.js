const AppError = require('../utils/app-error');

function notFound(req, res, next) {
  next(new AppError(`Rota não encontrada: ${req.method} ${req.originalUrl}`, 404, 'NOT_FOUND'));
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let normalized = error;
  if (error.name === 'SequelizeValidationError') {
    normalized = new AppError('Dados inválidos.', 400, 'VALIDATION_ERROR', error.errors.map((item) => item.message));
  } else if (error.name === 'SequelizeUniqueConstraintError') {
    normalized = new AppError('Já existe um registro com esses dados.', 409, 'CONFLICT');
  }

  const statusCode = normalized.statusCode || normalized.status || 500;
  if (statusCode >= 500) {
    console.error(error);
  }

  return res.status(statusCode).json({
    error: statusCode >= 500 && !(normalized instanceof AppError)
      ? 'Erro interno do servidor.'
      : statusCode < 500 && !(normalized instanceof AppError)
        ? 'Solicitação inválida.'
        : normalized.message,
    code: normalized.code || 'INTERNAL_ERROR',
    ...(normalized.details ? { details: normalized.details } : {}),
  });
}

module.exports = { notFound, errorHandler };
