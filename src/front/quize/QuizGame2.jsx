import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Quizegame.css';
import { NavLink, useNavigate, useParams } from 'react-router-dom';

function QuizGame2() {

    const { languageId, mode } = useParams();
    const MAX_QUESTIONS = 5;

    const [correctAns, setCorrectAns] = useState(0);
    const [incorrectAns, setIncorrectAns] = useState(0);
    const [questionNum, setQuestionNum] = useState(0);
    const [question, setQuestion] = useState("");
    const [answersArray, setAnswersArray] = useState([]);
    const [correctAnsIndex, setCorrectAnsIndex] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [firstGame, setFirstGame] = useState(true);
    const [questions, setQuestions] = useState([]);
    const navigate = useNavigate();

    let login_user = JSON.parse(localStorage.getItem("login_user"));

    const fetchQuestions = async () => {
        try {
            const response = await axios.get('http://localhost/codewar/api/quize.php/' + languageId + '/' + mode);
            if (response.data) {
                setQuestions(response.data);
                setFirstGame(false);
            } else {
                console.error('Empty response or invalid data format');
            }

        } catch (error) {
            console.error('Error fetching questions:', error);
        }
    };

    useEffect(() => {
        if (firstGame) {
            fetchQuestions();
        } else {
            pickQuestion();
        }
    }, [firstGame]);

    const handleClick = (id) => {
        if (id === correctAnsIndex) {
            setCorrectAns(correctAns + 1);
        } else {
            setIncorrectAns(incorrectAns + 1);
        }

        if (questionNum >= MAX_QUESTIONS) {
            setGameOver(true);
            return;
        }

        setTimeout(pickQuestion, 300);
    };

    const pickQuestion = () => {
        if (questions.length > 0) {
            const idx = Math.floor(Math.random() * questions.length);
            const questionObj = questions[idx];

            setQuestionNum(questionNum + 1);
            setQuestion(questionObj.question);
            setAnswersArray(questionObj.answers);
            setCorrectAnsIndex(questionObj.correctIndex);

            setQuestions(questions.filter((_, index) => index !== idx));
        } else {
            setGameOver(true);
        }
    };

    const newGame = () => {
        setFirstGame(true);
        setGameOver(false);
        setQuestionNum(0);
        setCorrectAns(0);
        setIncorrectAns(0);
    };

    const updateLevel = async() => {
        try {
            const response = await axios.post('http://localhost/codewar/api/quize.php',{
                language:languageId,mode:mode,user_id:login_user.id,score:correctAns
            });
            if (response.data) {
                setFirstGame(true);
                setGameOver(false);
                setQuestionNum(0);
                setCorrectAns(0);
                setIncorrectAns(0);
                if(mode == "hard"){
                    navigate(`/acheivement`);
                }else{
                    navigate(`/quize/${languageId}/${response.data.success}`);
                }
            } else {
                console.error('Empty response or invalid data format');
            }

        } catch (error) {
            console.error('Error fetching questions:', error);
        }
    }

    return (
        <div id="quizegame">
            <div id="outer">
                <div id="quize_main">
                    {firstGame ? (
                        <>
                            <div id="question">Welcome to CodeWar Quiz Game</div>
                            <button onClick={newGame} className='btn_quize'>Start New Game</button>
                            <br /><br />
                        </>
                    ) : gameOver ? (
                        <>
                            <div id="question">GAME OVER</div>
                            <div id="answers-group" className='m-auto row'>
                                <button onClick={newGame} className='btn_quize'>Try Again</button>
                            </div>
                            <div id="score-group">
                                <div className="scores">Correct: {correctAns}</div>
                                <div className="scores right">Incorrect: {incorrectAns}</div>
                            </div>
                            {correctAns && correctAns >= 3 ?
                                <div id="answers-group" className='m-auto mt-4 row'>
                                    {mode !== 'hard' ?
                                        <button onClick={updateLevel} className='btn_quize bg-info'>Next Level</button>
                                        : 
                                        <button onClick={updateLevel} className='btn_quize bg-info'>Get Certificate for winning the quiz of {languageId} </button>}
                                </div>
                                :
                                ''
                            }
                        </>
                    ) : (
                        <>
                            <div id="question" style={{ whiteSpace: 'pre-wrap',textAlign:'left' }}>{question}</div>
                            <div id="answers-group" className='m-auto row'>
                                {answersArray.map((answer, index) => (
                                    <button
                                        key={index}
                                        className="noselect btn_quize"
                                        onClick={() => handleClick(index)}
                                    >
                                        {answer}
                                    </button>
                                ))}
                            </div>
                            <div id="question-number">
                                Question number: &nbsp; {questionNum} &nbsp; of &nbsp; {MAX_QUESTIONS}
                            </div>
                            <div id="score-group">
                                <div className="scores">Correct: {correctAns}</div>
                                <div className="scores right">Incorrect: {incorrectAns}</div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default QuizGame2;
