const Task = require('../models/Task');

// Only these fields can be set by a client (blocks unexpected fields).
const FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];
const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body && body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ error: 'Task not found' });

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(pick(req.body)); // schema validation runs here
    res.status(201).json(task);
  } catch (err) { next(err); }
};

// GET /api/tasks?completed=true|false
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) {
        return res.status(400).json({ error: 'Query "completed" must be true or false' });
      }
      filter.isCompleted = req.query.completed === 'true';
    }
    res.status(200).json(await Task.find(filter).sort({ createdAt: -1 }));
  } catch (err) { next(err); }
};

// GET /api/tasks/:id
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    return task ? res.status(200).json(task) : notFound(res);
  } catch (err) { next(err); }
};

// PUT or PATCH /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,            // return the updated document
      runValidators: true,  // validate the changes before saving
    });
    return task ? res.status(200).json(task) : notFound(res);
  } catch (err) { next(err); }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    return task ? res.status(204).send() : notFound(res);
  } catch (err) { next(err); }
};
