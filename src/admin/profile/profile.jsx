import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
// import './App.css';


function Profile() {

    const [userData,setUserData] = useState([]);
    const [message,setMessage] = useState(false);
    
    function getData(){
        let userID = JSON.parse(localStorage.getItem("login_admin"));
        // console.log(localStorage.getItem("login_admin"));
        if(userID){
            axios.post("http://localhost/codewar/api/connection.php",{userID:userID.id}).then(function(response){
                if(response.data.result){
                    setUserData(response.data.result);
                }else if(response.data.error){
                    setMessage(response.data.error);
                    setTimeout(() => {
                        setMessage(false);
                    }, 3000);
                }
            })
        }
    }
    
    useEffect(()=>{
        getData();
    },[])

    return (
        <div className="col main pt-5 mt-3">
            {/* <div className="row">
                <div className="col">
                    <nav aria-label="breadcrumb" className="bg-light rounded-3 p-3 mb-4">
                        <ol className="breadcrumb mb-0">
                            <li className="breadcrumb-item"><a href="#">Home</a></li>
                            <li className="breadcrumb-item"><a href="#">User</a></li>
                            <li className="breadcrumb-item active" aria-current="page">User Profile</li>
                        </ol>
                    </nav>
                </div>
            </div> */}
            <h4 className="mt-2">Profile details </h4><hr />
            { message && <div className='alert alert-danger alert-dismissible'>{message}</div>}
            <div className="card col-sm-8">
                <div className="card-body">
                    <span id="msg"></span>
                    <div className="row">
                        <div className="col-sm-4">
                            <p className="mb-0">Full Name</p>
                        </div>
                        <div className="col-sm-8">
                            <p className="text-muted mb-0">{userData.user_name}</p>
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="col-sm-4">
                            <p className="mb-0">Email</p>
                        </div>
                        <div className="col-sm-8">
                            <p className="text-muted mb-0">{userData.email}</p>
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="col-sm-4">
                            <p className="mb-0">Phone</p>
                        </div>
                        <div className="col-sm-8">
                            <p className="text-muted mb-0">{userData.phone}</p>
                        </div>
                    </div>
                    <hr />
                    
                    <div className="row">
                        <div className="col-sm-4">
                            <p className="mb-0">Address</p>
                        </div>
                        <div className="col-sm-8">
                            <p className="text-muted mb-0">{userData.address}</p>
                        </div>
                    </div>
                   
                    
                </div >
            </div >
            <div className='d-flex justify-content-center m-2'>
                <NavLink to={'/admin/profile/edit'}>
                    <button className='btn btn-primary waves-effect waves-light'>Edit Profile</button>
                </NavLink>
                <NavLink to={'/admin/profile/password'}>
                    <button className='btn btn-warning waves-effect waves-light text-white ms-3'>Change Password</button>
                </NavLink>
            </div>
        </div >

    );
}

export default Profile;
