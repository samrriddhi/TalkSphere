const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "../.env")
});
const Quiz = require("../models/Quiz");
const Lesson = require("../models/Lesson");

const seedQuizzes = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        const lessons = await Lesson.find();

        if (lessons.length === 0) {
            console.log("No lessons found. Seed lessons first.");
            process.exit(1);
        }

        const frenchGreetings = lessons.find(
            (lesson) => lesson.title === "French Greetings"
        );

        const frenchIntroductions = lessons.find(
            (lesson) => lesson.title === "Introducing Yourself"
        );

        const restaurant = lessons.find(
            (lesson) => lesson.title === "Ordering at a Restaurant"
        );

        const spanishGreetings = lessons.find(
            (lesson) => lesson.title === "Spanish Greetings"
        );

        const spanishIntroductions = lessons.find(
            (lesson) => lesson.title === "Spanish Introductions"
        );

        const spanishTravel = lessons.find(
            (lesson) => lesson.title === "Spanish Travel Essentials"
        );

        const quizzes = [
            {
                title: "French Greetings Quiz",
                description: "Test your knowledge of common French greetings.",
                language: "French",
                level: "Beginner",
                lesson: frenchGreetings._id,
                questions: [
                    {
                        question: "What does 'Bonjour' mean?",
                        options: [
                            "Hello",
                            "Good night",
                            "Thank you",
                            "Goodbye"
                        ],
                        correctAnswer: "Hello"
                    },
                    {
                        question: "What does 'Merci' mean?",
                        options: [
                            "Please",
                            "Thank you",
                            "Hello",
                            "Good morning"
                        ],
                        correctAnswer: "Thank you"
                    },
                    {
                        question: "Which phrase means 'Good evening'?",
                        options: [
                            "Salut",
                            "Bonjour",
                            "Bonsoir",
                            "Merci"
                        ],
                        correctAnswer: "Bonsoir"
                    }
                ]
            },

            {
                title: "French Introduction Quiz",
                description: "Test your ability to introduce yourself in French.",
                language: "French",
                level: "Beginner",
                lesson: frenchIntroductions._id,
                questions: [
                    {
                        question: "What does 'Je m'appelle' mean?",
                        options: [
                            "I am from",
                            "My name is",
                            "Nice to meet you",
                            "Where are you?"
                        ],
                        correctAnswer: "My name is"
                    },
                    {
                        question: "What does 'Enchanté' mean?",
                        options: [
                            "Thank you",
                            "Goodbye",
                            "Nice to meet you",
                            "Good evening"
                        ],
                        correctAnswer: "Nice to meet you"
                    },
                    {
                        question: "What does 'Je suis' mean?",
                        options: [
                            "I am",
                            "I want",
                            "I have",
                            "I know"
                        ],
                        correctAnswer: "I am"
                    }
                ]
            },

            {
                title: "Restaurant French Quiz",
                description: "Test useful French restaurant vocabulary.",
                language: "French",
                level: "Intermediate",
                lesson: restaurant._id,
                questions: [
                    {
                        question: "What does 'Je voudrais' mean?",
                        options: [
                            "I would like",
                            "I don't know",
                            "Where is it?",
                            "Thank you"
                        ],
                        correctAnswer: "I would like"
                    },
                    {
                        question: "What does 'L'addition' mean?",
                        options: [
                            "The menu",
                            "The table",
                            "The bill",
                            "The restaurant"
                        ],
                        correctAnswer: "The bill"
                    },
                    {
                        question: "What does 'De l'eau' mean?",
                        options: [
                            "Some food",
                            "Some water",
                            "Some coffee",
                            "Some juice"
                        ],
                        correctAnswer: "Some water"
                    }
                ]
            },

            {
                title: "Spanish Greetings Quiz",
                description: "Test your knowledge of basic Spanish greetings.",
                language: "Spanish",
                level: "Beginner",
                lesson: spanishGreetings._id,
                questions: [
                    {
                        question: "What does 'Hola' mean?",
                        options: [
                            "Hello",
                            "Thank you",
                            "Goodbye",
                            "Please"
                        ],
                        correctAnswer: "Hello"
                    },
                    {
                        question: "What does 'Gracias' mean?",
                        options: [
                            "Hello",
                            "Good morning",
                            "Thank you",
                            "Good night"
                        ],
                        correctAnswer: "Thank you"
                    },
                    {
                        question: "What does 'Buenos días' mean?",
                        options: [
                            "Good morning",
                            "Good evening",
                            "Goodbye",
                            "Hello"
                        ],
                        correctAnswer: "Good morning"
                    }
                ]
            },

            {
                title: "Spanish Introduction Quiz",
                description: "Test your Spanish introduction skills.",
                language: "Spanish",
                level: "Beginner",
                lesson: spanishIntroductions._id,
                questions: [
                    {
                        question: "What does 'Me llamo' mean?",
                        options: [
                            "I am from",
                            "My name is",
                            "I like",
                            "I live"
                        ],
                        correctAnswer: "My name is"
                    },
                    {
                        question: "What does 'Mucho gusto' mean?",
                        options: [
                            "Nice to meet you",
                            "Thank you",
                            "See you later",
                            "Good morning"
                        ],
                        correctAnswer: "Nice to meet you"
                    },
                    {
                        question: "What does 'Soy de' mean?",
                        options: [
                            "I am from",
                            "I want",
                            "I have",
                            "I speak"
                        ],
                        correctAnswer: "I am from"
                    }
                ]
            },

            {
                title: "Spanish Travel Quiz",
                description: "Test your Spanish travel vocabulary.",
                language: "Spanish",
                level: "Intermediate",
                lesson: spanishTravel._id,
                questions: [
                    {
                        question: "What does '¿Dónde está...?' mean?",
                        options: [
                            "How much is it?",
                            "Where is...?",
                            "What is this?",
                            "Who are you?"
                        ],
                        correctAnswer: "Where is...?"
                    },
                    {
                        question: "What does 'La estación' mean?",
                        options: [
                            "The airport",
                            "The hotel",
                            "The station",
                            "The restaurant"
                        ],
                        correctAnswer: "The station"
                    },
                    {
                        question: "What does '¿Cuánto cuesta?' mean?",
                        options: [
                            "Where is it?",
                            "How much does it cost?",
                            "What time is it?",
                            "Can I help you?"
                        ],
                        correctAnswer: "How much does it cost?"
                    }
                ]
            }
        ];

        for (const item of quizzes) {
            await Quiz.updateOne({title:item.title,language:item.language}, {$setOnInsert:item}, {upsert:true,runValidators:true});
        }

        console.log(`${quizzes.length} quizzes ensured successfully`);

        await mongoose.disconnect();

        console.log("MongoDB connection closed");
    } catch (error) {
        console.error("Quiz seeding failed:", error);

        process.exit(1);
    }
};

seedQuizzes();