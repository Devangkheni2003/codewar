// import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './BookList.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Button } from 'react-bootstrap';

const BookList = () => {
  // const { languageId } = useParams();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooksData();
  }, []);

  function getBooksData() {
    axios.get(`http://localhost/codewar/api/book.php`).then(function (response) {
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
          <h2 className="text-white">Books of Language</h2>
        </div>
        {/* <ul> */}
        <div className="row mt-5">
          {books.map((book) => (
            <div className="col-sm-4 mb-3">
              <div className="card me-2 rounded-4 bg-dark box1">
                <div className="card-body row p-3 text-white">
                  <div key={book.id} className="col-6">
                    <h4 className="book-title">{book.name}</h4>
                    <p className="book-author">{book.author}</p>
                    <p className="book-price"> ₹ {book.price}</p>
                    {!localStorage.getItem('login_user') ?
                      <button type="button" data-bs-toggle="modal" data-bs-target="#userLogin" className="btn btn-outline-primary text-white" > Purchase </button>
                      :
                      <button className="btn btn-outline-primary text-white" onClick={handlePurchase} value={book.id} >
                        Purchase
                      </button>
                    }
                  </div>
                  <div className='col-6 m-auto'>
                    <a href={`/${book.image}`} download={`${book.name.replace(/ /g, "_")}.jpg`}>
                      <img className='imagesize ml-5' src={`book_img/${book.image}`} alt={`${book.name} Image`} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* </ul> */}
        <ToastContainer />
      </div>
    </div>
  );
};

export default BookList;
