import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { Link, NavLink, useNavigate } from 'react-router-dom';
// import './App.css';

function Header({ setSearchValue }) {
    const [logo, setLogo] = useState('');
    const [isNavCollapsed, setIsNavCollapsed] = useState(true);
    const [setting_data, setSetting_data] = useState([]);
    // const [searchvalue, setSearchvalue] = useState('');
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("login_user");

    useEffect(() => {
        getSettingData();
    }, [])

    function getSettingData() {
        axios.get("http://localhost/codewar/api/settings.php").then(function (response) {
            if (response.data) {
                if (response.data != "blank") {
                    setSetting_data(response.data);
                    // console.log(response.data);
                }

            }
        })
    }

    const Search_Content = (e) => {
        if (e.target.value) {
            setSearchValue(e.target.value);
            navigate('/search');

        } else {
            navigate('/');
        }

    }

    const LogOut = (e) => {
        // localStorage.clear();
        if (window.confirm("Do you realy want to Log Out?")) {
            localStorage.removeItem('login_user');
            navigate('/signin');
        }
    }

    const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);
    return (
        <>
            {/* <nav className="navbar navbar-expand-lg bg-transparent fixed-top">
                <div className="container-fluid">
                    <h3 className='ms-4'><NavLink to="/" className="nav-link site_title" aria-current="page"><b>{setting_data.name}</b></NavLink></h3>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbar-toggle" aria-controls="navbar-toggle" aria-expanded={!isNavCollapsed ? true : false} aria-label="Toggle navigation" onClick={handleNavCollapse}>
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div id="navbar-toggle" className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse justify-content-center`} id="navbarSupportedContent">
                        <ul className="navbar-nav  mb-2 mb-lg-0 ">
                            <li className="nav-item">
                                <NavLink to="/" className=" nav_title btn text-white" aria-current="page">Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/movies" className="nav_title nav-link text-white">Movies</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/tv_list" className="nav_title nav-link text-white">TV Shows</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/cartoon_list" className="nav_title nav-link text-white">Cartoon</NavLink>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    More To explore
                                </a>
                                <ul className="dropdown-menu dropdown-menu-dark" aria-labelledby="dropdownMenuButton2">
                                    <li><NavLink to="/latest" className="dropdown-item" >Latest</NavLink></li>
                                    <li><NavLink to="/upcoming" className="dropdown-item" >Upcoming</NavLink></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><NavLink to="/about_us" className="dropdown-item">About Us</NavLink></li>
                                    <li><NavLink to="/contact_us" className="dropdown-item">Contact Us</NavLink></li>
                                    {isLoggedIn ?
                                        (<><li><NavLink to="/profile" className="dropdown-item">Profile</NavLink></li>
                                            <li><button type="button" className="dropdown-item" onClick={LogOut}><i className='fas fa-sign-out-alt m-2'></i>Log Out</button></li></>)
                                        : (<li><NavLink to="/signin" className="dropdown-item">Sign In</NavLink></li>)
                                    }
                                </ul>
                            </li>

                        </ul>

                    </div>

                    <div class="p-1 pe-2 bg-light rounded rounded-pill shadow-sm mb-4">
                        <div class="input-group">
                        <div class="input-group-prepend">
                            <button id="button-addon2" type="submit" class="btn btn-link text-warning"><i class="fa fa-search"></i></button>
                        </div>
                        <input type="search" name="serach" placeholder="search here " aria-describedby="button-addon2" class="form-control border-0 bg-light" onKeyUp={Search_Content}/>
                        </div>
                    </div>

                </div>
            </nav> */}

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-0 py-3">
                <div className="container-xl">
                    <a className="navbar-brand ms-5" href="#">
                        <img src={`/picture/`+setting_data.logo} className="h-8 m-5" width={75}  alt="..." />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarCollapse">
                        <div className="navbar-nav mx-lg-auto">
                            {/* <a className="nav-item nav-link" href="#" aria-current="page">Home</a> */}
                            <NavLink to={'/'} className="nav-item nav-link" >Home</NavLink>
                            <NavLink to={'tutorial'} className="nav-item nav-link" >Tutorial</NavLink>
                            <NavLink to={'book'} className="nav-item nav-link" >Book Purchase</NavLink>
                            {/* <a className="nav-item nav-link" href="#">Tutorial</a> */}
                            {/* <a className="nav-item nav-link" href="#">Book Purchase</a> */}
                            <NavLink to={'quize'} className="nav-item nav-link" href="#">Play Quiz</NavLink>
                            <NavLink to={'leaderboard'} className="nav-item nav-link" href="#">Leader Board</NavLink>
                            <NavLink to={'about'} className="nav-item nav-link" href="#">About Us</NavLink>
                            <NavLink to={'contact'} className="nav-item nav-link" href="#">Contact Us</NavLink>

                        </div>

                        {isLoggedIn ?
                            (
                                <div className="navbar-nav ms-lg-4">
                                    <NavLink to="/profile" className="nav-item nav-link">Profile</NavLink>
                                    <button type="button" className="nav-item nav-link" onClick={LogOut}><i className='fas fa-sign-out-alt m-2'></i>Log Out</button>
                                </div>
                            )
                            : (<div className="navbar-nav ms-lg-4"><NavLink to="/signin" className="dropdown-item">Sign In</NavLink> </div>)
                        }
                        {/* <div className="navbar-nav ms-lg-4">
                            <a className="nav-item nav-link" href="#">Sign in</a>
                        </div>
                        <div className="d-flex align-items-lg-center mt-3 mt-lg-0">
                            <a href="#" className="btn btn-sm btn-primary w-full w-lg-auto">
                                Register
                            </a>
                        </div> */}
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Header;
