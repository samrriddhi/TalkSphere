const LessonProgress = require("../models/LessonProgress");
const Lesson = require("../models/Lesson");
const QuizResult = require("../models/QuizResult");
const User = require("../models/User");

const completeLesson = async (req, res) => {
    try {
        const { lessonId } = req.params;

        const lesson = await Lesson.findById(lessonId);

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found"
            });
        }

        const xpReward = 50;

        let progress = await LessonProgress.findOne({
            user: req.user,
            lesson: lessonId
        });

        // If already completed, don't award XP again
        if (progress && progress.completed) {
            return res.status(200).json({
                message: "Lesson already completed",
                progress
            });
        }

        if (!progress) {
            progress = new LessonProgress({
                user: req.user,
                lesson: lessonId
            });
        }

        progress.progress = 100;
        progress.completed = true;
        progress.xpEarned = xpReward;
        progress.completedAt = new Date();

        await progress.save();

        // Add XP to user
        const user = await User.findById(req.user);

        if (user) {
            user.xp = (user.xp || 0) + xpReward;

            // Simple level calculation
            user.level = Math.floor(user.xp / 500) + 1;

            await user.save();
        }

        res.status(200).json({
            message: "Lesson completed successfully",
            progress,
            xpEarned: xpReward,
            totalXP: user ? user.xp : null,
            level: user ? user.level : null
        });

    } catch (error) {
        console.error("Complete lesson error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getMyProgress = async (req, res) => {
    try {
        const progress = await LessonProgress.find({
            user: req.user
        })
            .populate("lesson")
            .sort({ updatedAt: -1 });

        const quizzes = await QuizResult.find({user:req.user}).populate("quiz","title").sort({createdAt:-1});
        const completed = progress.filter(p=>p.completed);
        const totalQuestions = quizzes.reduce((sum,q)=>sum+q.totalQuestions,0);
        const correct = quizzes.reduce((sum,q)=>sum+q.score,0);
        const activity = [...completed.map(p=>({title:p.lesson?.title || "Lesson",type:"lesson",date:p.completedAt,xp:p.xpEarned})),...quizzes.map(q=>({title:q.quiz?.title || "Quiz",type:"quiz",date:q.createdAt,xp:q.xpEarned}))].sort((a,b)=>new Date(b.date)-new Date(a.date));
        const today = new Date().toISOString().slice(0,10);
        res.json({progress,stats:{lessonsCompleted:completed.length,quizzesCompleted:quizzes.length,quizAccuracy:totalQuestions?Math.round(correct/totalQuestions*100):null,xpToday:activity.filter(a=>a.date && new Date(a.date).toISOString().slice(0,10)===today).reduce((sum,a)=>sum+a.xp,0)},activity:activity.slice(0,30)});

    } catch (error) {
        console.error("Get progress error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    completeLesson,
    getMyProgress
};