let QuestionBook = [
    {
        id: "Qa1",
        Question: "What Matters most to You in Any Connection?😊",
        Options: ["Trust", "Comfort", "Mutual Respect", "Understanding", "💖"],
        CorrectAnswer: "💖"
    },
    {
        id: "Qa2",
        Question: "How do you prefer a bond to grow?",
        Options: ["Slow and naturally", "Through Honest Conversations", "Step by Step with trust", "Without Pressure", "💖"],
        CorrectAnswer: "💖"
    },
    {
        id: "Qa3",
        Question: "When something feels unclear, what helps you most?💬",
        Options: ["Calm Communication", "Tallking Time", "Giving Space", "Find Peaceful Understanding", "💖"],
        CorrectAnswer: "💖"
    },
    {
        id: "Qa4",
        Question: "What Makes You Feel Most Comfortable around Someone?",
        Options: ["Being Listened To", "Feeling Respected", "Being Accepted", "Feeling Emotionally Safe", "💕"],
        CorrectAnswer: "💕"
    },
    {
        id: "Qa5",
        Question: "What do you value most in Person?💕",
        Options: ["Honesty", "Consistency", "Emotional Maturity", "Kindness", "❤️"],
        CorrectAnswer: "❤️"
    },
    {
        id: "Qa6",
        Question: "How do you Usually Show Care for Someone?💕",
        Options: ["Through Actions", "Through Words", "By Being Present", "By Supporting Them", "❤️"],
        CorrectAnswer: "❤️"
    },
    {
        id: "Qa7",
        Question: "How would you like a meaningful connection begin?💕",
        Options: ["Friendship First", "Getting to Know Slowly", "Letting Things Flow", "With Clear Communication", "❤️"],
        CorrectAnswer: "❤️"
    },
    {
        id: "Qa8",
        Question: "Will You Be My Valentine?💕",
        Options: ["Yes❤️", "No💔"],
        CorrectAnswer: "Yes❤️"
    }
];

let Questionelement = document.getElementById("Questions");
let Optionselement = document.getElementById("Options");

let currentQuestion = 0;
let correctCount = 0;

function displayQuestion() {
    let { Question, Options, CorrectAnswer } = QuestionBook[currentQuestion];

    Questionelement.textContent = Question;
    Optionselement.innerHTML = "";

    Options = shuffleQuestion([...Options]);

    Options.forEach((opt) => {
        let btn = document.createElement("button");
        btn.textContent = opt;
        btn.className = "Optionsbtn";
        Optionselement.append(btn);

        btn.addEventListener("click", () => {
            if (
                currentQuestion === QuestionBook.length - 1 &&
                opt === "No💔"
            ) {
                // alert("Oops 😜 NO is not an option here 💖");
                moveButtonRandomly(btn);
                return;
            }

            if (opt === CorrectAnswer) {
                btn.style.backgroundColor = "green";
                correctCount++;
            } else {
                btn.style.backgroundColor = "red";
            }

            document
                .querySelectorAll(".Optionsbtn")
                .forEach(b => b.disabled = true);

            setTimeout(nextQuestion, 1000);
        });
    });
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion === QuestionBook.length) {
        Optionselement.innerHTML = "";

        if (correctCount === QuestionBook.length) {
            Questionelement.textContent = "You Are My Valentine!!! 🥳💖🥰";
        } else {
            Questionelement.textContent = "Still Cute… But Not Valentine 😜💔";
        }
        return;
    }

    displayQuestion();
}

function shuffleQuestion(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function moveButtonRandomly(btn) {
    btn.style.position = "absolute";

    let x = Math.random() * (window.innerWidth - btn.offsetWidth);
    let y = Math.random() * (window.innerHeight - btn.offsetHeight);

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

displayQuestion();
