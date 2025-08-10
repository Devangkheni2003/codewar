import { Alert, Badge } from 'react-bootstrap';
import { NavLink, Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

function TutorialList() {

    const [showDeleteAlert, setshowDeleteAlert] = useState(false);
    const [showNotDeleteAlert, setshowNotDeleteAlert] = useState(false);
    const [tutorialsdata, setTutorialsdata] = useState([]);

    useEffect(() => {
        getLanguagesData();
    }, []);
    function getLanguagesData() {
        axios.get(`http://localhost/codewar/api/tutorial.php`).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setTutorialsdata(response.data);
                console.log(response.data);
            }

        });
    }
    function delete_data(e) {
        axios.delete(`http://localhost/codewar/api/tutorial.php/${e.target.value}`).then(function (response) {
            if (response.data.deleted) {
                console.log(response.data.deleted);
                setshowDeleteAlert(true);
                setTimeout(() => {
                    setshowDeleteAlert(false);
                    getLanguagesData();
                }, 2000);
            } else if (response.data.error) {
                setshowNotDeleteAlert(true);
                setTimeout(() => {
                    setshowNotDeleteAlert(false);
                    getLanguagesData();
                }, 2000);
            }
        })
    }
    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <div className='d-flex justify-content-between'>
                        <h4>Tutorial List</h4>
                        <NavLink to={'/admin/tutorial/add'}>
                            <button className='btn btn-secondary btn-rounded '><i className="fa fa-plus me-2"></i>Add Tutorial</button>
                        </NavLink>
                    </div>
                    <Alert show={showDeleteAlert} variant="success">Data is successfully Deleted.</Alert>
                    <Alert show={showNotDeleteAlert} variant="danger">Data is not Deleted,please try again.</Alert>
                    <div className='table-responsive' >
                        <table className="table">
                            <thead>
                                <tr className='text-center'>
                                    <th scope="col">#</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Language</th>
                                    <th scope="col">Is Active</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    tutorialsdata.map((tutorial_value, tutorial_key) => {
                                        return (
                                            <tr key={tutorial_key}>
                                                <td className="text-center" scope="row">{tutorial_key + 1}</td>
                                                <td className="text-center">{tutorial_value.name}</td>
                                                <td className="text-center">{tutorial_value.lan_name}</td>
                                                <td className="text-center">{tutorial_value.is_active == 1 ?
                                                    <Badge bg="success">Active</Badge> : <Badge bg="danger">Unactive</Badge>}</td>
                                                <td className="text-center">
                                                    <Link to={`/admin/tutorial/${tutorial_value.id}`} className='btn btn-info mx-1'><FontAwesomeIcon icon={faEdit} /> Edit</Link>
                                                    <button className='btn btn-danger mx-1' onClick={delete_data} value={tutorial_value.id} ><FontAwesomeIcon icon={faTrash} /> Delete</button>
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

export default TutorialList;