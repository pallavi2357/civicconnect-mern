const router = require('express').Router();
const ctrl = require('../controllers/issue.controller');
const { requireAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/categories', ctrl.categories);
router.use(requireAuth);
router.get('/', ctrl.listMyIssues);
router.post('/', upload.single('photo'), ctrl.createIssue);
router.get('/:id', ctrl.getIssue);

module.exports = router;
