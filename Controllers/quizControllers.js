const quizModal = require('../Models/Quiz')


module.exports.create = async (req, res) => {
    const { topicId, question, options, answer } = req.body

    try {
        const quiz = {
            question,
            options,
            answer
        }
        let quizExists = await quizModal.findOne({ topicId })
        if (quizExists) {
            quizExists.quiz.push(quiz)
            await quizExists.save()
            return res.json({ success: true, 'Message': 'Quiz updated successfully', quiz: quizExists })
        } else {
            let craeteQuiz = new quizModal({ topicId, quiz: [quiz] })
            await craeteQuiz.save()
            return res.json({ success: true, 'Message': 'Quiz updated successfully', quiz: quizExists })
        }

    } catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }

}

module.exports.getall = async (req, res) => {
    try {
        const quiz = await quizModal.find({}).populate('topicId', 'topicName Formula')
        if (!quiz) {
            return res.json({ success: false, 'Message': 'No quiz found' })
        }
        return res.json({ success: true, 'Message': 'Quiz found successfully', quiz })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.getbyTopicid = async (req, res) => {
    try {
        const { topicId } = req.body
        const quiz = await quizModal.findOne({ topicId })
            .populate('topicId', 'topicName formula')

        if (!quiz) {
            return res.json({ success: false, 'Message': 'Requested quiz not found' })
        }
        return res.json({ success: true, 'Message': 'Quiz found successfully', quiz })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.updateQuiz = async (req, res) => {
    try {
        const { topicId, quizid, question, options, answer } = req.body;


        const updateObj = {};
        if (question) updateObj["quiz.$.question"] = question;
        if (options) updateObj["quiz.$.options"] = options;
        if (answer) updateObj["quiz.$.answer"] = answer;

        const quiz = await quizModal.findOneAndUpdate(
            { topicId: topicId, "quiz._id": quizid },
            { $set: updateObj },
            { new: true }
        );


        console.log("Updated Quiz:", quiz);

        if (!quiz) {
            return res.json({ success: false, message: "Requested quiz not found" });
        }

        return res.json({
            success: true,
            message: "Quiz updated successfully",
            quiz,
        });
    } catch (err) {
        return res.json({
            success: false,
            message: "Something went wrong",
            error: err.message,
        });
    }
};

module.exports.remove = async (req, res) => {
    try {
        const { id } = req.body
        const quiz = await quizModal.findByIdAndDelete(id)
        return res.json({ success: true, 'Message': 'Quiz deleted successfully', quiz })
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}

module.exports.removeQuiz = async (req, res) => {
    try {
        const { id, quizid } = req.body;
        const quiz = await quizModal.findByIdAndUpdate(
            id,
            { $pull: { quiz: { _id: quizid } } },
            { new: true }
        );
        if (!quiz) {
            return res.json({ success: false, message: "Requested quiz not found" });
        }
        return res.json({
            success: true,
            message: "Quiz question deleted successfully",
            quiz,
        });
    }
    catch (err) {
        return res.json({ success: false, 'Message': 'Something went wrong', Error: err.message })
    }
}




