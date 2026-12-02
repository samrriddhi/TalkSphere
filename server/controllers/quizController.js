const Quiz = require("../models/Quiz");
const QuizResult = require("../models/QuizResult");
const User = require("../models/User");

const getQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find()
            .populate("lesson", "title language level").select("-questions.correctAnswer");

        res.status(200).json({
            quizzes
        });

    } catch (error) {
        console.error("Get quizzes error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        // Don't send correct answers to frontend
        const safeQuiz = {
            _id: quiz._id,
            title: quiz.title,
            description: quiz.description,
            language: quiz.language,
            level: quiz.level,
            lesson: quiz.lesson,
            questions: quiz.questions.map((question) => ({
                _id: question._id,
                question: question.question,
                options: question.options
            }))
        };

        res.status(200).json({
            quiz: safeQuiz
        });

    } catch (error) {
        console.error("Get quiz error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const submitQuiz = async (req, res) => {
    try {
        const { answers } = req.body;

        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                message: "Answers must be an array"
            });
        }

        let score = 0;

        quiz.questions.forEach((question) => {
            const submittedAnswer = answers.find(
                (answer) =>
                    answer.questionId === question._id.toString()
            );

            if (
                submittedAnswer &&
                submittedAnswer.answer === question.correctAnswer
            ) {
                score++;
            }
        });

        const totalQuestions = quiz.questions.length;

        const percentage =
            totalQuestions === 0
                ? 0
                : Math.round((score / totalQuestions) * 100);

        // XP based on performance
        const xpEarned = Math.round(
            (percentage / 100) * 100
        );

        const result = await QuizResult.create({
            user: req.user,
            quiz: quiz._id,
            score,
            totalQuestions,
            percentage,
            xpEarned
        });

        const user = await User.findById(req.user);

        if (user) {
            user.xp = (user.xp || 0) + xpEarned;
            user.level = Math.floor(user.xp / 500) + 1;

            await user.save();
        }

        res.status(200).json({
            message: "Quiz submitted successfully",
            result: {
                score,
                totalQuestions,
                percentage,
                xpEarned
            },
            user: user
                ? {
                    xp: user.xp,
                    level: user.level
                }
                : null
        });

    } catch (error) {
        console.error("Submit quiz error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    getQuizzes,
    getQuizById,
    submitQuiz
};