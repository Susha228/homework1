import mongoose from "mongoose"

const animalShema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    }
})

const AnimalModel = mongoose.model('animals', animalShema)

export default AnimalModel