const router = require('express').Router();
const ctrl = require('../controllers/courseController');
const { authRequired, requireRole } = require('../middleware/auth');
const { ROLES } = require('../utils/roles');

router.get('/', authRequired(), ctrl.list);
router.post('/', authRequired(), requireRole(ROLES.STAFF), ctrl.create);
router.put('/:id', authRequired(), requireRole(ROLES.STAFF), ctrl.update);
router.delete('/:id', authRequired(), requireRole(ROLES.STAFF), ctrl.remove);

module.exports = router;
