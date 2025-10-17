const express = require("express");
const { Router } = express
const router = Router()


const { create, getAll, getAllByUserId } = require("../Controllers/leaderBoardController")

router.post("/create", create)
router.post("/getAll", getAll)
router.post("/getAllByUserId", getAllByUserId)

module.exports = router


