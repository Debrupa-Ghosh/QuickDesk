const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: { type: String, enum: ["up", "down"] },
});
module.exports = mongoose.model("Vote", voteSchema);