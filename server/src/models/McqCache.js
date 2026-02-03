const mongoose = require('mongoose');

const McqCacheSchema = new mongoose.Schema({
    pdfHash: {
        type: String,
        required: true,
        index: true
    },
    topic: {
        type: String,
        default: ""
    },
    difficulty: {
        type: String,
        required: true
    },
    mcqs: {
        type: Array, // Store the JSON array of questions
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 60 * 60 * 24 * 7 // Expire after 7 days
    }
});

module.exports = mongoose.model('McqCache', McqCacheSchema);
