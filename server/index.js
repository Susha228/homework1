import express from "express";
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from "body-parser";
import mongoose from "mongoose";
import AnimalModel from "./AnimalModel.js";


const app = express()
const PORT = 3000;

app.use(
    cors({
        origin: "*",
        methods: 'GET, PATCH, POST, DELETE'
    })
)
app.use(bodyParser.json())
dotenv.config()
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

app.get('/animals', async (req, res) => {
    try {
        const animals = await AnimalModel.find();
        res.json(animals);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка при получении данных' });
    }
})



















app.listen(PORT, () => {
    console.log(`Server listen on localhost:${PORT}`)
})