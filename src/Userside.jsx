import { Route, Routes } from "react-router-dom";
import Home from "./front/home";
import './Fireflies.css';
import './index.css';
import BookList from "./front/book/BookList";
import { loadStripe } from '@stripe/stripe-js';
import PaymentPage from './front/payment/PaymentPage';
import { Elements } from "@stripe/react-stripe-js";
import Header from "./front/layout/header";
import Footer from "./front/layout/footer";
import Tutorial from "./front/tutorial/Tutorial";
import Tutorial2 from "./front/tutorial/Tutorial2";
import Language from "./front/tutorial/Language";
import Quize_Language from "./front/quize/Language";
import ChatApp from "./front/chat/ChatApp";
import Signin from "./front/signin";
import Profile_view from "./front/profile/Profile_view";
import Profile_edit from "./front/profile/Profile_edit";
import QuizGame from "./front/quize/QuizGame";
import QuizGame2 from "./front/quize/QuizGame2";
import Achievement from "./front/quize/Achievement";
import Contact_us from "./front/Contact_us";
import About_us from "./front/About_us";
import Leaderboard from "./front/Leaderboard";

const stripePromise = loadStripe('pk_test_51OpODWSDKRHc7CY3oSGIl0J8adf0s7vSSNEriKzTDN3h6AbG87SQXx7Qy82oXZqsscyW5TLEbXQw7vbSFVrSy76h00PBWXTiPL');

function UserSide() {   
    return (
        <>

            <div className="bg-dark">
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="firefly"></div>
                <div className="container-fluid container_fix text-white">
                    <Header />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/book" element={<BookList />} />
                        <Route path="books/:bookId" element=
                            {
                                <Elements stripe={stripePromise}>
                                    <PaymentPage />
                                </Elements>
                            }
                        />
                        <Route path="/tutorial" element={<Language/>} />
                        <Route path="/tutorial/:tutorialName" element={<Tutorial2/>} />
                        <Route path="/expert/:tutorialName" element={<ChatApp/>} />
                        <Route path="/signin" element={<Signin/>} />
                        <Route path="/profile" element={<Profile_view/>} />
                        <Route path="/profile/edit" element={<Profile_edit/>} />
                        <Route path="/quize" element={<Quize_Language/>} />
                        <Route path="/quize/:languageId/:mode" element={<QuizGame2/>} />
                        <Route path="/acheivement" element={<Achievement/>} />
                        <Route path="/contact" element={<Contact_us/>} />
                        <Route path="/about" element={<About_us/>} />
                        <Route path="/leaderboard" element={<Leaderboard/>} />
                    </Routes>
                </div>
                <Footer />

            </div>
        </>
    );
}

export default UserSide;