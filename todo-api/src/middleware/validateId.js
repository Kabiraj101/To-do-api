const mongoose = require('mongoose');

// Rejects malformed ids with 400 before they reach the controller.
module.exports = (req, res, next) =>
  mongoose.isValidObjectId(req.params.id)
    ? next()
    : res.status(400).json({ error: 'Invalid task id format' });
