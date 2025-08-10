import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink, useParams } from 'react-router-dom';
import { Form, Alert } from "react-bootstrap";
// import '../App.css';

function Add_book() {

    const navigate = useNavigate();
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const { id } = useParams();
    const [formvalue, setFormvalue] = useState({ name: '', author: '', language_id: '', price: '', image: '', is_active: '' });
    const [errors, setErrors] = useState({ name: '', author: '', language_id: '', price: '', image: '', is_active: '' });
    const [image, setImage] = useState("");
    const [image_pre, setImage_pre] = useState("");
    const [status, setStatus] = useState("");
    const [checked_value, setChecked_value] = useState();
    const [languageData, setLanguageData] = useState([]);

    function getLanguageData() {
        axios.get('http://localhost/codewar/api/languages.php').then(function (response) {
            if (response.data !== "blank") {
                setLanguageData(response.data);
            }
        });
    }

    const setImageData = (e, param1) => {
        setImage(e);
        setImage_pre(param1);
    }

    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }

    useEffect(() => {
        getLanguageData();
        getbook_data();
    }, []);
    const getbook_data = async () => {
        axios.get(`http://localhost/codewar/api/book.php/${id}`).then(function (response) {
            setFormvalue(response.data);
            setImage(response.data.image);
            // setBack_image(response.data.back_image);
            // setCon_video(response.data.con_video);

            if (id) {
                setImage_pre('http://localhost/codewar/public/book_img/' + response.data.image);
            }
            if (response.data.is_active == 1) {
                setChecked_value(true);
            } else {
                setChecked_value(false);
            }

            // let check;
            // if (response.data.status == 1) {
            //     check = "checked";
            // }
        });
    }
    // console.log(formvalue);
    const validateForm = () => {
        let valid = true;
        const newErrors = { name: '', author: '', language_id: '', price: '', image: '', description: '' }

        if (!formvalue.name || formvalue.name == '') {
            valid = false;
            newErrors.name = 'Book Name is required';
        }
        if (!formvalue.author || formvalue.author == '') {
            valid = false;
            newErrors.metatitle = 'Author name is required';
        }

        if (!formvalue.language_id || formvalue.language_id === '') {
            newErrors.language_id = 'Please select Language';
        }

        if (!formvalue.price || formvalue.price === '') {
            // valid = false;
            newErrors.price = 'Please enter price';
        }
        if (!formvalue.description || formvalue.description === '') {
            // valid = false;
            newErrors.price = 'Please enter description';
        }
        if (!image || image === '') {
            // valid = false;
            newErrors.image = 'Please Add poster for your content';
        }
        // if (formvalue.con_video === '') {
        //     // valid = false;
        //     newErrors.con_video = 'Please Add video of content';
        // }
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
                formData = { id: id, name: formvalue.name, language_id: formvalue.language_id, author: formvalue.author, price: formvalue.price, image: image, is_active: status, description: formvalue.description };
            } else {
                formData = { name: formvalue.name, language_id: formvalue.language_id, author: formvalue.author, price: formvalue.price, image: image, is_active: status, description: formvalue.description };
            }
            console.log(formData);
            const res = await axios.post("http://localhost/codewar/api/book.php", formData, {
                headers: { 'Content-Type': "multipart/form-data" }
            });
            if (res.data.inserted) {
                setshowSuccessAlert(true);
                // setshowUpdatedAlert('');
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    navigate('/admin/book');

                }, 2000);

            } else if (res.data.updated) {
                setshowUpdatedAlert(true);
                setTimeout(() => {
                    setshowUpdatedAlert(false);
                    navigate('/admin/book');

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
                    <h4>Add Book</h4>
                    <div className='error text-danger'>
                        {errors.name && <p className='alert alert-danger'>{errors.name}</p>}
                        {errors.author && <p className='alert alert-danger'>{errors.author}</p>}
                        {errors.language_id && <p className='alert alert-danger'>{errors.language_id}</p>}
                        {errors.price && <p className='alert alert-danger'>{errors.price}</p>}
                        {errors.description && <p className='alert alert-danger'>{errors.description}</p>}
                        {errors.image && <p className='alert alert-danger'>{errors.image}</p>}
                    </div>
                    {/* { message && <div className={"alert alert-dismissible alert-"+(message.type)}>{message.msg}</div>} */}
                    <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <div className='card'>
                        <div className='card-body'>
                            <form className="form row" onSubmit={form_Submit}>
                                <div className="col-md-6">
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Book Name</label>
                                        <div className="col-sm-9">
                                            <input type="text" className="form-control" name="name" id="name" defaultValue={formvalue.name} onChange={form_Input} />
                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Price</label>
                                        <div className="col-sm-9">
                                            <input type="text" className="form-control" id="price" name="price" defaultValue={formvalue.price} onChange={form_Input} />
                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Author</label>
                                        <div className="col-sm-9 ">
                                            <input type="text" className="form-control" id="author" name="author" defaultValue={formvalue.author} onChange={form_Input} />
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
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Image</label>
                                        <div className="col-sm-9">
                                            <input type="file" className="form-control" id="image" name="image" defaultValue={formvalue.image} onChange={(e) => setImageData(e.target.files[0], URL.createObjectURL(e.target.files[0]))} />
                                            {image_pre &&
                                                <div className='mt-3'>
                                                    <img className='img-thumbnail' src={image_pre} alt="Thumb" style={{ width: "250px" }} />
                                                </div>
                                            }
                                        </div>
                                    </div>
                                    {/* <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Content Video</label>
                                <div className="col-sm-9">
                                    <input type="file"  accept=".mp4" className="form-control" id="con_video" name="con_video" defaultValue={formvalue.con_video} onChange={(e)=>setCon_videoData(e.target.files[0],URL.createObjectURL(e.target.files[0]))}  />
                                </div>
                            </div> */}
                                </div>
                                {/* onChange={(e)=>setImage(URL.createObjectURL(e.target.files[0]))} */}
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
                                    {/* <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Genre</label>
                                <div className="col-sm-9">
                                    <select className='form-control'  id="genre" name="genre" value={formvalue.genre} onChange={form_Input}  >
                                        <option>-- select --</option>
                                        <option value="1">Action</option>
                                        <option value="2">Comedy</option>
                                        <option value="3">Drama</option>
                                        <option value="4">Romentic</option>
                                        <option value="5">Thriller</option>
                                        <option value="6">Adventure</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Release Date</label>
                                <div className="col-sm-9">
                                    <input type="date" className="form-control" id="release_date" name="release_date" value={formvalue.release_date} onChange={form_Input}  />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Duration</label>
                                <div className="col-sm-9">
                                    <input type="time" className="form-control timepicker"  step="2" id="duration" name="duration" value={formvalue.duration} onChange={form_Input}  />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Back-Image</label>
                                <div className="col-sm-9">
                                    <input type="file" className="form-control" id="b_image" name="b_image" defaultValue={formvalue.back_image} onChange={(e)=>setBack_imageData(e.target.files[0],URL.createObjectURL(e.target.files[0]))} />
                                    {back_image_pre &&
                                        <div className='mt-3'>
                                            <img className='img-thumbnail' src={back_image_pre} alt="Thumb" style={{width:"250px"}} />
                                        </div>
                                    }
                                </div>
                            </div>
                            {con_video_pre &&
                                <div className="mb-3 row">
                                    <video width="500" controls autoPlay >
                                        <source src={con_video_pre} type="" />
                                    </video>
                                </div>
                            }
                        </div>*/}
                                    <div className="mb-3">
                                        <label className="col-sm-2 col-form-label">Descreption</label>
                                        <textarea className="form-control" id="description" name="description" defaultValue={formvalue.description} onChange={form_Input}  >

                                        </textarea>
                                    </div>
                                </div>

                                <div className='text-end'>
                                    <button name="submit" value="submit" className='btn btn-primary'>Submit</button>
                                    <NavLink to={'/admin/book'} className='btn btn-danger ms-2' >Cancel</NavLink>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default Add_book;
