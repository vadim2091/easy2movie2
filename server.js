const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Разрешаем CORS, чтобы Netlify мог делать запросы к Render
app.use(cors());
app.use(express.json());

// Подключение к MongoDB (строку возьмем из переменных окружения)
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ MongoDB Error:", err));

// Твои модели и роуты (из предыдущего сообщения)
// ... (вставь сюда код моделей User, Task, Transaction и API роуты) ...

// ГЛАВНОЕ: Порт для Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});