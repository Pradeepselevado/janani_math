const express = require('express')
const router = express()

router.use('/user', require('./Routes/userroute'))
router.use('/quiz', require('./Routes/quizRouter'))
router.use('/leaderBoard', require('./Routes/leaderBoard'))
router.use('/topic', require('./Routes/topic'))

module.exports = router