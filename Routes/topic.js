const express = require('express')
const { Router } = express
const router = Router()

const { create, getall, getbyid, updateTopic, remove } = require('../Controllers/topicController')

router.post('/create', create)
router.get('/getall', getall)
router.post('/getbyid', getbyid)
router.post('/update', updateTopic)
router.post('/remove', remove)
module.exports = router
