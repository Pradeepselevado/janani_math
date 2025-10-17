const topicModal = require('../Models/topic')


module.exports.create = async (req, res) => {
    try {
        const { topicName, formula } = req.body
        const topicExists = await topicModal.findOne({ topicName })
        if (topicExists) {
            return res.json({ success: false, 'Message': 'Topic already exists' })
        }
        const topic = new topicModal({ topicName, formula })
        await topic.save()
        return res.json({ success: true, 'Message': 'Topic created successfully', topic:topic })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.getall = async (req, res) => {
    try {
        const topics = await topicModal.find({})
        if (!topics) {
            return res.json({ success: false, 'Message': 'No topics found' })
        }
        return res.json({ success: true, 'Message': 'Topics found successfully', topics })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.getbyid = async (req, res) => {
    try {
        const { id } = req.body
        const topic = await topicModal.findById(id)
        if (!topic) {
            return res.json({ success: false, 'Message': 'Requested topic not found' })
        }
        return res.json({ success: true, 'Message': 'Topic found successfully', topic })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.updateTopic = async (req, res) => {
    try {
        const { id } = req.body
        const { topicName, formula } = req.body
        const updateObj = {}
        if (topicName) updateObj.topicName = topicName
        if (formula) updateObj.formula = formula
        const topic = await topicModal.findByIdAndUpdate(id, updateObj, { new: true })
        if (!topic) {
            return res.json({ success: false, 'Message': 'Requested topic not found' })
        }
        return res.json({ success: true, 'Message': 'Topic updated successfully', topic })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.remove = async (req, res) => {
    try {
        const { id } = req.body
        const topic = await topicModal.findByIdAndDelete(id)
        return res.json({ success: true, 'Message': 'Topic deleted successfully', topic })
    }

    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}


