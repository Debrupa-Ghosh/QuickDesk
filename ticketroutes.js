const express = require("express");
const router = express.Router();
const Ticket = require("../models/ticket");
const Reply = require("../models/reply");
const Vote = require("../models/vote");

router.post("/create", async (req, res) => {
  const { subject, description, category, userId, attachmentUrl } = req.body;
  const ticket = new Ticket({ subject, description, category, createdBy: userId, attachmentUrl });
  await ticket.save();
  res.json(ticket);
});

router.get("/my-tickets/:userId", async (req, res) => {
  const tickets = await Ticket.find({ createdBy: req.params.userId });
  res.json(tickets);
});

router.post("/:ticketId/reply", async (req, res) => {
  const { ticketId } = req.params;
  const { userId, message, attachmentUrl } = req.body;
  const reply = new Reply({ ticketId, userId, message, attachmentUrl });
  await reply.save();
  res.json(reply);
});

router.post("/:ticketId/vote", async (req, res) => {
  const { ticketId } = req.params;
  const { userId, type } = req.body;
  const existing = await Vote.findOne({ ticketId, userId });
  if (existing) return res.status(400).json({ error: "Already voted" });
  const vote = new Vote({ ticketId, userId, type });
  await vote.save();
  res.json(vote);
});

module.exports = router;