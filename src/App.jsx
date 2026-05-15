import { useState, useEffect } from "react";

import logo from "./assets/logo.png";
import brain from "./assets/brain.jpeg";
import google from "./assets/google.png";

const readingQuestions = [
  {
    id: 1,
    level: "easy",
    text: "The solar system consists of planets revolving around the sun.",
    question: "What is the paragraph about?",
    options: ["Animals", "Solar System", "Sports", "Technology"],
    answer: "Solar System",
  },

  {
    id: 2,
    level: "easy",
    text: "Plants need sunlight and water to grow properly.",
    question: "What is the paragraph about?",
    options: ["Cars", "Plants", "Movies", "Computers"],
    answer: "Plants",
  },

  {
    id: 3,
    level: "medium",
    text: "Artificial intelligence enables machines to learn from data.",
    question: "What is the paragraph about?",
    options: ["Cooking", "AI", "Music", "Travel"],
    answer: "AI",
  },

  {
    id: 4,
    level: "hard",
    text: "Quantum entanglement demonstrates correlated particle behavior.",
    question: "What is the paragraph about?",
    options: ["Physics", "Football", "Painting", "Food"],
    answer: "Physics",
  },

  {
    id: 5,
    level: "easy",
    text: "Water evaporates when heated by the sun.",
    question: "What is the paragraph about?",
    options: ["Rain Cycle", "Basketball", "Cars", "Internet"],
    answer: "Rain Cycle",
  },

  {
    id: 6,
    level: "medium",
    text: "Cybersecurity protects systems from digital attacks.",
    question: "What is the paragraph about?",
    options: ["Music", "Security", "Biology", "Travel"],
    answer: "Security",
  },

  {
    id: 7,
    level: "hard",
    text: "Neurons communicate through electrochemical impulses.",
    question: "What is the paragraph about?",
    options: ["Astronomy", "Brain", "Cooking", "Finance"],
    answer: "Brain",
  },
];

