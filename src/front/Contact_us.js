import React, { useState, useEffect } from "react";
import axios from 'axios';
import {Alert} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Contact_us() {
  const navigate = useNavigate();
  const [showSuccessAlert, setshowSuccessAlert] = useState(false);
  const[formdata,setFormData] = useState({name:'',email:'',phone:'',message:''});

  const inputData = (e)=>{
    setFormData({...formdata,[e.target.name]:e.target.value});
  }

  const formSubmit = async(e)=>{
    e.preventDefault();
    const formInput_data = {name:formdata.name,email:formdata.email,phone:formdata.phone,message:formdata.message};
    const res = await axios.post("http://localhost/codewar/api/contact_us.php",formInput_data);
    if(res.data.inserted){
      setshowSuccessAlert(true);
      // setshowUpdatedAlert('');
      setTimeout(() => {
          setshowSuccessAlert(false);
              navigate('/contact');
          }, 2000);
    }


  }
  return (
    <>
      <div className="pt_4 bg_about">
        <div className="top_about">
          Contact Us
        </div>
        <div className="top_about">
          We’re here to answer any questions about who we are, what we do or how we can help. Simply fill out the form below, and we’ll reach out soon.
        </div>
      </div>
      <div className="bg-white">
        <div className="container-contact">
          <div className="wrap-contact">
            <form className="contact-form validate-form" onSubmit={formSubmit}>
            <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
              <span className="contact-form-title">
                Send Us A Message
              </span>
              <div className="wrap-input validate-input">
                <input className="input100" type="text" name="name" onChange={inputData} placeholder="Full Name" required />
                <span className="focus-input100"></span>
              </div>
              <div className="wrap-input validate-input" >
                <input className="input100" type="text" name="email" onChange={inputData} placeholder="E-mail" required />
                <span className="focus-input100"></span>
              </div>
              <div className="wrap-input validate-input" >
                <input className="input100" type="text" name="phone" min="10" max="10" onChange={inputData} placeholder="Phone" />
                <span className="focus-input"></span>
              </div>
              <div className="wrap-input validate-input" >
                <textarea className="input100" name="message" onChange={inputData} placeholder="Your Message" required ></textarea>
                <span className="focus-input"></span>
              </div>
              <div className="contact-form-btn">
                <button className="contact-btn">
                  <span>
                    <i className="fa fa-paper-plane me-2" ></i>
                    Send
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </>
  );
}

export default Contact_us;
