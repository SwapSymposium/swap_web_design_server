const express = require('express')
const router = express.Router();
const { quizSave, startRights, alreadyAttended } = require('../controllers/participantController')

router.post('/alreadyAttended', alreadyAttended);
router.post('/quizSave', quizSave);
router.post('/startRights', startRights);

module.exports = router