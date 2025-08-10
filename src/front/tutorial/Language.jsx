// import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
// import './BookList.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Button } from 'react-bootstrap';

const Language = () => {
    // const { languageId } = useParams();
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);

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

    const handlePurchase = (e) => {
        // Your logic to handle purchase
        navigate(`/books/${e.target.value}`);
    };

    // const filteredBooks = books.filter((book) => book.id === Number(languageId));

    return (
        <div className="vh-100">
            <div className="container">
                <div className="text-center pt-3">
                    <h2 className="text-white">Top Programing Languages</h2>
                </div>
                {/* <ul> */}
                <div className="row mt-5">
                    {books.map((book) => (
                        <div className="col-sm-4 mb-3">
                            <Link to={`/tutorial/`+book.name} className='nav-link'>
                            <div className="card me-2 rounded-4 bg-dark box1">
                                <div key={book.id} className="card-body row p-3 text-center text-white">
                                    <h4 className="book-title">{book.name}</h4>
                                </div>
                            </div>
                            </Link>
                        </div>
                    ))}
                </div>
                {/* </ul> */}
                <ToastContainer />
            </div>
        </div>
    );
};

export default Language;
