import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Quize_Language = () => {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [selectedDifficulties, setSelectedDifficulties] = useState({});
    let login_user = JSON.parse(localStorage.getItem("login_user"));

    useEffect(() => {
        getBooksData();
    }, []);

    function getBooksData() {
        axios.get(`http://localhost/codewar/api/languages.php/front`).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setBooks(response.data);
                console.log(response.data);
            }
        });
    }

    const handleDifficultySelection = async (bookName, selectedDifficulty) => {

        const response = await axios.get('http://localhost/codewar/api/quize.php/' + login_user.id + '/' + bookName);
        if (response.data != "blank") {
            if (response.data == 'easy' && selectedDifficulty == 'medium' || selectedDifficulty == 'easy') {
                console.log(selectedDifficulty);
                setSelectedDifficulties({
                    ...selectedDifficulties,
                    [bookName]: selectedDifficulty
                });
            } else if (response.data == 'medium' && (selectedDifficulty == 'hard' || selectedDifficulty == 'medium'|| selectedDifficulty == 'easy')) {
                setSelectedDifficulties({
                    ...selectedDifficulties,
                    [bookName]: selectedDifficulty
                });
            } else if (response.data == 'hard' && (selectedDifficulty == 'hard' || selectedDifficulty == 'medium' || selectedDifficulty == 'easy')) {
                setSelectedDifficulties({
                    ...selectedDifficulties,
                    [bookName]: selectedDifficulty
                });
            } else {
                toast.error(selectedDifficulty + ' is locked for ' + bookName);
            }
            console.log();

        } else if (selectedDifficulty == 'easy') {
            setSelectedDifficulties({
                ...selectedDifficulties,
                [bookName]: selectedDifficulty
            });
        } else {
            toast.error(selectedDifficulty + ' is locked for ' + bookName);
        }


    };

    const handleStartQuiz = (bookName) => {
        const selectedDifficulty = selectedDifficulties[bookName];
        if (!selectedDifficulty) {
            // If no difficulty is selected, do nothing
            return;
        }
        navigate(`/quize/${bookName}/${selectedDifficulty}`);
    };

    return (
        <div className="vh-100">
            <div className="container">
                <div className="text-center pt-3">
                    <h2 className="text-white">Top Playable Programming Languages</h2>
                </div>
                <div className="row mt-5">
                    {books.map((book) => (
                        <div className="col-sm-4 mb-3" key={book.id}>
                            <div className="card me-2 rounded-4 bg-dark box1">
                                <div className="card-body row p-3 text-center text-white">
                                    <h4 className="book-title">{book.name}</h4>
                                    <div className="mt-3">
                                        {login_user ?
                                            <>
                                                <button
                                                    className={`btn btn-primary me-2 ${selectedDifficulties[book.name] === 'easy' && 'active'}`}
                                                    onClick={() => handleDifficultySelection(book.name, 'easy')}
                                                >
                                                    Easy
                                                </button>
                                                <button
                                                    className={`btn btn-primary me-2 ${selectedDifficulties[book.name] === 'medium' && 'active'}`}
                                                    onClick={() => handleDifficultySelection(book.name, 'medium')}
                                                >
                                                    Medium
                                                </button>
                                                <button
                                                    className={`btn btn-primary ${selectedDifficulties[book.name] === 'hard' && 'active'}`}
                                                    onClick={() => handleDifficultySelection(book.name, 'hard')}
                                                >
                                                    Hard
                                                </button>
                                            </>
                                            :
                                            <>
                                                <button className={`btn btn-primary me-2`} data-bs-toggle="modal" data-bs-target="#userLogin"
                                                >Easy</button>
                                                <button className={`btn btn-primary me-2`} data-bs-toggle="modal" data-bs-target="#userLogin"
                                                >Medium</button>
                                                <button className={`btn btn-primary me-2`} data-bs-toggle="modal" data-bs-target="#userLogin"
                                                >Hard</button>
                                            </>
                                        }
                                    </div>
                                    {login_user ?
                                        <>
                                            <button
                                                className="nav-link mt-3 btn btn-success"
                                                onClick={() => handleStartQuiz(book.name)}
                                                disabled={!selectedDifficulties[book.name]}
                                            >
                                                Start Quiz
                                            </button>
                                        </>
                                        :
                                        <>
                                            <button className="nav-link mt-3 btn btn-success" data-bs-toggle="modal" data-bs-target="#userLogin"
                                            > Start Quiz </button>
                                        </>
                                    }
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <ToastContainer />
            </div>
        </div>
    );
};

export default Quize_Language;
