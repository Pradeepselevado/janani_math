const mongoose = require('mongoose')
const { Schema, model } = mongoose

const topicSchema = new Schema({
    topicName: { type: String},
    formula: { type: String },
})

module.exports = model('topic', topicSchema)


