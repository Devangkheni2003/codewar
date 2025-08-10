
import React, { useEffect, useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { Button, Card, Alert } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import './PaymentPage.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import emailjs from 'emailjs-com';

const PaymentForm = ({ totalAmount, quantity }) => {
    const { bookId } = useParams();
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [formvalue, setFormvalue] = useState({ name: '', phone: '', address: '', price: '', email: '' });
    const [errors, setErrors] = useState({ name: '', phone: '', address: '', price: '', email: '' });
    // const [hiddenValue, setHiddenValue] = useState(0);

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }
    // useEffect(()=>{
    //     setHiddenValue(totalAmount);
    // },[])
    // console.log(hiddenValue);
    // console.log(totalAmount);

    const handlePayment = async (event) => {

        event.preventDefault();


        if (!stripe || !elements) {
            return;
        }

        setLoading(true);
        if (!formvalue.name || formvalue.name == '') {
            toast.error('Your Name is required.');
        }
        if (!formvalue.phone || formvalue.phone == '') {
            toast.error('Mobile No. is required.');
        }
        if (formvalue.phone.length > 0 && formvalue.phone.length < 10) {
            toast.error('Mobile No. must contain 10 digits.');
            return;
        }
        if (!formvalue.address || formvalue.address == '') {
            toast.error('Address is required.');
        }
        if (!formvalue.email || formvalue.email == '') {
            toast.error('E-mail is required.');
        }
        // if (!hiddenValue || hiddenValue == '') {
        //     toast.error('price is not seted');
        // }
        if (!quantity || quantity == '') {
            toast.error('quantity is not selected.');
        }

        const cardElement = elements.getElement(CardElement);
        const { error } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
        });

        if (error) {
            setLoading(false);
            toast.error('Payment failed. Please try again.');
        } else {

            let formData;
            formData = { id: bookId, name: formvalue.name, phone: formvalue.phone, address: formvalue.address, email: formvalue.email, price: totalAmount, quantity: quantity };

            console.log(formData);
            const res = await axios.post("http://localhost/codewar/api/book_purchase.php", formData, {
                headers: { 'Content-Type': "multipart/form-data" }
            });
            if (res.data.inserted) {

                setTimeout(() => {
                    try {
                        const templateaPaams = {
                            to_email: formvalue.email,
                            CustomerName: formvalue.name,
                            BookName: res.data.bookname,
                            Price: totalAmount,
                        };
                        console.log(templateaPaams);
                        emailjs.send('service_lxve3x1', 'template_bxcqveh', templateaPaams, 'Y4Dm7z4Av5NbOr_t3').
                            then((res) => {
                                console.log('success');
                            }).catch((error) => {
                                console.log(error);
                            });

                        // setStatus('Email sent successfully');
                    } catch (error) {
                        console.error('Error sending email:', error);
                        // setStatus('Failed to send email');
                    }

                    setLoading(false);
                    setPaymentSuccess(true);
                    toast.success('Payment successful!', { autoClose: 2000 });
                    setPaymentSuccess(false);
                    cardElement.clear();
                }, 2000);

            } else if (res.data.error) {
                setLoading(false);
                toast.error('Payment failed. Please try again.');
            }
        }
    };

    return (
        <>
            <Card className="payment-form mt-4 bg-dark text-white">
                <Card.Body>
                    <Card.Title>Payment Information</Card.Title>
                    <hr />
                    <Card.Text><b>Total Amount:</b> ₹ {totalAmount.toFixed(2)}</Card.Text>
                    {/* <input type="hidden" className='form-control bg-dark text-white' name="price" value={totalAmount.toFixed(2)} onChange={form_Input} /> */}
                    <hr />
                    <Card.Text><b>Name:</b> <input type="text" className='form-control bg-dark text-white' name="name" onChange={form_Input} /></Card.Text>
                    {/* <hr /> */}
                    <Card.Text><b>Mobile No:</b> <input type="text" className='form-control bg-dark text-white' name="phone" onChange={form_Input} pattern="[0-9]*" /></Card.Text>
                    {/* <hr /> */}
                    <Card.Text><b>E-mail:</b> <input type="text" className='form-control bg-dark text-white' name="email" onChange={form_Input}/ ></Card.Text>
                    <hr />
                    <Card.Text><b>Address:</b> <textarea type="text" className='form-control bg-dark text-white' name="address" onChange={form_Input} ></textarea></Card.Text>
                    <hr />
                    <Card.Text>
                        <CardElement options={{ style: cardElementStyle }} />
                    </Card.Text>
                    {/* <Button type="submit" variant="primary" disabled={loading} onClick={handlePayment}>
                        {loading ? 'Processing...' : 'Proceed to Payment'}
                    </Button> */}
                    <button className="button-89 mt-3" role="button" onClick={handlePayment}> {loading ? 'Processing...' : 'Proceed to Payment'}</button>
                    {loading && (
                        <Alert variant="info" className="mt-3">
                            Processing payment. Please wait...
                        </Alert>
                    )}
                </Card.Body>
            </Card>
            <ToastContainer />
        </>
    );
};

const cardElementStyle = {
    base: {
        fontSize: '16px',
        color: '#fff',
        '::placeholder': {
            color: '#aab7c4',
        },
    },
    invalid: {
        color: '#',
    },
};

export default PaymentForm;
