
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Server Error";

    // PostgreSQL duplicate key error
    if (err.code === "23505") {
        statusCode = 400;

        if (err.constraint?.includes("email")) {
            message = "Email already registered";
        } else if (err.constraint?.includes("username")) {
            message = "Username already exists";
        } else {
            message = "A record with this information already exists";
        }
    }

    // PostgreSQL foreign key error
    if (err.code === "23503") {
        statusCode = 400;
        message = "Referenced record does not exist";
    }

    // Invalid JWT
    if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token";
    }

    // Expired JWT
    if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token has expired";
    }

    // File size limit
    if (
        err.code === "LIMIT_FILE_SIZE" ||
        err.error === "LIMIT_FILE_SIZE"
    ) {
        statusCode = 400;
        message = "File size exceeds the maximum limit of 10MB";
    }

    // Unsupported file type
    if (err.message === "Only PDF files are allowed.") {
        statusCode = 400;
        message = err.message;
    }

    console.error("Error:", {
        message: err.message,
        stack:
            process.env.NODE_ENV === "development"
                ? err.stack
                : undefined,
    });

    res.status(statusCode).json({
        success: false,
        error: message,
        statusCode,
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack,
        }),
    });
};

export default errorHandler;
