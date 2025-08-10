import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, Link } from 'react-router-dom';
import { Alert, Badge } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faSearch, faTrash } from '@fortawesome/free-solid-svg-icons';

function Question_list() {
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [questiondata, setQuestiondata] = useState([]);
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        getQuestionData();
    }, []);

    function getQuestionData() {
        axios.get("http://localhost/codewar/api/questions.php")
            .then(function (response) {
                if (response.data != "blank") {
                    setQuestiondata(response.data);
                }
            })
            .catch(function (error) {
                console.error("Error fetching question data:", error);
            });
    }

    function deleteData(id) {
        axios.delete(`http://localhost/codewar/api/questions.php/${id}`)
            .then(function (response) {
                if (response.data.deleted) {
                    setshowSuccessAlert(true);
                    setTimeout(() => {
                        setshowSuccessAlert(false);
                        getQuestionData();
                    }, 2000);
                } else if (response.data.error) {
                    setshowDangerAlert(true);
                    setTimeout(() => {
                        setshowDangerAlert(false);
                    }, 2000);
                }
            })
            .catch(function (error) {
                console.error("Error deleting question:", error);
            });
    }

    function searchContent(e) {
        const searchValue = e.target.value;
        setSearchValue(searchValue);
        if (searchValue) {
            axios.post(`http://localhost/codewar/api/search.php`, { question: searchValue }, { headers: { 'Content-Type': "multipart/form-data" } })
                .then(function (response) {
                    if (response.data != "blank") {
                        setQuestiondata(response.data);
                    } else {
                        setQuestiondata([]);
                    }
                })
                .catch(function (error) {
                    console.error("Error searching:", error);
                });
        } else {
            getQuestionData();
        }
    }

    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <div className='d-flex justify-content-between'>
                        <h4>Question List</h4>
                        <NavLink to={'/admin/questions/add'}>
                            <button className='btn btn-secondary btn-rounded '><i className="fa fa-plus me-2"></i>Add Question</button>
                        </NavLink>
                    </div>

                    <div className="p-1 pe-2 bg-light rounded rounded-pill shadow-sm my-4">
                        <div className="input-group">
                            <div className="input-group-prepend">
                                <button id="button-addon2" type="submit" className="btn">
                                    {/* <i className="fa fa-search"></i> */}
                                    <FontAwesomeIcon icon={faSearch} />
                                </button>
                            </div>
                            <input type="search" name="search" placeholder="Search here" aria-describedby="button-addon2" className="form-control border-0 bg-light" onKeyUp={searchContent} />
                        </div>
                    </div>
                    <Alert show={showDangerAlert} variant="danger">Data is not deleted, please try again.</Alert>
                    <Alert show={showSuccessAlert} variant="success">Record deleted successfully.</Alert>
                    <div className='table-responsive' >
                        <table className="table">
                            <thead>
                                <tr className='text-center'>
                                    <th scope="col">#</th>
                                    <th scope="col">Question</th>
                                    <th scope="col">Answer</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Language</th>
                                    <th scope="col">Type</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {questiondata.map((question, index) => (
                                    <tr key={question.id} className='text-center'>
                                        <th scope="row">{index + 1}</th>
                                        <td>{question.question}</td>
                                        <td>{question.answer}</td>
                                        <td>{question.is_active == 1 ? <Badge bg="success">Active</Badge> : <Badge bg="danger">Inactive</Badge>}</td>
                                        <td>{question.language}</td>
                                        <td>{question.type}</td>
                                        <td>
                                            <Link to={`/admin/questions/${question.id}`} className='btn btn-info mx-1'><FontAwesomeIcon icon={faEdit} /> Edit</Link>
                                            <button className='btn btn-danger mt-1' onClick={() => deleteData(question.id)}><FontAwesomeIcon icon={faTrash} /> Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Question_list;
