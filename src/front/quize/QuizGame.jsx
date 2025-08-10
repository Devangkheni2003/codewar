import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const QuizGame = () => {
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState([]);
    const [selectedOption, setSelectedOption] = useState('');
    const [questionNumber, setQuestionNumber] = useState(1);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [playerName, setPlayerName] = useState('');
    const [level, setLevel] = useState('');
    const { languageId } = useParams();


    useEffect(() => {
        // Fetch initial question and player details
        fetchNextQuestion();
        getPlayerDetails();
    }, []);

    const fetchNextQuestion = async () => {
        try {
            const response = await axios.get('http://localhost/codewar/api/quize.php/'+languageId);
            const { question, options } = response.data;
            setQuestion(question);
            setOptions(options);
            // setTotalQuestions(totalQuestions);
        } catch (error) {
            console.error('Error fetching question:', error);
        }
    };
    console.log(question);
    const getPlayerDetails = async () => {
        try {
            // const response = await axios.get('your_api_endpoint_to_get_player_details');
            // const { playerName, level } = response.data;
            let user = localStorage.getItem('user_data');
            setPlayerName(user.user_name);
            setLevel(user.level);
        } catch (error) {
            console.error('Error fetching player details:', error);
        }
    };

    const handleOptionSelect = (option) => {
        // Disable option selection for 5 seconds after selection
        setSelectedOption(option);
        setTimeout(() => {
            setSelectedOption('');
            setQuestionNumber(questionNumber + 1);
            fetchNextQuestion();
        }, 5000);
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-8 offset-md-2">
                    <div className="card mt-5">
                        <div className="card-body">
                            <h4 className="card-title">Quiz Game</h4>
                            <div className="card-text">
                                <p>Player: {playerName}</p>
                                <p>Level: {level}</p>
                                <p>Question {questionNumber} of</p>
                                <p>{question.question}</p>
                                <div className="options">
                                    {options.map((option, index) => (
                                        <button
                                            key={index}
                                            className={`btn btn-outline-primary btn_quize ${selectedOption === option.options ? 'disabled' : ''}`}
                                            onClick={() => handleOptionSelect(option.options)}
                                            disabled={selectedOption === option.options}
                                        >
                                            {option.options}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizGame;
