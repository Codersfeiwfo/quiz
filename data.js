// scripts/data.js

const LEARNING_PATH = [
    {
        id: "HTML_INTRO",
        title: "Introduction to HTML",
        content: "HTML builds the structure of all web pages.",
        rewardPoints: 50,

        quiz: [
            {
                q: "What does HTML stand for?",
                choices: [
                    "Hyper Trainer Marking Language",
                    "HyperText Markup Language",
                    "HighText Machine Language"
                ],
                correctIndex: 1
            },
            {
                q: "Which tag displays the largest heading?",
                choices: ["<h6>", "<header>", "<h1>"],
                correctIndex: 2
            },
            {
                q: "Which element is used to create a paragraph?",
                choices: ["<p>", "<para>", "<text>"],
                correctIndex: 0
            }
        ]
    },

    {
        id: "CSS_INTRO",
        title: "Introduction to CSS",
        content: "CSS styles your web page.",
        rewardPoints: 75,

        quiz: [
            {
                q: "Which CSS property changes text color?",
                choices: ["font-style", "color", "text-size"],
                correctIndex: 1
            },
            {
                q: "Which symbol starts an ID selector?",
                choices: [".", "#", "@"],
                correctIndex: 1
            },
            {
                q: "Which CSS rule makes text bold?",
                choices: ["font-weight: bold", "text-bold: true", "font: bold"],
                correctIndex: 0
            }
        ]
    },

    {
        id: "JS_INTRO",
        title: "Introduction to JavaScript",
        content: "JavaScript adds interactivity to web pages.",
        rewardPoints: 100,

        quiz: [
            {
                q: "Which keyword creates a variable?",
                choices: ["make", "var", "set"],
                correctIndex: 1
            },
            {
                q: "What command prints to the console?",
                choices: ["console.print()", "console.log()", "print.console()"],
                correctIndex: 1
            },
            {
                q: "How do you write a JS comment?",
                choices: ["<!-- comment -->", "// comment", "# comment"],
                correctIndex: 1
            }
        ]
    }
];
