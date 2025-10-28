const mongoose = require('mongoose');

const santoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    frase: {
        type: String,
        required: true,
    },
    imagem: {
        type: String,
        required: true,
    },

})

const SantoModel = mongoose.model('Santo', santoSchema);
module.exports = SantoModel;