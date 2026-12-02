const mongoose = require("mongoose");
require("dotenv").config();

const Lesson = require("../models/Lesson");

const lessons = [
    {
        title: "French Greetings",
        description: "Learn the most common French greetings and expressions.",
        language: "French",
        level: "Beginner",
        category: "Greetings",
        content:
            "Start a conversation in French with simple greetings such as Bonjour, Salut, and Bonsoir.",
        vocabulary: [
            {
                word: "Bonjour",
                meaning: "Hello / Good morning"
            },
            {
                word: "Salut",
                meaning: "Hi / Bye"
            },
            {
                word: "Bonsoir",
                meaning: "Good evening"
            },
            {
                word: "Merci",
                meaning: "Thank you"
            }
        ]
    },

    {
        title: "Introducing Yourself",
        description: "Learn how to introduce yourself in French.",
        language: "French",
        level: "Beginner",
        category: "Conversation",
        content:
            "Practice saying your name, where you are from, and asking another person about themselves.",
        vocabulary: [
            {
                word: "Je m'appelle",
                meaning: "My name is"
            },
            {
                word: "Enchanté",
                meaning: "Nice to meet you"
            },
            {
                word: "Je suis",
                meaning: "I am"
            },
            {
                word: "D'où viens-tu ?",
                meaning: "Where are you from?"
            }
        ]
    },

    {
        title: "Ordering at a Restaurant",
        description: "Learn useful French phrases for ordering food.",
        language: "French",
        level: "Intermediate",
        category: "Restaurant",
        content:
            "Learn how to ask for a menu, order food and drinks, and ask for the bill.",
        vocabulary: [
            {
                word: "Le menu",
                meaning: "The menu"
            },
            {
                word: "Je voudrais",
                meaning: "I would like"
            },
            {
                word: "L'addition",
                meaning: "The bill"
            },
            {
                word: "De l'eau",
                meaning: "Some water"
            }
        ]
    },

    {
        title: "Spanish Greetings",
        description: "Learn common Spanish greetings and everyday expressions.",
        language: "Spanish",
        level: "Beginner",
        category: "Greetings",
        content:
            "Practice basic Spanish greetings and polite expressions used in everyday conversations.",
        vocabulary: [
            {
                word: "Hola",
                meaning: "Hello"
            },
            {
                word: "Buenos días",
                meaning: "Good morning"
            },
            {
                word: "Buenas noches",
                meaning: "Good night"
            },
            {
                word: "Gracias",
                meaning: "Thank you"
            }
        ]
    },

    {
        title: "Spanish Introductions",
        description: "Learn how to introduce yourself and meet someone new.",
        language: "Spanish",
        level: "Beginner",
        category: "Conversation",
        content:
            "Practice introducing yourself, asking someone's name, and responding naturally.",
        vocabulary: [
            {
                word: "Me llamo",
                meaning: "My name is"
            },
            {
                word: "Mucho gusto",
                meaning: "Nice to meet you"
            },
            {
                word: "¿Cómo te llamas?",
                meaning: "What is your name?"
            },
            {
                word: "Soy de",
                meaning: "I am from"
            }
        ]
    },

    {
        title: "Spanish Travel Essentials",
        description: "Learn useful Spanish phrases for travelling.",
        language: "Spanish",
        level: "Intermediate",
        category: "Travel",
        content:
            "Practice phrases for asking directions, finding transportation, and communicating while travelling.",
        vocabulary: [
            {
                word: "¿Dónde está...?",
                meaning: "Where is...?"
            },
            {
                word: "La estación",
                meaning: "The station"
            },
            {
                word: "El aeropuerto",
                meaning: "The airport"
            },
            {
                word: "¿Cuánto cuesta?",
                meaning: "How much does it cost?"
            }
        ]
    }
];

const seedLessons = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        for (const item of lessons) {
            await Lesson.updateOne({title:item.title,language:item.language}, {$setOnInsert:item}, {upsert:true,runValidators:true});
        }

        console.log(`${lessons.length} lessons ensured successfully`);

        await mongoose.disconnect();

        console.log("MongoDB connection closed");
    } catch (error) {
        console.error("Seeding failed:", error);

        process.exit(1);
    }
};

seedLessons();