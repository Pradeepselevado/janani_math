
const mongoose = require("mongoose")


const { Schema, model } = mongoose
const leaderBoardScheme = new Schema({
    userId: { type: mongoose.Types.ObjectId, ref: "user" },
    topicId: { type: mongoose.Types.ObjectId, ref: "topic" },
    scorePoint: { type: Number },
})
module.exports = model("leaderBoard", leaderBoardScheme)