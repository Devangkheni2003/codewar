import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink } from 'react-router-dom';
// import './App.css';

function Profile_edit() {

    const [message, setMessage] = useState(false);

    const navigate = useNavigate();
    const [formvalue, setFormvalue] = useState({ user_name: '', phone: '', email: '', address: '', last_name: '', birthday: '', picture: '' });
    const [email, setEmail] = useState("");

    const [image, setImage] = useState("");
    const [image_pre, setImage_pre] = useState("");


    const setImageData = (e, param1) => {
        setImage(e);
        setImage_pre(param1);
    }

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
        // console.log(setFormvalue);
    }

    let userID = JSON.parse(localStorage.getItem("login_admin"));

    function getuser_data() {
        // console.log(userID);
        if (userID) {
            const res = axios.post(`http://localhost/codewar/api/connection.php`, { userID: userID.id }).then(function (res) {
                // setFormvalue(res.data.result);
                if (res.data.result) {
                    setFormvalue(res.data.result);
                    if (userID) {
                        setImage_pre('http://localhost/codewar/public/expert_img/' + res.data.result.picture);
                    }

                } else if (res.data.error) {
                    setMessage(res.data.error);
                    setTimeout(() => {
                        setMessage(false);
                    }, 3000);
                }
            });
            // console.log(userID.u_id);
        }
    }
    useEffect(() => {
        getuser_data();
    }, []);

    const form_Submit = async (e) => {
        e.preventDefault();
        console.log(formvalue);
        let formData = { id: userID.id, user_name: formvalue.user_name, last_name: formvalue.last_name, phone: formvalue.phone, email: formvalue.email, gender: formvalue.gender, address: formvalue.address, birthday: formvalue.birthday, image: image };

        const res = await axios.post("http://localhost/codewar/api/dashboard.php", formData,{
            headers: { 'Content-Type': "multipart/form-data" }
        });
        console.log(res);
        if (res) {
            navigate('/admin/profile');
        }
        // console.log(res);
    }

    return (
        <div className="col main pt-5 mt-3">
            <div className="conatiner">
                {/* <div className="card-body bg-light mb-0"> */}
                <h4 className="mt-2">Profile details </h4><hr />
                {/* </div> */}
                <div className="card-body">
                    {/* <!-- <h4 className="card-title">User  info form </h4> --> */}
                    {/* <span id="msg"></span> */}
                    {message && <div className='alert alert-danger alert-dismissible'>{message}</div>}
                    <form id="profileForm" method="POST" className="needs-validation" onSubmit={form_Submit} noValidate>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="form-group row mb-2">
                                    <label className="control-label">Name*</label>
                                    <div className="input-group">
                                        <input type="text" name="user_name" className="form-control" id="user_name" placeholder="Enter Name" value={formvalue.user_name} onChange={form_Input} required />
                                        <div className="invalid-feedback"> Please enter your name. </div>
                                    </div>
                                </div>

                                <div className="form-group row mb-2">
                                    <label className="control-label">Email</label>
                                    <div className="input-group">
                                        <input type="email" className="form-control " name="email" id="email" placeholder="Enter email" value={formvalue.email} onChange={form_Input} required />
                                        <div className="invalid-feedback"> Please enter a valid email </div>
                                    </div>
                                </div>

                                {/* <div className="form-group row mb-2">
                                <label for="password" className="control-label">Password</label>
                                <div className="input-group">
                                    <input type="password" className="form-control " name="password" id="password" placeholder="Enter password" />
                                </div>
                            </div>  */}

                                <div className="form-group row mb-2">
                                    <label className="control-label">Mobile*</label>
                                    <div className="input-group">
                                        <input type="number" className="form-control  ctsNumber " name="phone" id="mobile" placeholder="Enter Mobile" value={formvalue.phone} onChange={form_Input} required />
                                        <div className="invalid-feedback"> Please enter your Mobile. </div>
                                    </div>
                                </div>

                                <div className="form-group row mb-2">
                                    <label className="control-label">Address</label>
                                    <div className="input-group">
                                        <textarea className="form-control" name="address" id="address" placeholder="Enter Address" value={formvalue.address} onChange={form_Input} required></textarea>
                                        <div className="invalid-feedback"> Please enter your address. </div>
                                    </div>
                                </div>

                                <div className="mb-3 row">
                                    <label className="col-sm-3 col-form-label">Image</label>
                                    <div className="col-sm-9">
                                        <input type="file" className="form-control" id="image" name="image" defaultValue={formvalue.image} onChange={(e) => setImageData(e.target.files[0], URL.createObjectURL(e.target.files[0]))} />
                                        {image_pre &&
                                            <div className='mt-3'>
                                                <img className='img-thumbnail' src={image_pre} alt="Thumb" style={{ width: "250px" }} />
                                            </div>
                                        }
                                    </div>
                                </div>

                            </div>
                            <div className="col-lg-6">
                                <div className="form-group row mb-2">
                                    <label className="control-label">Last Name</label>
                                    <div className="input-group">
                                        <input type="text" name="last_name" className="form-control" id="last_name" placeholder="Enter Last Name" value={formvalue.last_name} onChange={form_Input} required />
                                        <div className="invalid-feedback"> Please enter your name. </div>
                                    </div>
                                </div>
                                <div className="form-group mb-2">
                                    <label className="control-label">Birth Date</label>
                                    <div className="input-group">
                                        <input type="date" className="form-control " name="phone" id="mobile" placeholder="Enter Mobile" value={formvalue.birthday} onChange={form_Input} required />
                                        <div className="invalid-feedback"> Please enter your Mobile. </div>
                                    </div>
                                </div>
                                <div className="form-group mb-2">
                                    <label className="control-label">Gender</label>
                                    <div className="input-group">
                                        <select className='form-control' value={formvalue.gender}>
                                            <option>--select--</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>
                                        <div className="invalid-feedback"> Please enter your Mobile. </div>
                                    </div>
                                </div>




                            </div>
                            <div className="col-lg-12">
                                <div className="input-group justify-content-end">
                                    <button type="submit" name="submit" value="Submit" className="btn btn-dark waves-effect waves-light">Update Profile </button>&nbsp;
                                    <div className=" col-sm-3">
                                        <NavLink to={'/admin/profile'}><button type="button" className="btn btn-danger waves-effect waves-light"> Cancel</button></NavLink>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </form>
                </div>
            </div >
        </div >

    );
}

export default Profile_edit;
