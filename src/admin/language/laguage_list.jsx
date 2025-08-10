import axios from 'axios';
import { useEffect, useState } from 'react';
import { NavLink, Link, useParams, useNavigate } from 'react-router-dom';
import { Alert, Badge, Form } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

function LanguageList() {

    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showDeleteAlert, setshowDeleteAlert] = useState(false);
    const [showNotDeleteAlert, setshowNotDeleteAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const { id } = useParams();
    const [formvalue, setFormvalue] = useState({ name: '', is_active: '' });
    const [status, setStatus] = useState('');
    const [checked_value, setChecked_value] = useState();

    const [languagesdata, setLanguagesdata] = useState([]);
    // const [singledata,setSingledata] = useState([]);
    const navigate = useNavigate();
    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }
    const form_Submit = async (e) => {
        e.preventDefault();
        let formData;
        if (id) {
            console.log(formvalue);
            formData = { id: id, name: formvalue.name, is_active: status };
        } else {
            formData = { name: formvalue.name, is_active: status };
        }

        const res = await axios.post("http://localhost/codewar/api/languages.php", formData);
        if (res.data.inserted) {
            setshowSuccessAlert(true);
            getLanguagesData();
            setFormvalue({ name: '' });
            setTimeout(() => {
                setshowSuccessAlert(false);
            }, 2000);
        } else if (res.data.updated) {
            setshowUpdatedAlert(true);
            getLanguagesData();
            setFormvalue({ name: '' });
            setTimeout(() => {
                setshowUpdatedAlert(false);
            }, 2000);
        }
        // navigate('/admin/languages');
        window.location.href = '/admin/languages';
    }

    useEffect(() => {
        getLanguagesData();
    }, []);

    useEffect(() => {
        if (id) {
            getLanguagesSigleData();
        }
    }, [id]);

    function getLanguagesData() {
        axios.get(`http://localhost/codewar/api/languages.php`).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setLanguagesdata(response.data);
                console.log(response.data);
            }

        });
    }
    function getLanguagesSigleData() {
        axios.get(`http://localhost/codewar/api/languages.php/${id}`).then(function (response) {
            if (response.data != "blank") {
                setFormvalue(response.data.single);
                if (response.data.single.is_active == 1) {
                    setChecked_value(true);
                } else {
                    setChecked_value(false);
                }
            }
            console.log(response.data);
        });
    }

    function delete_data(e) {
        axios.delete(`http://localhost/codewar/api/languages.php/${e.target.value}`).then(function (response) {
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
                        <h4>Languages List</h4>
                    </div>
                    <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <Alert show={showDeleteAlert} variant="success">Data is successfully Deleted.</Alert>
                    <Alert show={showNotDeleteAlert} variant="danger">Data is not Deleted,please try again.</Alert>
                    <div className='card'>
                        <div className='card-body'>
                            <form className="form row" onSubmit={form_Submit}>
                                <div className='col-lg-6'>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Title :</label>
                                        <div className="col-sm-9">
                                            <input type="text" className="form-control" name="name" id="name" defaultValue={formvalue.name} onChange={form_Input} />
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Status :</label>
                                        <div className="col-sm-9 d-flex">
                                            <Form.Check type="switch" className='my-auto' defaultValue={formvalue.is_active} defaultChecked={checked_value}
                                                onClick={(e) => { e.target.checked ? setStatus(1) : setStatus(0); }} />
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-2'>
                                    <div className='text-end'>
                                        <button name="submit" value="submit" className='btn btn-primary'>Submit</button>
                                        <Link to={'/admin/tutorial'} className='btn btn-danger ms-2' >Cancel</Link>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className='table-responsive' >
                        <table className="table">
                            <thead>
                                <tr className='text-center'>
                                    <th scope="col">#</th>
                                    <th scope="col">Language</th>
                                    <th scope="col">Is Active</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    languagesdata.map((language_value, language_key) => {
                                        return (
                                            <tr key={language_key} className=''>
                                                <th className="text-center" scope="row">{language_key + 1}</th>
                                                <td className="text-center">{language_value.name}</td>
                                                <td className="text-center">{language_value.is_active == 1 ?
                                                    <Badge bg="success">Active</Badge> : <Badge bg="danger">Unactive</Badge>}</td>
                                                {/* <td className="text-center w-25">{language_value.is_active}</td> */}
                                                <td className="text-center">
                                                    <Link to={`/admin/languages/${language_value.id}`} className='btn btn-info mx-1'><FontAwesomeIcon icon={faEdit} /> Edit</Link>
                                                    <button className='btn btn-danger mx-1' onClick={delete_data} value={language_value.id} ><FontAwesomeIcon icon={faTrash} /> Delete</button>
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

export default LanguageList;