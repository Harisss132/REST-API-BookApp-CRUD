const express = require('express');
require('dotenv').config();
const cors = require('cors');
const bukuRoutes = require('./routes/bukuRoute')

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());
app.use('/buku', bukuRoutes)

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`)
});