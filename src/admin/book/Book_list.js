import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, Link } from 'react-router-dom';
import { Alert, Badge } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';

// import './App.css';

function Book_list() {
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [bookdata, setBookdata] = useState([]);

    useEffect(() => {
        getBookData();
    }, [])

    function getBookData() {
        axios.get("http://localhost/codewar/api/book.php/admin").then(function (response) {
            if (response.data != "blank") {
                setBookdata(response.data);
                console.log(response.data);
            }
        })
    }

    function delete_data(e) {
        axios.delete(`http://localhost/codewar/api/book.php/${e.target.value}`).then(function (response) {
            if (response.data.deleted) {
                console.log(response.data.deleted);
                setshowSuccessAlert(true);
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    getBookData();
                }, 2000);
            } else if (response.data.error) {
                setshowDangerAlert(true);
                setTimeout(() => {
                    setshowDangerAlert(false);
                    getBookData();
                }, 2000);
            }
        })
    }

    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <div className='d-flex justify-content-between'>
                        <h4>Book List</h4>
                        <NavLink to={'/admin/book/add'}>
                            <button className='btn btn-secondary btn-rounded '><i className="fa fa-plus me-2"></i>Add book</button>
                        </NavLink>
                    </div>
                    <Alert show={showDangerAlert} variant="danger">Data is not Deleted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully Delete the record.</Alert>
                    <div className='table-responsive' >
                        <table className="table">
                            <thead>
                                <tr className='text-center'>
                                    <th scope="col">#</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Image</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Author</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Language</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {

                                    bookdata.map((book_value, book_key) => {

                                        return (
                                            <tr key={book_key} className='text-center'>
                                                <th scope="row">{book_key + 1}</th>
                                                <td>{book_value.name}</td>
                                                <td><img src={`http://localhost/codewar/public/book_img/${book_value.image}`} width="100" height="100" /></td>
                                                <td>{book_value.is_active == 1 ?
                                                    <Badge bg="success">Active</Badge> : <Badge bg="danger">Unactive</Badge>}</td>
                                                <td>{book_value.author}</td>
                                                <td>{book_value.price}</td>
                                                <td>{book_value.language}</td>
                                                <td>
                                                    <Link to={`/admin/book/${book_value.id}`} className='btn btn-info mx-1'><FontAwesomeIcon icon={faPencil} /> Edit</Link>
                                                    <button className='btn btn-danger mx-1' onClick={delete_data} value={book_value.id} ><FontAwesomeIcon icon={faTrash} /> Delete</button>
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
        </div >
    );
}

export default Book_list;
