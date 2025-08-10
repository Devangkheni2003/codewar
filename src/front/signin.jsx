import React, { useState } from 'react';
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from 'react-router-dom';

function Signin() {
    const [formvalue, setFormvalue] = useState({ username: '', phone: '', email: '', pwd: '' });
    const navigate = useNavigate();

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }

    const formLoginSubmit = async (e) => {
        e.preventDefault();

        if (!formvalue.email || formvalue.email === '') {
            toast.error('Your Email is required.');
            return;
        }
        if (!formvalue.pwd || formvalue.pwd === '') {
            toast.error('Your password is required');
            return;
        }

        try {
            const formData = { pwd: formvalue.pwd, email: formvalue.email };
            const res = await axios.post("http://localhost/codewar/api/connection.php", formData);
            if (res.data.result) {
                localStorage.setItem('login_user', JSON.stringify(res.data.result));
                navigate('/');
            } else if (res.data.error) {
                toast.error(res.data.error);
            }
        } catch (error) {
            console.error('Error while logging in:', error);
        }
    }

    const formSignUpSubmit = async (event) => {
        event.preventDefault();

        if (!formvalue.username || formvalue.username === '') {
            toast.error('Your Name is required.');
            return;
        }
        if (!formvalue.phone || formvalue.phone === '') {
            toast.error('Your Phone is required.');
            return;
        }
        if (!formvalue.email || formvalue.email === '') {
            toast.error('Your Email is required.');
            return;
        }
        if (!formvalue.pwd || formvalue.pwd === '') {
            toast.error('Your password is required');
            return;
        }

        try {
            const formInput_data = { username: formvalue.username, phone: formvalue.phone, email: formvalue.email, pwd: formvalue.pwd };
            const res = await axios.post("http://localhost/codewar/api/users.php", formInput_data);
            if (res.data.inserted) {
                toast.success('Sign up successful!');
                setFormvalue({ username: '', phone: '', email: '', pwd: '' });
            } else if (res.data.error) {
                toast.error(res.data.error);
            }
        } catch (error) {
            console.error('Error while signing up:', error);
        }
    }

    return (
        <div className="sign_in_body py-5">
            <div className="sign_in_main">
                <input type="checkbox" id="chk" aria-hidden="true" />

                <div className="signup">
                    <form method="POST" onSubmit={formSignUpSubmit} >
                        <label htmlFor="chk" className="sign_up_label" aria-hidden="true">Sign up</label>
                        <input type="text" className="signup_input" name="username" placeholder="User name" value={formvalue.username} onChange={form_Input}  />
                        <input type="email" className="signup_input" name="email" placeholder="Email" value={formvalue.email} onChange={form_Input}  />
                        <input type="text" className="signup_input" name="phone" placeholder="Mobile No." value={formvalue.phone} onChange={form_Input}  />
                        <input type="password" className="signup_input" name="pwd" placeholder="Password" value={formvalue.pwd} onChange={form_Input}  />
                        <button className="signup_button" type="submit" name="signIn_submit" >Sign up</button>
                    </form>
                </div>

                <div className="login">
                    <form method="POST" onSubmit={formLoginSubmit} >
                        <label htmlFor="chk" className="sign_up_label" aria-hidden="true">Login</label>
                        <input type="email" className="signup_input" name="email" placeholder="Email" value={formvalue.email} onChange={form_Input}  />
                        <input type="password" className="signup_input" name="pwd" placeholder="Password" value={formvalue.pwd} onChange={form_Input}  />
                        <button className="signup_button" type="submit" name="login_submit" >Login</button>
                    </form>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
}

export default Signin;
