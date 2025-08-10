import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useNavigate, useParams} from 'react-router-dom';

import '../../App.css';
  
function Header() {
    const navigate = useNavigate();
    let userData = JSON.parse(localStorage.getItem('login_admin'));
    const LogOut = (e)=>{
        // localStorage.clear();
        localStorage.removeItem('login_admin');
        navigate('/login');
    }
    return (
        <>
        {/* <div className="container-fluid"> */}
            <a className="navbar-brand text-start text-info">CodeWar</a>
            <div className="dropdown ">
                <button className="btn text-white dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    {userData.user_name}
                </button>
                <ul className="dropdown-menu "  style={{right: "0px",left: "-70px"}}>
                    <li><NavLink to="/admin/profile" className="dropdown-item" ><i className='fa fa-user m-2'></i>My profile</NavLink></li>
                    <li><button type="button" className="dropdown-item" onClick={LogOut} ><i className='fas fa-sign-out-alt m-2'></i>Log Out</button></li>
                </ul>
            </div>  
        {/* </div> */}
        </>
    )
}

export default Header;
