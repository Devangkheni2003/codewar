import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, Link } from 'react-router-dom';
import { Alert, Badge, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArchive, faEdit, faStar, faTrash } from '@fortawesome/free-solid-svg-icons';
import emailjs from 'emailjs-com';
import { Modal } from 'react-bootstrap';
// import './App.css';

function User_list() {
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showstatus, setshowstatus] = useState();
    const [expertdata, setExpertdata] = useState([]);

    useEffect(() => {
        getExpertData();
    }, [])

    function getExpertData() {
        axios.get("http://localhost/codewar/api/users.php/admin").then(function (response) {
            if (response.data != "blank") {
                setExpertdata(response.data);
                console.log(response.data);
            }
        })
    }

    function delete_data(e) {
        axios.delete(`http://localhost/codewar/api/expert.php/${e.target.value}`).then(function (response) {
            if (response.data.deleted) {
                console.log(response.data.deleted);
                setshowSuccessAlert(true);
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    getExpertData();
                }, 2000);
            } else if (response.data.error) {
                setshowDangerAlert(true);
                setTimeout(() => {
                    setshowDangerAlert(false);
                    getExpertData();
                }, 2000);
            }
        })
    }
    const [showModal, setShowModal] = useState(false);
    const [userId, setUserId] = useState(null);

    const handleCloseModal = () => setShowModal(false);
    const handleShowModal = (userId) => {
        setUserId(userId);
        setShowModal(true);
    };

    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <div className='d-flex justify-content-between'>
                        <h4>User List</h4>
                    </div>
                    <Alert show={showDangerAlert} variant="danger">Something went wrong,please Try Again...</Alert>
                    <Alert show={showSuccessAlert} variant="success">This Expert is approved successfully.</Alert>
                    {/* <Alert show={showstatus} variant="success">email sent successfully.</Alert> */}
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr className='text-center'>
                                    <th scope="col">#</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Phone No.</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    expertdata.map((expert_value, expert_key) => {
                                        return (
                                            <tr key={expert_key} className='text-center'>
                                                <th scope="row">{expert_key + 1}</th>
                                                <td>{expert_value.name}</td>
                                                <td>{expert_value.email}</td>
                                                <td>{expert_value.phone}</td>
                                                <td>
                                                    <Button variant="primary" onClick={() => handleShowModal(expert_value.id)}>
                                                        <FontAwesomeIcon icon={faStar} className='fa-bounce' /> Show Achievement <FontAwesomeIcon icon={faStar} className='fa-bounce' />
                                                    </Button></td>
                                            </tr>
                                        );
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <Modal show={showModal} onHide={handleCloseModal} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>User Achievement</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {/* Render your component inside the modal body */}
                    <MyComponentToDisplay userId={userId} />
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseModal}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>

    );
}

const MyComponentToDisplay = ({ userId }) => {
    const [acheive, setAcheieve] = useState([]);
    // let login_user = JSON.parse(localStorage.getItem("login_user"));

    useEffect(() => {
        getAchievementData();
    }, []);

    function getAchievementData() {
        axios.get(`http://localhost/codewar/api/achievement.php/` + userId).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setAcheieve(response.data);
                console.log(response.data);
            }
        });
    }

    console.log(acheive);
    return (
        <>
            <div className="container">
                <div className="row">
                    {acheive.length > 0 ? (
                        acheive.map((acheive) => (
                            <div className="mt-4">
                                <div className="achievement-box text-white m-auto">
                                    <div className="achievement-box-icon d-flex ">
                                        <div className="m-auto">
                                            {acheive.lan_name}
                                        </div>
                                    </div>
                                    <div className="achievement-box-namebar-area">
                                        <span>score : {acheive.score}/15</span>
                                        <div className="achievement-box-bar">
                                            {acheive.level == 'easy' &&
                                                < div className="achievement-box-status-25"></div>
                                            }
                                            {acheive.level == 'medium' &&
                                                < div className="achievement-box-status-50"></div>
                                            }
                                            {acheive.level == 'hard' &&
                                                < div className="achievement-box-status-100"></div>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className='text-center'>No achievements found.</div>
                    )
                    }
                </div>
            </div >

        </>
    );
};

export default User_list;
