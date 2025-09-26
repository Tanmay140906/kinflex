

export const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode || 500;
    
    const response = {
        title: getErrorTitle(statusCode),
        message: err.message,
        ...(process.env.NODE_ENV === 'development' && { stackTrace: err.stack })
    };

    res.status(statusCode).json(response);
};

function getErrorTitle(statusCode) {
    const titles = {
        400: 'BAD REQUEST',
        401: 'UNAUTHORIZED',
        403: 'FORBIDDEN',
        404: 'NOT FOUND',
        422: 'VALIDATION ERROR',
        500: 'SERVER ERROR'
    };
    return titles[statusCode] || 'UNKNOWN ERROR';
}