function App() {

  const getRandomQuestion = () => {

    const randomIndex = Math.floor(
      Math.random() * readingQuestions.length
    );

    return readingQuestions[randomIndex];
  };

  const [page, setPage] = useState("welcome");

  const [currentQuestion, setCurrentQuestion] =
    useState(getRandomQuestion());

  const [answers, setAnswers] = useState({
    quiz: "",
    difficulty: "",
    simplify: "",
  });

  const [score, setScore] = useState(0);

  const [timeTaken, setTimeTaken] = useState(0);

  const [dyslexiaMode, setDyslexiaMode] = useState(false);

  const bgStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${brain})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  useEffect(() => {

    if (
      page === "quiz" ||
      page === "difficulty" ||
      page === "simplify"
    ) {

      const timerInterval = setInterval(() => {

        setTimeTaken((prev) => prev + 1);

      }, 1000);

      return () => clearInterval(timerInterval);

    }

  }, [page]);

  const optionClass = (selected) =>
    `px-10 py-5 rounded-full text-xl md:text-2xl font-bold transition duration-300 shadow-xl
    ${
      selected
        ? "bg-cyan-400 text-black scale-105 ring-4 ring-white"
        : "bg-cyan-200 hover:bg-cyan-300 text-black hover:scale-105"
    }`;

  const selectAnswer = (question, answer, correctAnswer) => {

    if (!answers[question]) {

      setAnswers((prev) => ({
        ...prev,
        [question]: answer,
      }));

      if (answer === correctAnswer) {
        setScore((prev) => prev + 1);
      }
    }
  };

  const restartTest = () => {

    setCurrentQuestion(getRandomQuestion());

    setAnswers({
      quiz: "",
      difficulty: "",
      simplify: "",
    });

    setScore(0);

    setTimeTaken(0);

    setPage("welcome");
  };

  return (

    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={
        page === "welcome" ||
        page === "signup" ||
        page === "login"
          ? bgStyle
          : { backgroundColor: "#005F73" }
      }
    >

      <div
        className={`w-full max-w-6xl bg-[#065d75]/40 backdrop-blur-md rounded-[40px] p-6 md:p-10 text-white shadow-2xl relative overflow-hidden border border-white/20 ${
          dyslexiaMode
            ? "font-mono tracking-wider leading-loose"
            : ""
        }`}
      >

        {/* LOGO */}
        <div className="absolute top-6 left-6">

          <img
            src={logo}
            alt="logo"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shadow-xl"
          />

        </div>

        {/* FONT TOGGLE */}
        <div className="absolute top-6 right-6">

          <button
            onClick={() => setDyslexiaMode(!dyslexiaMode)}
            className="bg-cyan-400 hover:bg-cyan-300 text-black px-5 py-3 rounded-full font-bold shadow-xl transition"
          >
            {dyslexiaMode
              ? "Normal Font"
              : "Dyslexia Font"}
          </button>

        </div>

        {/* WELCOME PAGE */}
        {page === "welcome" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <h1 className="text-4xl md:text-6xl font-bold mb-8">
              WELCOME TO NEUROSYNC!
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-16">
              Understanding matters more than speed.
            </p>

            <button
              onClick={() => setPage("signup")}
              className="bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl md:text-3xl font-bold shadow-2xl"
            >
              Sign Up
            </button>

            <p className="mt-10 text-xl md:text-2xl">

              Already have an account?

              <span
                onClick={() => setPage("login")}
                className="ml-3 cursor-pointer text-cyan-200 font-bold hover:text-white transition duration-300"
              >
                Login
              </span>

            </p>

          </div>
        )}

        {/* SIGNUP */}
        {page === "signup" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <button className="bg-white/90 hover:bg-white hover:scale-105 transition duration-300 px-10 py-4 rounded-full text-xl md:text-2xl mb-12 shadow-xl flex items-center gap-4 text-black font-bold">

              <img
                src={google}
                alt="google"
                className="w-8 h-8"
              />

              Sign up with Google

            </button>

            <div className="flex items-center gap-4 w-full max-w-3xl mb-12">

              <div className="flex-1 h-[2px] bg-white"></div>

              <p className="text-white font-bold text-lg md:text-2xl whitespace-nowrap">
                Continue with Email
              </p>

              <div className="flex-1 h-[2px] bg-white"></div>

            </div>

            <div className="flex flex-col gap-6 w-full items-center">

              <input
                type="text"
                placeholder="Enter your name"
                className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90"
              />

              <input
                type="text"
                placeholder="Enter username"
                className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90"
              />

              <input
                type="email"
                placeholder="Enter email"
                className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90"
              />

              <input
                type="password"
                placeholder="Enter password"
                className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90"
              />

              <button
                onClick={() => setPage("personalize")}
                className="bg-black/80 hover:bg-black hover:scale-105 transition duration-300 px-16 py-4 rounded-full text-2xl md:text-3xl font-bold mt-4 shadow-xl"
              >
                Create Account
              </button>

            </div>

          </div>
        )}

        {/* LOGIN */}
        {page === "login" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <h1 className="text-4xl md:text-5xl font-bold mb-12">
              Login to NeuroSync
            </h1>

            <button className="bg-white/90 hover:bg-white hover:scale-105 transition duration-300 px-10 py-4 rounded-full text-xl md:text-2xl mb-8 shadow-xl flex items-center gap-4 text-black font-bold">

              <img
                src={google}
                alt="google"
                className="w-8 h-8"
              />

              Login with Google

            </button>

            <input
              type="text"
              placeholder="Username or Email"
              className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90 mb-6"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-[90%] md:w-[70%] p-5 rounded-full text-black text-xl outline-none bg-white/90 mb-10"
            />

            <button
              onClick={() => setPage("personalize")}
              className="bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              LOGIN
            </button>

          </div>
        )}

        {/* PERSONALIZE */}
        {page === "personalize" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <h1 className="text-4xl md:text-5xl font-bold mb-16">
              Let’s Personalize Your Reading Experience
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-20">
              This quick test will help us adjust content for you
            </p>

            <div className="text-xl md:text-2xl font-semibold mb-16">
              <p>✓ Takes 2–3 minutes</p>
              <p>✓ No right/wrong answers</p>
              <p>✓ Private & secure</p>
            </div>

            <button
              onClick={() => {
                setCurrentQuestion(getRandomQuestion());
                setTimeTaken(0);
                setPage("paragraph");
              }}
              className="bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-20 py-5 rounded-full text-2xl md:text-3xl font-bold shadow-2xl"
            >
              START TEST
            </button>

          </div>
        )}

        {/* PARAGRAPH */}
        {page === "paragraph" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center px-6">

            <h1 className="text-4xl md:text-5xl font-bold mb-10">
              Read the paragraph below
            </h1>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 max-w-5xl shadow-xl">

              <p className="text-2xl md:text-3xl font-semibold leading-relaxed">
                {currentQuestion.text}
              </p>

            </div>

            <button
              onClick={() => setPage("quiz")}
              className="mt-16 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              NEXT
            </button>

          </div>
        )}

        {/* QUIZ */}
        {page === "quiz" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <div className="bg-white/10 px-8 py-4 rounded-full mb-10 shadow-xl">

              <p className="text-xl md:text-2xl font-bold">
                Time Taken: {timeTaken}s
              </p>

            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-12">
              {currentQuestion.question}
            </h1>

            <div className="grid md:grid-cols-2 gap-10">

              {currentQuestion.options.map((option, index) => (

                <button
                  key={index}
                  onClick={() =>
                    selectAnswer(
                      "quiz",
                      option,
                      currentQuestion.answer
                    )
                  }
                  className={optionClass(
                    answers.quiz === option
                  )}
                >
                  {option}
                </button>

              ))}

            </div>

            <button
              onClick={() => setPage("difficulty")}
              className="mt-16 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              NEXT
            </button>

          </div>
        )}

        {/* DIFFICULTY */}
        {page === "difficulty" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <div className="bg-white/10 px-8 py-4 rounded-full mb-10 shadow-xl">

              <p className="text-xl md:text-2xl font-bold">
                Time Taken: {timeTaken}s
              </p>

            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-16">
              Word Difficulty Test
            </h1>

            <div className="bg-white/10 rounded-3xl p-10 max-w-5xl shadow-xl">

              <p className="text-2xl md:text-3xl font-semibold">
                The phenomenon of entanglement demonstrates complex interaction.
              </p>

            </div>

            <p className="text-xl md:text-2xl text-gray-300 mt-12 mb-12">
              Do you understand the sentence?
            </p>

            <div className="grid md:grid-cols-2 gap-10">

              {["Yes", "No", "Partially", "Not at all"].map((option) => (

                <button
                  key={option}
                  onClick={() =>
                    selectAnswer(
                      "difficulty",
                      option,
                      "Yes"
                    )
                  }
                  className={optionClass(
                    answers.difficulty === option
                  )}
                >
                  {option}
                </button>

              ))}

            </div>

            <button
              onClick={() => setPage("simplify")}
              className="mt-16 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              NEXT
            </button>

          </div>
        )}

        {/* SIMPLIFY */}
        {page === "simplify" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <div className="bg-white/10 px-8 py-4 rounded-full mb-10 shadow-xl">

              <p className="text-xl md:text-2xl font-bold">
                Time Taken: {timeTaken}s
              </p>

            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-16">
              Simplification Preference
            </h1>

            <div className="bg-white/10 rounded-3xl p-10 shadow-xl max-w-5xl mb-12">

              <p className="text-2xl md:text-3xl mb-8">
                A: The particles maintain reciprocal correlation.
              </p>

              <p className="text-2xl md:text-3xl text-cyan-200">
                B: The particles stay connected.
              </p>

            </div>

            <div className="flex flex-col md:flex-row gap-10">

              <button
                onClick={() =>
                  selectAnswer("simplify", "A", "B")
                }
                className={optionClass(
                  answers.simplify === "A"
                )}
              >
                A
              </button>

              <button
                onClick={() =>
                  selectAnswer("simplify", "B", "B")
                }
                className={optionClass(
                  answers.simplify === "B"
                )}
              >
                B
              </button>

            </div>

            <button
              onClick={() => setPage("score")}
              className="mt-16 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              FINISH
            </button>

          </div>
        )}

        {/* SCORE */}
        {page === "score" && (

          <div className="flex flex-col items-center justify-center min-h-[700px] text-center">

            <h1 className="text-5xl md:text-6xl font-bold mb-16">
              Score Card
            </h1>

            <div className="grid md:grid-cols-4 gap-10 mb-20">

              <div className="bg-white/10 rounded-3xl p-10 shadow-xl">

                <div className="w-32 h-32 bg-cyan-400 rounded-full flex items-center justify-center text-5xl font-bold mx-auto">
                  {score}
                </div>

                <p className="text-2xl font-bold mt-6">
                  Correct
                </p>

              </div>

              <div className="bg-white/10 rounded-3xl p-10 shadow-xl">

                <div className="w-32 h-32 bg-cyan-400 rounded-full flex items-center justify-center text-5xl font-bold mx-auto">
                  3
                </div>

                <p className="text-2xl font-bold mt-6">
                  Total
                </p>

              </div>

              <div className="bg-white/10 rounded-3xl p-10 shadow-xl">

                <div className="w-32 h-32 bg-cyan-400 rounded-full flex items-center justify-center text-5xl font-bold mx-auto">
                  {3 - score}
                </div>

                <p className="text-2xl font-bold mt-6">
                  Wrong
                </p>

              </div>

              <div className="bg-white/10 rounded-3xl p-10 shadow-xl">

                <div className="w-32 h-32 bg-cyan-400 rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                  {timeTaken}s
                </div>

                <p className="text-2xl font-bold mt-6">
                  Time Taken
                </p>

              </div>

            </div>

            <div className="bg-white/10 rounded-3xl p-10 max-w-4xl shadow-xl mb-12">

              <p className="text-2xl md:text-3xl font-bold leading-relaxed">

                {score >= 2
                  ? "You prefer simplified content and adaptive reading support."
                  : "We recommend enabling guided reading assistance."}

              </p>

            </div>

            <button
              onClick={restartTest}
              className="bg-cyan-500 hover:bg-cyan-400 hover:scale-105 transition duration-300 px-16 py-5 rounded-full text-2xl font-bold"
            >
              Retake Test
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;