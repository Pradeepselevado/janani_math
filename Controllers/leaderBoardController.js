const leaderBoardModal = require("../Models/LeaderBoard");

module.exports.create = async (req, res) => {
    const { userId, topicId, scorePoint } = req.body

    try {

        if (!userId || !topicId || !scorePoint) {
            return res.json({
                success: false,
                message: "All fields (userId, topicId, scorePoint) are required."
            })
        }
        const existing = await leaderBoardModal.findOne({ userId, topicId });

        if (existing) {
            if (scorePoint > existing.scorePoint) {
                existing.scorePoint = scorePoint;
                await existing.save();
            }
        } else {
            await leaderBoardModal.create({ userId, topicId, scorePoint });
        }

        return res.json({
            success: true,
            message: "Leaderboard updated successfully"
        });


    } catch (err) {
        return res.json({
            success: false,
            error: err.message
        })
    }

}

module.exports.getAll = async (req, res) => {
    const { topicId } = req.body;

    try {

        const data = await leaderBoardModal.find({
            topicId
        }).populate('userId', 'username gender age email')
            .populate('topicId', 'topicName')
            .sort('scorePoint')

        if (data.length < 0) {
            return res.json({
                success: true,
                message: "No data found"

            })
        }
        return res.json({
            success: true,
            data: data
        })

    } catch (err) {
        return res.json({
            success: false,
            err: err.message
        })
    }

}

module.exports.getAllByUserId = async (req, res) => {
    const { userId } = req.body;

    try {

        const data = await leaderBoardModal.find({
            userId
        }).populate('userId', 'username gender age email')
            .populate('topicId', 'topicName')

        if (data.length < 0) {
            return res.json({
                success: true,
                message: "No data found"

            })
        }
        return res.json({
            success: true,
            data: data
        })

    } catch (err) {
        return res.json({
            success: false,
            err: err.message
        })
    }

}


