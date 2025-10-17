const express = require('express');
const app = express();
const PORT = 3001;

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get('/search', (req, res) => {
    const searchQuery = req.query.query;
    res.send(`search result: ${searchQuery}`);
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`profil userea s id: ${userId}`);
});

app.get('/', (req, res) => {
    res.send('express main page');
});

app.get('/about', (req, res) => {
    res.send('o nas tolk na expresse');
});

app.listen(PORT, () => {
    console.log(`Сервер Express запущен на http://localhost:${PORT}`);
});

// русский не работает, не знаю почему