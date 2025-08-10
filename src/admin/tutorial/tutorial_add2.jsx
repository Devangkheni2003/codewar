import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink, useParams } from 'react-router-dom';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Form, Alert } from "react-bootstrap";
// import '../App.css';

function TutorialAdd() {

    const navigate = useNavigate();
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const { id } = useParams();
    const [formvalue, setFormvalue] = useState({ name: '', language_id: '', description: '', is_active:'' });
    const [errors, setErrors] = useState({ name: '', language_id: '', description: '', is_active:'' });
    // const [image, setImage] = useState("");
    // const [image_pre, setImage_pre] = useState("");
    const [status, setStatus] = useState("");
    const [checked_value, setChecked_value] = useState();
    const [languageData,setLanguageData] = useState([]);

    function getLanguageData() {
        axios.get('http://localhost/codewar/api/languages.php').then(function (response) {
            if (response.data !== "blank") {
                setLanguageData(response.data);
            }
        });
    }

    // const setImageData = (e, param1) => {
    //     setImage(e);
    //     setImage_pre(param1);
    // }

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }

    useEffect(() => {
        getLanguageData();
        gettutorial_data();
    }, []);

    const gettutorial_data = async () => {
        if (id) {
        axios.get(`http://localhost/codewar/api/tutorial.php/${id}`).then(function (response) {
            setTimeout(()=>{
                setFormvalue(response.data);
            }, 2000);
            
            if (response.data.is_active == 1) {
                setChecked_value(true);
            } else {
                setChecked_value(false);
            }

        });
    }
    }
  
    console.log(formvalue);
    const validateForm = () => {
        let valid = true;
        const newErrors = { name: '', language_id: '', description: ''}

        if (!formvalue.name || formvalue.name == '') {
            valid = false;
            newErrors.name = 'Tutorial Topic is required';
        }
        
        if (!formvalue.language_id || formvalue.language_id === '') {
            newErrors.language_id = 'Please select Language';
        }

        if (!formvalue.description || formvalue.description === '') {
            // valid = false;
            newErrors.description = 'Please enter description';
        }
        
        console.log(newErrors);
        // console.log(status);
        setErrors(newErrors);

        setTimeout(() => {
            setErrors('');
        }, 3000);
        return valid;
    }
    useEffect(() => {
        if (!status && checked_value == true) {
            setStatus(1);
        } else {
            setStatus(0);
        }
    }, [checked_value]);

    const form_Submit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            let formData;
            if (id) {
                formData = { id: id, name: formvalue.name, language_id: formvalue.language_id, description: formvalue.description, is_active:status };
            } else {
                formData = { name: formvalue.name, language_id: formvalue.language_id, description: formvalue.description, is_active:status };
            }
            console.log(formData);
            const res = await axios.post("http://localhost/codewar/api/tutorial.php", formData, {
                headers: { 'Content-Type': "multipart/form-data" }
            });
            if (res.data.inserted) {
                setshowSuccessAlert(true);
                // setshowUpdatedAlert('');
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    navigate('/admin/tutorial');

                }, 2000);

            } else if (res.data.updated) {
                setshowUpdatedAlert(true);
                setTimeout(() => {
                    setshowUpdatedAlert(false);
                    navigate('/admin/tutorial');

                }, 2000);
            } else if (res.data.error) {
                setshowDangerAlert(true);
                setTimeout(() => {
                    setshowDangerAlert(false);
                }, 3000);
            }
        }
    }

    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <h4>Add Tutorial</h4>
                    <div className='error text-danger'>
                        {errors.name && <p className='alert alert-danger'>{errors.name}</p>}
                        {errors.language_id && <p className='alert alert-danger'>{errors.language_id}</p>}
                        {errors.description && <p className='alert alert-danger'>{errors.description}</p>}
                    </div>
                    <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <div className='card'>
                        <div className='card-body'>
                            <form className="form row" onSubmit={form_Submit}>
                                <div className="col-md-6">
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Title</label>
                                        <div className="col-sm-9">
                                            <input type="text" className="form-control" name="name" id="name" defaultValue={formvalue.name} onChange={form_Input} />
                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Status</label>
                                        <div className="col-sm-9 ">     
                                        {checked_value}   
                                            <Form.Check type="switch" id="custom-switch" name="status" label="" defaultValue={formvalue.status}
                                                defaultChecked={checked_value} onClick={(e) => {
                                                    e.target.checked ? setStatus(1) : setStatus(0);
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Language</label>
                                        <div className="col-sm-9">
                                            <select className='form-control' id="language_id" name="language_id" value={formvalue.language_id} onChange={form_Input}  >
                                                <option>-- select --</option>
                                                {languageData.map((language_value, language_key) => (
                                                    <option key={language_key} value={language_value.id}>{language_value.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-12'>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Description</label>
                                        <div className="col-sm-9">
                                            <CKEditor
                                                editor={ClassicEditor}
                                                name="description"
                                                id="description"
                                                onChange={(e, editor) => {
                                                    setFormvalue({
                                                        ...formvalue,
                                                        description: editor.getData(),
                                                    });
                                                }}
                                                data={formvalue.description}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className='text-end'>
                                    <button name="submit" value="submit" className='btn btn-primary'>Submit</button>
                                    <NavLink to={'/admin/tutorial'} className='btn btn-danger ms-2' >Cancel</NavLink>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );

}

export default TutorialAdd;