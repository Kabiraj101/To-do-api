const router = require('express').Router();
const ctrl = require('../controllers/taskController');
const validateId = require('../middleware/validateId');

router.route('/').post(ctrl.createTask).get(ctrl.getTasks);

router
  .route('/:id')
  .get(validateId, ctrl.getTask)
  .put(validateId, ctrl.updateTask)
  .patch(validateId, ctrl.updateTask)
  .delete(validateId, ctrl.deleteTask);

module.exports = router;
