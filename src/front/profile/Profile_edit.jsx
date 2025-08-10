import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, NavLink, useParams } from 'react-router-dom';
import './Profile.css'
function Profile_edit() {

    let login_user = JSON.parse(localStorage.getItem("login_user"));
    const [formvalue, setFormvalue] = useState({ user_name: '', phone: '', email: '' });

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }
    useEffect(() => {
        getUser_data();
    }, []);
    const getUser_data = async () => {
        axios.get(`http://localhost/codewar/api/users.php/${login_user.id}`).then(function (response) {
            setFormvalue(response.data);
            // setImage(response.data.image);

            // if (id) {
            //     setImage_pre('http://localhost/codewar/public/book_img/' + response.data.image);
            // }
        });
    }

    const formSignUpSubmit = async (event) => {
        event.preventDefault();

        if (!formvalue.user_name || formvalue.user_name === '') {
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

        try {
            const formInput_data = { id:login_user.id,username: formvalue.user_name, phone: formvalue.phone, email: formvalue.email };
            const res = await axios.post("http://localhost/codewar/api/users.php", formInput_data);
            if (res.data.inserted) {
                localStorage.removeItem('login_user');
                localStorage.setItem('login_user', JSON.stringify(res.data.result));
                // setFormvalue({ username: '', phone: '', email: '' });
                toast.success('Profile updated successful!');
            } else if (res.data.error) {
                toast.error(res.data.error);
            }
        } catch (error) {
            console.error('Error while updating profile :', error);
        }
    }


    return (
        <>
            <div className="edit_profile_body py-5">
                <div className="sign_in_main">
                    <div className="signup">
                        <form method="POST" onSubmit={formSignUpSubmit} >
                            <h2 htmlFor="chk" className="my-5 d-flex justify-content-around" aria-hidden="true">Update Profile</h2>
                            <input type="text" className="signup_input" name="user_name" placeholder="User name" defaultValue={formvalue.name} onChange={form_Input} />
                            <input type="email" className="signup_input" name="email" placeholder="Email" defaultValue={formvalue.email} onChange={form_Input} />
                            <input type="text" className="signup_input" name="phone" placeholder="Mobile No." defaultValue={formvalue.phone} onChange={form_Input} />
                            <button className="signup_button" type="submit" name="signIn_submit" >update</button>
                        </form>
                    </div>
                </div>
                <ToastContainer />
            </div>
        </>
    );
}

export default Profile_edit;