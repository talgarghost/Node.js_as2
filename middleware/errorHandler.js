const errorHandler = (err, req, res, next) => {
    console.error("Server Error:", err.message);

    // Обработка некорректного JSON в теле запроса (ошибка express.json())
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            error: "Bad Request",
            message: "Invalid JSON syntax in request body"
        });
    }

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        error: statusCode === 500 ? "Internal Server Error" : err.name || "Error",
        message: err.message || "Something went wrong on the server"
    });
};

module.exports = errorHandler;