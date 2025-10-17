const express = require('express')
const router = express.Router()
const { getall, create, getbyTopicid, updateQuiz,remove ,removeQuiz } = require('../Controllers/quizControllers')
router.get('/getall', getall)
router.post('/create', create)
router.post('/getbyTopicid', getbyTopicid)
router.post('/update', updateQuiz)
router.post('/remove', remove)
router.post('/removeQuiz', removeQuiz)

module.exports = router