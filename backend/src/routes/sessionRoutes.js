const express = require('express');
const router = express.Router();
const {
  createSession,
  getSession,
  joinSession,
  getAllSessions,
  endSession,
  deleteSession,
  getSessionStats,
  healthCheck
} = require('../controllers/sessionController');

router.post('/create', createSession);
router.get('/:unique_id', getSession);
router.post('/:unique_id/join', joinSession);
router.get('/', getAllSessions);
router.patch('/:unique_id/end', endSession);
router.delete('/:unique_id', deleteSession);
router.get('/:unique_id/stats', getSessionStats);


router.get('/health', healthCheck);

module.exports = router;