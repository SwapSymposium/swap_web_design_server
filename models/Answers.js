const mongoose = require('mongoose');

const answersSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    answers: {
        0: { type: String },
        1: { type: String },
        2: { type: String },
        3: { type: String },
        4: { type: String },
        5: { type: String },
        6: { type: String },
        7: { type: String },
        8: { type: String },
        9: { type: String },
        10: { type: String },
        11: { type: String },
        12: { type: String },
        13: { type: String },
        14: { type: String }
    }
}, { timestamps: true });

module.exports = mongoose.model("Answer", answersSchema);