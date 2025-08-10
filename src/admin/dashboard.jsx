import { faQq } from '@fortawesome/free-brands-svg-icons';
import { faUser, faHeadSideVirus, faCode, faCircleQuestion, faBook } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

function Dashbord() {

    const [countdata, setCountdata] = useState([]);

    useEffect(() => {
        getCountData();
    }, [])

    function getCountData() {
        axios.get("http://localhost/codewar/api/dashboard.php/admin").then(function (response) {
            if (response.data != "blank") {
                setCountdata(response.data);
                console.log(response.data);
            }
        })
    }

    let login_admin = JSON.parse(localStorage.getItem("login_admin"));

    return (
        <>
            <div className="col main pt-5 mt-3">
                <div className="row mb-3">
                    {login_admin.usertype == 0 &&
                        <>
                            <div className="col-md-4 col-6 py-2">
                                <div className="card bg-success text-white h-100">
                                    <div className="card-body bg-success" style={{ backgroundColor: "#57b960" }}>
                                        <NavLink to={'/admin/users'} className="text-white link-offset-2 link-underline link-underline-opacity-0">
                                            <div className="rotate">
                                                <FontAwesomeIcon icon={faUser} size="3x" />
                                            </div>
                                            <h6 className="text-uppercase">Users</h6>
                                            <h1 className="display-4">{countdata.user_count}</h1>
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 col-6 py-2">
                                <div className="card text-white bg-danger h-100">
                                    <div className="card-body bg-danger">
                                        <NavLink to={'/admin/expert'} className="text-white link-offset-2 link-underline link-underline-opacity-0">
                                            <div className="rotate">
                                                <FontAwesomeIcon icon={faHeadSideVirus} size='3x' />
                                            </div>
                                            <h6 className="text-uppercase mt-1">Expert</h6>
                                            <h1 className="display-4">{countdata.expert_count}</h1>
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 col-6 py-2">
                                <div className="card text-white bg-info h-100">
                                    <div className="card-body bg-info">
                                        <NavLink to={'/admin/languages'} className="text-white link-offset-2 link-underline link-underline-opacity-0">
                                            <div className="rotate">
                                                <FontAwesomeIcon icon={faCode} size="3x" />
                                            </div>
                                            <h6 className="text-uppercase mt-1">Language</h6>
                                            <h1 className="display-4">{countdata.languages_count}</h1>
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                        </>
                    }
                    <div className="col-md-4 col-6 py-2">
                        <div className="card text-white bg-warning h-100">
                            <div className="card-body">
                                <NavLink to={'/admin/questions'} className="text-white link-offset-2 link-underline link-underline-opacity-0">
                                    <div className="rotate">
                                        <FontAwesomeIcon icon={faCircleQuestion} size="3x" />
                                    </div>
                                    <h6 className="text-uppercase mt-1">Questions</h6>
                                    <h1 className="display-4">{countdata.questions_count}</h1>
                                </NavLink>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-6 py-2">
                        <div className="card text-white bg-secondary h-100">
                            <div className="card-body">
                                <NavLink to={'/admin/book'} className="text-white link-offset-2 link-underline link-underline-opacity-0">
                                    <div className="rotate">
                                        <FontAwesomeIcon icon={faBook} size="3x" />
                                    </div>
                                    <h6 className="text-uppercase mt-1">Books</h6>
                                    <h1 className="display-4">{countdata.book_count}</h1>
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}
export default Dashbord;