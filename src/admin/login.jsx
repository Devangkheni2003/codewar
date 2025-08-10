import React, { useEffect, useState } from "react";
import axios from 'axios';

import '../App.css';
// import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';

function Login() {

    // const [username, setusername] = useState("");
    // const [password, setpassword] = useState("");
    // const [authenticated, setauthenticated] = useState(localStorage.getItem(localStorage.getItem("authenticated")|| false));
    // const users = [{ username: "Jaxne", password: "testpassword" }];
    const navigate = useNavigate();

    const [formvalue, setFormvalue] = useState({ pwd: '', email: '' });
    const [message, setMessage] = useState(false);
    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
        // console.log(setFormvalue);
    }

    const form_Submit = async (e) => {
        e.preventDefault();
        // console.log(formvalue);
        let formData;

        formData = { pwd: formvalue.pwd, email: formvalue.email };

        const res = await axios.post("http://localhost/codewar/api/connection.php", formData);
        console.log(res);
        if (res.data.result) {
            localStorage.setItem('login_admin', JSON.stringify(res.data.result));
            navigate('/admin/dashboard');
        } else if (res.data.error) {
            setMessage(res.data.error);
            setTimeout(() => {
                setMessage(false);
            }, 3000);
        }
        // console.log(res);
    }
    // const handleSubmit = (e) => {
    //   e.preventDefault()
    //   const account = users.find((user) => user.username === username);
    //   if (account && account.password === password) {
    //       setauthenticated(true)
    //       localStorage.setItem("authenticated", true);
    //   }
    // };

    return (
        <section className="vh-100 mt-5">
            <div className="container-fluid h-custom">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col-md-9 col-lg-6 col-xl-5">
                        <img src={`picture/login.jpg`} className="img-fluid" alt="Login image" />
                    </div>
                    <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                        <div className="card shadow-lg border-0 rounded-4 bg-primary-subtle">
                            <div className="card-body rounded-4 p-4">
                                <h2 className="text-center mb-4 border-bottum">Log In</h2>
                                <form onSubmit={form_Submit}>
                                    {message && <div className='alert alert-danger alert-dismissible'>{message}</div>}

                                    <div className="form-outline mb-4">
                                        <input type="email" id="form3Example3" className="form-control form-control-lg" name="email"
                                            placeholder="Enter email" onChange={form_Input} />
                                    </div>

                                    <div className="form-outline mb-3">
                                        <input type="password" id="form3Example4" className="form-control form-control-lg" name="pwd"
                                            placeholder="Enter password" onChange={form_Input} />
                                    </div>

                                    <div className="d-flex justify-content-center mt-4 pt-2">
                                        <button type="submit" className="btn btn-outline-dark btn-lg px-5" name="submit"
                                            style={{ paddingleft: "2.5rem", paddingright: "2.5rem" }}>Login</button>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <p className="small fw-bold mt-2 pt-1 mb-0">Don't have an account? 
                                        <NavLink to={'/register'} className="link-danger">Register</NavLink></p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}

export default Login;