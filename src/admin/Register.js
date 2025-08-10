import React, { useEffect, useState } from "react";
import axios from 'axios';

import '../App.css';
// import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';

function Register() {

  const navigate = useNavigate();

  const [formvalue, setFormvalue] = useState({ user_name: '', last_name: '', email: '', phone: '', birthday: '', gender: '', address: '', image: '',speciality:'' });
  const [message, setMessage] = useState(false);
  const [success_message, setSuccess_message] = useState(false);
  const [errors, setErrors] = useState({ name: '', metatitle: '', rating: '', description: '', type: '', genre: '', release_date: '', duration: '', image: '', speciality:'' });
  const [image, setImage] = useState("");
  const [image_pre, setImage_pre] = useState("");

  const form_Input = (e) => {
    setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    // console.log(setFormvalue);
  }
  const setImageData = (e, param1) => {
    setImage(e);
    setImage_pre(param1);
  }
  const validateForm = () => {
    let valid = true;
    const newErrors = { user_name: '', last_name: '', email: '', phone: '', birthday: '', gender: '', address: '', image: '',speciality:'' }

    if (!formvalue.user_name || formvalue.user_name == '') {
      valid = false;
      newErrors.name = 'Your Name is required';
    }
    // if (!formvalue.last_name || formvalue.last_name == '') {
    //     valid = false;
    //     newErrors.name = 'Last Name is required';
    // }
    if (!/^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/.test(formvalue.email)) {
      valid = false;
      newErrors.email = 'Invalid email';
    }
    console.log(formvalue.phone.length);
    if (!formvalue.phone || formvalue.phone.length != 10) {
      valid = false;
      newErrors.phone = '10 digits required';
    }
    if (!formvalue.gender || formvalue.gender === '') {
      valid = false;
      newErrors.gender = 'Please select gender';
    }
    if (!formvalue.address || formvalue.address === '') {
      valid = false;
      newErrors.address = 'Please give the address';
    }
    if (!formvalue.birthday || formvalue.birthday === '') {
      valid = false;
      newErrors.birthday = 'Please select date of your birth';
    }
    if (!image || image === '') {
      // valid = false;
      newErrors.image = 'Please Add Your Picture';
    }
    if (!formvalue.speciality || formvalue.speciality === '') {
      // valid = false;
      newErrors.speciality = 'Please Add Your special Programming Language';
    }
    // if(!formvalue.password  || formvalue.password === ''){
    //   valid = false;
    //   newErrors.password = 'Please enter password';
    // }
    // if(!formvalue.c_password  || formvalue.c_password === ''){
    //   valid = false;
    //   newErrors.c_password = 'Please enter confirm password';
    // }

    console.log(newErrors);
    // console.log(status);
    setErrors(newErrors);

    setTimeout(() => {
      setErrors('');
    }, 3000);
    return valid;
  }

  const form_Submit = async (e) => {
    e.preventDefault();
    // console.log(formvalue);
    if (validateForm()) {
      let formdata;
      formdata = { user_name: formvalue.user_name, last_name: formvalue.last_name, email: formvalue.email, phone: formvalue.phone, birthday: formvalue.birthday, gender: formvalue.gender, address: formvalue.address, image: image,speciality:formvalue.speciality };

      const res = await axios.post("http://localhost/codewar/api/expert.php", formvalue,{
        headers: { 'Content-Type': "multipart/form-data" }
      });
      console.log(res);
      if (res.data.result) {
        // localStorage.setItem('login_expert', JSON.stringify(res.data.result));
        setSuccess_message(res.data.result);




        setTimeout(() => {
          setSuccess_message(false);
          navigate('/login');
        }, 3000);
      } else if (res.data.error) {
        setMessage(res.data.error);
        setTimeout(() => {
          setMessage(false);
        }, 3000);
      }
      // console.log(res);
    }
  }
  return (
    <section className="vh-100 mt-5">
      <div className="container-fluid h-custom">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-md-4 col-lg-4">
            <img src={`picture/login.jpg`} className="img-fluid" alt="Login image" />
          </div>
          <div className="col-md-8 col-lg-8 ">
            <div className="card shadow-lg border-0 rounded-4 bg-primary-subtle">
              <div className="card-body rounded-4 p-4">
                <h2 className="text-center mb-4 border-bottum">Register Form</h2>
                <form onSubmit={form_Submit}>
                  {message && <div className='alert alert-danger alert-dismissible'>{message}</div>}
                  {success_message && <div className='alert alert-successs alert-dismissible'>{success_message}</div>}
                  <div className='error text-danger'>
                    {errors.name && <p className='alert alert-danger'>{errors.name}</p>}
                    {errors.email && <p className='alert alert-danger'>{errors.email}</p>}
                    {errors.birthday && <p className='alert alert-danger'>{errors.birthday}</p>}
                    {errors.phone && <p className='alert alert-danger'>{errors.phone}</p>}
                    {errors.gender && <p className='alert alert-danger'>{errors.gender}</p>}
                    {errors.address && <p className='alert alert-danger'>{errors.address}</p>}
                    {errors.password && <p className='alert alert-danger'>{errors.password}</p>}
                    {errors.c_password && <p className='alert alert-danger'>{errors.c_password}</p>}
                    {errors.image && <p className='alert alert-danger'>{errors.image}</p>}
                    {errors.speciality && <p className='alert alert-danger'>{errors.speciality}</p>}
                  </div>
                  <div className="row">
                    <div className="col-6 form-outline mb-4">
                      <input type="text" id="form3Example3" className="form-control form-control-lg" name="user_name"
                        placeholder="Enter First name" onChange={form_Input} />
                    </div>

                    <div className="col-6 form-outline mb-3">
                      <input type="text" id="form3Example4" className="form-control form-control-lg" name="last_name"
                        placeholder="Enter Last Name" onChange={form_Input} />
                    </div>
                    <div className="col-6 form-outline mb-4">
                      <input type="email" id="form3Example3" className="form-control form-control-lg" name="email"
                        placeholder="Enter email" onChange={form_Input} />
                    </div>
                    <div className="col-6 form-outline mb-4">
                      <input type="number" id="form3Example3" maxLength={10} className="form-control form-control-lg" name="phone"
                        placeholder="Enter Phone No." onChange={form_Input} />
                    </div>
                    <div className="col-6 form-outline mb-4">
                      <input type="date" id="form3Example3" className="form-control form-control-lg" name="birthday"
                        placeholder="Enter Your Birth date" onChange={form_Input} />
                    </div>
                    <div className="col-6 form-outline mb-4">
                      <select className="form-control form-control-lg" name="gender" onChange={form_Input} >
                        <option>-- Select Gender --</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>
                    <div className="col-12 form-outline mb-4">
                      <textarea type="email" id="form3Example3" className="form-control form-control-lg" name="address" placeholder="Enter Your Address" onChange={form_Input} ></textarea>
                    </div>
                    <div className="col-6 form-outline">
                      {/* <label className="col-sm-3 col-form-label">Image</label> */}
                      <input type="file" className="form-control form-control-lg" id="image" name="image" defaultValue={formvalue.image} onChange={(e) => setImageData(e.target.files[0], URL.createObjectURL(e.target.files[0]))} />
                      {image_pre &&
                        <div className='mt-3'>
                          <img className='img-thumbnail' src={image_pre} alt="Thumb" style={{ width: "120px" }} />
                        </div>
                      }
                    </div>
                    <div className="col-6 form-outline">
                      <input type="text" id="form3Example3" className="form-control form-control-lg" name="speciality"
                        placeholder="Enter Your special Programming Language" onChange={form_Input} />
                    </div>
                    {/* <div className="col-6 form-outline mb-3">
                      <input type="password" id="form3Example4" className="form-control form-control-lg" name="pwd"
                        placeholder="Enter password" onChange={form_Input} />
                    </div>
                    <div className="col-6 form-outline mb-3">
                      <input type="password" id="form3Example4" className="form-control form-control-lg" name="pwd"
                        placeholder="Enter Conform password" onChange={form_Input} />
                    </div> */}
                  </div>

                  <div className="d-flex justify-content-center mt-4">
                    <button type="submit" className="btn btn-outline-dark btn-lg px-5" name="submit"
                      style={{ paddingleft: "2.5rem", paddingright: "2.5rem" }}>Send Request to Register</button>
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

export default Register;