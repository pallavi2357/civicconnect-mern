const router = require('express').Router();
const ctrl = require('../controllers/admin.controller');
const { requireAuth, requireAdmin } = require('../middleware/auth');

router.use(requireAuth, requireAdmin);
router.get('/issues', ctrl.listAllIssues);
router.patch('/issues/:id/status', ctrl.updateStatus);
router.get('/stats', ctrl.stats);

module.exports = router;
