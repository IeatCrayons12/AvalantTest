const express = require('express');
const app = express();
app.use(express.json());

app.use('/posts', require('./routes/posts'));

app.listen(3005, () => console.log('Server running on port 3005'));

process.on('uncaughtException', (err) => console.error(err));