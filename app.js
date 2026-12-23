const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;

// Парсинг JSON-тела запросов
app.use(express.json());

// Простое логирование входящих запросов
app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// Подключение модульных маршрутов
app.use("/api/profiles", profileRoutes);

// Обработка несуществующих маршрутов (404)
app.use((req, res) => {
    res.status(404).json({
        error: "Not Found",
        message: `Route ${req.method} ${req.originalUrl} does not exist`
    });
});

// Централизованная обработка ошибок (всегда в самом конце)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});