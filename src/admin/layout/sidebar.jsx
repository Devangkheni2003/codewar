import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faBookOpen, faGear, faBook, faChalkboardTeacher, faUserCheck, faUsers, faL, faTrophy, faQuestion } from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { faRProject } from '@fortawesome/free-brands-svg-icons';

function Sidebar(props) {
    // console.log(props.props);
    let login_admin = JSON.parse(localStorage.getItem("login_admin"));
    // console.log(login_admin.usertype);

    return (
        <>

            <div className={`col-md-3 col-lg-2 sidebar min-vh-100 col-auto pl-0 ${props.props == true ? 'collapse' : ''}`} id="sidebar" role="navigation" style={{ backgroundColor: "#e9ecef", transition: 'width 2s' }}>
                <ul className="nav flex-column sticky-top pl-0 pt-5 p-3 mt-0 ">
                    <li className="nav-item mb-3 mt-3">
                        <NavLink to="/admin" className="nav-link text-center" style={{ backgroundColor: '#fff' }}>
                            <img src={`/cw-192x192.png`} className="rounded" alt="Login image" width="70%" />
                        </NavLink>
                    </li>
                    <li className="nav-item mb-2 mt-3">
                        <NavLink to="/admin/dashboard" className="nav-link text-secondary" >
                            <FontAwesomeIcon icon={faHouse} /><span className="ms-2">Dashboard</span>
                        </NavLink>
                    </li>
                    {login_admin.usertype == 0 &&
                        <>
                            <li className="nav-item mb-2">
                                <NavLink to="/admin/expert" className="nav-link text-secondary">
                                    <FontAwesomeIcon icon={faUserCheck} /><span className="ms-2">Expert</span>
                                </NavLink>
                            </li>
                            <li className="nav-item mb-2">
                                <NavLink to="/admin/users" className="nav-link text-secondary">
                                    <FontAwesomeIcon icon={faUsers} /><span className="ms-2">Users</span>
                                </NavLink>
                            </li>
                        </>
                    }
                    <li className="nav-item mb-2">
                        <NavLink to="/admin/tutorial" className="nav-link text-secondary">
                            <FontAwesomeIcon icon={faBookOpen} /><span className="ms-2">Tutorial</span>
                        </NavLink>
                    </li>
                    {login_admin.usertype == 0 &&
                        <>
                            <li className="nav-item mb-2">
                                <NavLink to="/admin/languages" className="nav-link text-secondary">
                                    <FontAwesomeIcon icon={faL} /><span className="ms-2">Languages</span>
                                </NavLink>
                            </li>
                            <li className="nav-item mb-2">
                                <NavLink to="/admin/book" className="nav-link text-secondary">
                                    <FontAwesomeIcon icon={faBook} /><span className="ms-2">Books</span>
                                </NavLink>
                            </li>
                            <li className="nav-item mb-2">
                                <NavLink to="/admin/leaderboard" className="nav-link text-secondary">
                                    <FontAwesomeIcon icon={faTrophy} /><span className="ms-2">Leaderboard</span>
                                </NavLink>
                            </li>
                        </>
                    }
                    <li className="nav-item mb-2">
                        <NavLink to="/admin/questions" className="nav-link text-secondary">
                            <FontAwesomeIcon icon={faQuestion} /><span className="ms-2">Questions</span>
                        </NavLink>
                    </li>
                    {login_admin.usertype == 1 &&
                        <li className="nav-item mb-2">
                            <NavLink to="/admin/userchat" className="nav-link text-secondary">
                                <FontAwesomeIcon icon={faChalkboardTeacher} /><span className="ms-2">User Chat</span>
                            </NavLink>
                        </li>
                    }
                    {login_admin.usertype == 0 &&
                        <li className="nav-item mb-2">
                            <NavLink to="/admin/settings" className="nav-link text-secondary">
                                <FontAwesomeIcon icon={faGear} /> <span className="ms-2">Settings</span>
                            </NavLink>
                        </li>
                    }
                </ul>
            </div>
        </>
    );
}

export default Sidebar;