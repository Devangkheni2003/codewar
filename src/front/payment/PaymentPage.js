import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Card, Col, Row } from 'react-bootstrap';
import './PaymentPage.css';
import { loadStripe } from '@stripe/stripe-js';
import PaymentForm from './PaymentForm';
import axios from 'axios';

const stripePromise = loadStripe('pk_test_51OpODWSDKRHc7CY3oSGIl0J8adf0s7vSSNEriKzTDN3h6AbG87SQXx7Qy82oXZqsscyW5TLEbXQw7vbSFVrSy76h00PBWXTiPL');


const PaymentPage = () => {
    const { bookId } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [bookDetails, setbookDetails] = useState(1);

    // const bookDetails = {
    //     title: "C Programming Absolute Beginner's Guide (3rd Edition)",
    //     author: 'Perry, Perry, and Miller',
    //     price: 130,
    //     image: 'cbook4.jpg',
    //     description: (
    //         <>
    //             <p>
    //                 <b>Key features of the book include:</b>
    //                 <ul>
    //                     <li>
    //                         <b> 1.</b> Clear and Concise Instruction: The authors deliver concepts in a
    //                         clear and concise manner, ensuring that readers can grasp
    //                         fundamental programming principles without feeling overwhelmed.
    //                     </li>
    //                     <li>
    //                         <b> 2.</b> Practical Examples: Numerous real-world examples and hands-on
    //                         exercises are provided, allowing readers to apply theoretical
    //                         knowledge to practical scenarios, reinforcing their understanding
    //                         of the material.
    //                     </li>
    //                 </ul>
    //             </p>
    //         </>
    //     ),
    // };

    function getBookData() {
        axios.get(`http://localhost/codewar/api/book.php/${bookId}`).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setbookDetails(response.data);
                console.log(response.data);
            }

        });
    }

    useEffect(() => {
        getBookData();
    }, [])


    const handleIncrement = () => {
        setQuantity((prevQuantity) => prevQuantity + 1);
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            setQuantity((prevQuantity) => prevQuantity - 1);
        }
    };


    return (
        <>
        <div className="mb-5 mt-2">
            <div className="container pt-3">
                <Row>
                    {/* Book Details */}
                    <Col md={7}>
                        <Card className="book-card bg-dark text-white">
                            <Card.Img variant="top" className='imageSize mx-4 mt-4' src={`/book_img/${bookDetails.image}`} alt={bookDetails.title} />
                            <Card.Body>
                                <Card.Title className="card-title">{bookDetails.name}</Card.Title>
                                <Card.Subtitle className="mb-2 text-white card-subtitle  mt-2">By {bookDetails.author}</Card.Subtitle>
                                <hr />
                                {/* Quantity Buttons */}
                                <div className="mt-2">
                                    <Button variant="outline-secondary" onClick={handleDecrement}>
                                        -
                                    </Button>
                                    <span className="quantity ">{quantity}</span>
                                    <Button variant="outline-secondary" onClick={handleIncrement}>
                                        +
                                    </Button>
                                </div>
                                {/* <Card.Text className="total-price mt-2">Total Price: ₹{(quantity * bookDetails.price).toFixed(2)}</Card.Text> */}
                                <hr />
                                <Card.Text className="card-text mt-2">{bookDetails.description}</Card.Text>
                                {/* <Button variant="primary">Proceed to Payment</Button> */}
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <PaymentForm totalAmount={quantity * bookDetails.price} quantity={quantity} stripePromise={stripePromise} />
                    </Col>
                </Row>
            </div>
        </div>
        <hr />
        </>
    );
};

export default PaymentPage;
