import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink } from 'react-router-dom';
import { Alert } from "react-bootstrap";
// import './App.css';

function Change_password() {

    const [message, setMessage] = useState(false);
    const [showDangerEmptyAlert, setshowDangerEmptyAlert] = useState(false);
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState(false);
    const [showinCorectAlert, setshowinCorectAlert] = useState(false);

    const navigate = useNavigate();
    const [formvalue, setFormvalue] = useState({ old_password: '', new_password: '', confirm_new_password: '' });
    const [email, setEmail] = useState("");
    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
        // console.log(setFormvalue);
    }

    let userID = JSON.parse(localStorage.getItem("login_admin"));
    const form_Submit = async (e) => {
        e.preventDefault();
        if (formvalue.confirm_new_password != '' && formvalue.new_password != '' && formvalue.old_password != '') {
            if (formvalue.confirm_new_password == formvalue.new_password) {

                let formData = { id: userID.id, old_password: formvalue.old_password, new_password: formvalue.new_password };
                const res = await axios.put("http://localhost/codewar/api/connection.php", formData);
                console.log(res);
                if (res.data.result) {
                    setshowUpdatedAlert(true);
                    setTimeout(() => {
                        setMessage(false);
                        navigate('/admin/profile');
                    }, 2000);
                } else if (res.data.error) {
                    setshowinCorectAlert(true);
                    setTimeout(() => {
                        setMessage(false);
                        // navigate('/admin/profile');
                    }, 2000);

                }
            } else {
                setshowDangerAlert(true);
                setTimeout(() => {
                    setshowDangerAlert(false);
                    // navigate('/admin/profile');
                }, 2000);
            }
        } else {
            setshowDangerEmptyAlert(true);
            setTimeout(() => {
                setshowDangerEmptyAlert(false);
                // navigate('/admin/profile');
            }, 2000);
        }
        // console.log(res);
    }

    return (
        <div className="col main pt-5 mt-3">
            <div className="conatiner">
                {/* <div className="card-body bg-light mb-0"> */}
                <h4 className="mt-2">Change Password </h4><hr />
                {/* </div> */}
                <div className="card-body">
                    {/* <!-- <h4 className="card-title">User  info form </h4> --> */}
                    {/* <span id="msg"></span> */}
                    <Alert show={showDangerEmptyAlert} variant="danger">Fill all given details</Alert>
                    <Alert show={showDangerAlert} variant="danger">confirm Password and new password are not matched...</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <Alert show={showinCorectAlert} variant="danger">Your old password is not correct, please try again</Alert>
                    <form id="profileForm" method="POST" className="needs-validation" onSubmit={form_Submit} noValidate>
                        <div className="row">
                            <div className="col-lg-6">

                                <div className="form-group row mb-2">
                                    <label className="control-label">Old Password</label>
                                    <div className="input-group">
                                        <input type="password" className="form-control " name="old_password" placeholder="Enter old password" onChange={form_Input} required />
                                    </div>
                                </div>
                                <div className="form-group row mb-2">
                                    <label className="control-label">New Password</label>
                                    <div className="input-group">
                                        <input type="password" className="form-control " name="new_password" placeholder="Enter new password" onChange={form_Input} />
                                    </div>
                                </div>
                                <div className="form-group row mb-2">
                                    <label className="control-label">Confirm New Password</label>
                                    <div className="input-group">
                                        <input type="password" className="form-control " name="confirm_new_password" placeholder="Confirm  password" onChange={form_Input} />
                                    </div>
                                </div>


                                <div className="form-group row">
                                    <div className="d-flex justify-content-end m-2">
                                        <button type="submit" name="submit" value="Submit" className="btn btn-dark waves-effect waves-light">Update Password </button>&nbsp;
                                        <div className=" col-sm-3">
                                            <NavLink to={'/admin/profile'}><button type="button" className="btn btn-danger waves-effect waves-light"> Cancel</button></NavLink>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </form>
                </div>
            </div>
        </div>

    );
}

export default Change_password;
