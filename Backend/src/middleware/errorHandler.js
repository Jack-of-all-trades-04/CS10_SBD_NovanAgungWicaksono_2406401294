class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
      stack: err.stack,
      error: err
    });
  } else {
    let error = { ...err };
    error.message = err.message;

    if (err.code === '23505') {
      const message = `Duplicate field value. Please use another value!`;
      error = new AppError(message, 400);
    }

    if (err.code === '22P02') {
      error = new AppError('Invalid input format', 400);
    }

    if (err.name === 'JsonWebTokenError') {
      error = new AppError('Invalid token. Please log in again!', 401);
    }
    
    if (err.name === 'TokenExpiredError') {
      error = new AppError('Your token has expired! Please log in again.', 401);
    }

    if (error.isOperational) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
        payload: null,
      });
    } else {
      console.error('ERROR :', err);
      res.status(500).json({
        success: false,
        message: 'Something went very wrong!',
        payload: null,
      });
    }
  }
};

module.exports = { AppError, errorHandler };