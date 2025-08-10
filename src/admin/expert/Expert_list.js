import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, Link } from 'react-router-dom';
import { Alert, Badge, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import emailjs from 'emailjs-com';
// import './App.css';

function Expert_list() {
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showstatus, setshowstatus] = useState();
    const [expertdata, setExpertdata] = useState([]);

    useEffect(() => {
        getExpertData();
    }, [])

    function getExpertData() {
        axios.get("http://localhost/codewar/api/expert.php/admin").then(function (response) {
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
    function fun_approve(e) {
        axios.put(`http://localhost/codewar/api/expert.php/${e.target.value}`).then(function (response) {
            if (response.data.email) {
                console.log(response.data);
                console.log(e.target.value);
                setshowSuccessAlert(true);
                setshowstatus(true);
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    // setUseremail(response.data.success.email);
                    try {
                        //   emailjs.send('service_lxve3x1', 'template_aw49slm', {
                        //   to_email: response.data.email,
                        // }, 'Y4Dm7z4Av5NbOr_t3');

                        const templateaPaams = {
                            to_email: response.data.email,
                            password: response.data.pwd,
                            // user_id: "Y4Dm7z4Av5NbOr_t3"
                        };

                        emailjs.send('service_lxve3x1', 'template_aw49slm', templateaPaams, 'Y4Dm7z4Av5NbOr_t3').
                            then((res) => {
                                console.log('success');
                            }).catch((error) => {
                                console.log(error);
                            });

                        // setStatus('Email sent successfully');
                    } catch (error) {
                        console.error('Error sending email:', error);
                        // setStatus('Failed to send email');
                    }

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

    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <div className='d-flex justify-content-between'>
                        <h4>Expert List</h4>
                        {/* <NavLink to={'/admin/book/add'}>
                            <button className='btn btn-secondary btn-rounded '><i className="fa fa-plus me-2"></i></button>
                        </NavLink> */}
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
                                    <th scope="col">Image</th>
                                    {/* <th scope="col">Status</th> */}
                                    <th scope="col">Status</th>
                                    <th scope="col">speciality</th>
                                    <th scope="col">email</th>
                                    {/* <th scope="col">Action</th> */}
                                </tr>
                            </thead>
                            <tbody>
                                {

                                    expertdata.map((expert_value, expert_key) => {

                                        return (
                                            <tr key={expert_key} className='text-center'>
                                                <th scope="row">{expert_key + 1}</th>
                                                <td>{expert_value.user_name}</td>
                                                <td>
                                                    {expert_value.image ?
                                                        <img src={`http://localhost/codewar/public/expert_img/${expert_value.image}`} width="100" height="100" />
                                                        :
                                                        <img src={`http://localhost/codewar/public/expert_img/user.png`} width="100" height="100" />
                                                    }
                                                </td>
                                                {/* <td>{expert_value.is_active == 1 ?
                                                    <Badge bg="success">Active</Badge> : <Badge bg="danger">Unactive</Badge>}</td> */}
                                                <td>{expert_value.is_approve == 1 ?
                                                    <Badge bg="success">Approved</Badge> : <Button variant="warning" onClick={fun_approve} value={expert_value.id} >Approve</Button>}</td>
                                                <td>{expert_value.speciality}</td>
                                                <td>{expert_value.email}</td>
                                                <td>
                                                    {/* <Link to={`/admin/book/${expert_value.id}`} className='btn btn-info mx-1'><FontAwesomeIcon icon={faEdit}></FontAwesomeIcon> Edit</Link>
                                <button className='btn btn-danger mx-1'onClick={delete_data} value={expert_value.id} ><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon> Delete</button>                             */}
                                                </td>

                                            </tr>
                                        );
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Expert_list;
