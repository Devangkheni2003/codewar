import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink, useParams } from 'react-router-dom';
import { Form, Alert } from "react-bootstrap";
// import '../App.css';

function Add_question() {

    const navigate = useNavigate();
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const { id } = useParams();
    const [formvalue, setFormvalue] = useState({ question: '', language_id: '', option1: '', option2: '', option3: '', option4: '', ans: '', type: '', is_active: '' });
    const [errors, setErrors] = useState({ question: '', language_id: '', option1: '', option2: '', option3: '', option4: '', ans: '', type: '', is_active: '' });
    const [ans, setAns] = useState(0);
    const [status, setStatus] = useState("");
    const [checked_value, setChecked_value] = useState();
    const [languageData, setLanguageData] = useState([]);
    const [inputValues, setInputValues] = useState([]);
    const [correctValues, setCorrectValues] = useState([]);

    const [optionValues, setOptionValues] = useState([]);
    const [updateOption, setUpdate_option] = useState([]);

    const [isCorrectValuesFetched, setIsCorrectValuesFetched] = useState('0');
    var temp_options = new Array();
    var temp_is_correct = new Array();
    function getLanguageData() {
        axios.get('http://localhost/codewar/api/languages.php').then(function (response) {
            if (response.data !== "blank") {
                setLanguageData(response.data);
            }
        });
    }


    const form_Input = (e) => {
        setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
    }

    useEffect(() => {
        getLanguageData();
        getbook_data();
    }, []);
    const getbook_data = async () => {
        if (id) {
            axios.get(`http://localhost/codewar/api/questions.php/${id}`).then(function (response) {
                setFormvalue(response.data);

                if (response.data.is_active == 1) {
                    setChecked_value(true);
                } else {
                    setChecked_value(false);
                }
                var option_str = response.data.options;
                temp_options = option_str.split(",");
                setInputValues(temp_options);
                var str2 = response.data.is_correct;
                temp_is_correct = str2.split(",");
                setCorrectValues(temp_is_correct);

            });
        }
    }
    useEffect(() => {
        if (correctValues && correctValues[0] === '1') {
            setAns(1);
        } else if (correctValues && correctValues[1] === '1') {
            setAns(2);
        } else if (correctValues && correctValues[2] === '1') {
            setAns(3);
        } else if (correctValues && correctValues[3] === '1') {
            setAns(4);
        } else {
            setAns(0);
        }
    }, [correctValues]);
    console.log(ans);
    useEffect(() => {
        if (!status && checked_value == true) {
            setStatus(1);
        } else {
            setStatus(0);
        }
    }, [checked_value]);
    
    const validateForm = () => {
        // console.log(optionValues);
        let valid = true;
        const newErrors = { question: '', language_id: '', option1: '', option2: '', option3: '', option4: '', ans: '', type: '' }

        if (!formvalue.question || formvalue.question == '') {
            valid = false;
            newErrors.question = 'Question is required';
        }

        if (!formvalue.language_id || formvalue.language_id === '') {
            valid = false;
            newErrors.language_id = 'Please select Language';
        }
        if (!formvalue.type || formvalue.type === '') {
            valid = false;
            newErrors.type = 'Please select Type';
        }
        if ((!ans || ans === 0) && !id) {
            valid = false;
            newErrors.ans = 'Please select ans';
        }

        // if (!formvalue.option1 || formvalue.option1 === '' || !formvalue.option2 || formvalue.option2 === '' || !formvalue.option3 || formvalue.option3 === '' || !formvalue.option4 || formvalue.option4 === '' || formvalue.options === '') {
        //     valid = false;
        //     newErrors.option1 = 'Please Fill all Options';
        // }
        if (!optionValues[0] || optionValues[0] === '' || !optionValues[1] || optionValues[1] === '' || !optionValues[2] || optionValues[2] === '' || !optionValues[3] || optionValues[3] === '') {
            if (id) {
                if (!inputValues[0] || inputValues[0] === '' || !inputValues[1] || inputValues[1] === '' || !inputValues[2] || inputValues[2] === '' || !inputValues[3] || inputValues[3] === '') {
                    // valid = true;
                    valid = false;
                    newErrors.option1 = 'Please Fill all Options1';
                }
            } else {
                valid = false;
                newErrors.option1 = 'Please Fill all Options2';
            }
        }

        setErrors(newErrors);

        setTimeout(() => {
            setErrors('');
        }, 3000);
        return valid;
    }

    console.log(correctValues);

    let update_option = [];
    useEffect(() => {
        if (id) {
        // if (optionValues && optionValues[0] === '') {
        //     update_option[0] = inputValues[0];
        // } else {
        //     update_option[0] = optionValues[0];
        // }
        console.log(inputValues);
        console.log(optionValues);
        if (optionValues[0]) {
            update_option[0] = optionValues[0];
        }else{
            update_option[0] = inputValues[0];
        }
        if (optionValues[1]) {
            update_option[1] = optionValues[1];
        }else{
            update_option[1] = inputValues[1];
        }
        if (optionValues[2]) {
            update_option[2] = optionValues[2];
        }else{
            update_option[2] = inputValues[2];
        }
        if (optionValues[3]) {
            update_option[3] = optionValues[3];
        }else{
            update_option[3] = inputValues[3];
        }
        // if (optionValues  && optionValues[1] === '') {
        //     update_option[1] = inputValues[1];
        // } else {
        //     update_option[1] = optionValues[1];
        // }

        // if (optionValues && inputValues && optionValues[2] === '') {
        //     update_option[2] = inputValues[2];
        // } else {
        //     update_option[2] = optionValues[2];
        // }

        // if (optionValues && inputValues && optionValues[3] === '') {
        //     update_option[3] = inputValues[3];
        // } else {
        //     update_option[3] = optionValues[3];
        // }

        setUpdate_option(update_option);
    }
    }, [inputValues,optionValues]);

    


    const form_Submit = async (e) => {
        e.preventDefault();

        if (validateForm()) {

            // setUpdate_option(update_option);
            console.log(updateOption);

            let formData;
            if (id) {
                formData = { id: id, question: formvalue.question, language_id: formvalue.language_id, option1: updateOption[0], option2: updateOption[1], option3: updateOption[2], option4: updateOption[3], ans: ans, is_active: status, type: formvalue.type };
            } else {
                formData = { question: formvalue.question, language_id: formvalue.language_id, option1: optionValues[0], option2: optionValues[1], option3: optionValues[2], option4: optionValues[3], ans: ans, is_active: status, type: formvalue.type };
            }
            console.log(formData);
            const res = await axios.post("http://localhost/codewar/api/questions.php", formData, {
                headers: { 'Content-Type': "multipart/form-data" }
            });
            if (res.data.inserted) {
                setshowSuccessAlert(true);
                // setshowUpdatedAlert('');
                setTimeout(() => {
                    setshowSuccessAlert(false);
                    navigate('/admin/questions');

                }, 2000);

            } else if (res.data.updated) {
                setshowUpdatedAlert(true);
                setTimeout(() => {
                    setshowUpdatedAlert(false);
                    navigate('/admin/questions');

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
                    <h4>Add Question</h4>
                    <div className='error text-danger'>
                        {errors.question && <p className='alert alert-danger'>{errors.question}</p>}
                        {errors.ans && <p className='alert alert-danger'>{errors.ans}</p>}
                        {errors.language_id && <p className='alert alert-danger'>{errors.language_id}</p>}
                        {errors.type && <p className='alert alert-danger'>{errors.type}</p>}
                        {errors.option1 && <p className='alert alert-danger'>{errors.option1}</p>}
                        {errors.option2 && <p className='alert alert-danger'>{errors.option2}</p>}
                        {errors.option3 && <p className='alert alert-danger'>{errors.option3}</p>}
                        {errors.option4 && <p className='alert alert-danger'>{errors.option4}</p>}
                    </div>
                    {/* { message && <div className={"alert alert-dismissible alert-"+(message.type)}>{message.msg}</div>} */}
                    <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <div className='card'>
                        <div className='card-body'>
                            <form className='form' onSubmit={form_Submit}>
                                <div className='col-12'>
                                    <div className='form-group row mb-2'>
                                        <div className="col-md-6">
                                            <label className="col-sm-3 col-form-label">Language<span className='text-danger'>*</span></label>
                                            <div className="col-sm-9">
                                                <select className='form-control' id="language_id" name="language_id" value={formvalue.language_id} onChange={form_Input}  >
                                                    <option>-- select --</option>
                                                    {languageData.map((language_value, language_key) => (
                                                        <option key={language_key} value={language_value.id}>{language_value.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="col-sm-3 col-form-label">Status</label>
                                            <div className="col-sm-9 ">
                                                {checked_value}
                                                <Form.Check type="switch" id="custom-switch" name="status" label="" defaultValue={formvalue.status} className='fa-xl'
                                                    defaultChecked={checked_value} onClick={(e) => {
                                                        e.target.checked ? setStatus(1) : setStatus(0);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="col-sm-3 col-form-label">Type<span className='text-danger'>*</span></label>
                                            <div className="col-sm-9">
                                                <select className='form-control' id="type" name="type" value={formvalue.type} onChange={form_Input}  >
                                                    <option>-- select --</option>
                                                    <option value="easy" > Easy </option>
                                                    <option value="medium" > Medium </option>
                                                    <option value="hard" > Hard </option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='form-group'>
                                        <label>Question<span className='text-danger'>*</span></label>
                                        <textarea type="text" className='form-control' defaultValue={formvalue.question} name="question" onChange={form_Input} ></textarea>
                                    </div>
                                    <div className='form-group row mt-2'>
                                        <div className='col-sm-6'>
                                            <label>option 1<span className='text-danger'>*</span></label>
                                            <div className='d-flex'>
                                                {inputValues ?
                                                    <input type="text" className='form-control me-2' name='option1' defaultValue={inputValues[0]} onChange={(e) => {
                                                        // items[1] = e.target.value;
                                                        setOptionValues({ ...optionValues, 0: e.target.value });
                                                    }} />
                                                    :
                                                    <input type="text" className='form-control me-2' name='option1' onChange={(e) => {
                                                        // items[1] = e.target.value;
                                                        setOptionValues({ ...optionValues, 0: e.target.value });
                                                    }} />
                                                }
                                                <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="1" defaultChecked={correctValues && correctValues[0] === '1'} onChange={(e) => {
                                                    e.target.checked || (correctValues && correctValues[0] === '1') ? setAns(1) : setAns(0);
                                                }} />
                                                {/* {correctValues && correctValues[0] == 1 ?
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="1" checked onClick={(e) => {
                                                        e.target.checked ? setAns(1) : setAns(0);
                                                    }} />
                                                    :
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="1" onClick={(e) => {
                                                        e.target.checked ? setAns(1) : setAns(0);
                                                    }} />
                                                } */}
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <label>option 2<span className='text-danger'>*</span></label>
                                            <div className='d-flex'>
                                                {inputValues ?
                                                    <input type="text" className='form-control me-2' name='option2'
                                                        defaultValue={inputValues[1]}
                                                        onChange={(e) => { setOptionValues({ ...optionValues, 1: e.target.value }) }} />
                                                    : <input type="text" className='form-control me-2' name='option2'
                                                        onChange={(e) => {
                                                            // items[1] = e.target.value;   
                                                            setOptionValues({ ...optionValues, 1: e.target.value });
                                                        }} />
                                                }
                                                <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="2" defaultChecked={correctValues && correctValues[1] === '1'} onChange={(e) => {
                                                    e.target.checked || (correctValues && correctValues[1] === '1') ? setAns(2) : setAns(0);
                                                }} />
                                                {/* {correctValues && correctValues[1] == 1 ?
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="2" checked id='answerradio2' onClick={(e) => {
                                                        e.target.checked ? setAns(2) : setAns(0);
                                                    }} />
                                                    :
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="2" id='answerradio2' onClick={(e) => {
                                                        e.target.checked ? setAns(2) : setAns(0);
                                                    }} />
                                                } */}
                                            </div>
                                        </div>
                                        <div className='col-sm-6 mt-2'>
                                            <label>option 3<span className='text-danger'>*</span></label>
                                            <div className='d-flex'>
                                                {inputValues ?
                                                    <input type="text" className='form-control me-2' name='option3' defaultValue={inputValues[2]} onChange={(e) => { setOptionValues({ ...optionValues, 2: e.target.value }) }} />
                                                    :
                                                    <input type="text" className='form-control me-2' name='option3' onChange={(e) => {
                                                        // items[1] = e.target.value;
                                                        setOptionValues({ ...optionValues, 2: e.target.value });
                                                    }} />
                                                }
                                                <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="3" defaultChecked={correctValues && correctValues[2] === '1'} onChange={(e) => {
                                                    e.target.checked || (correctValues && correctValues[2] === '1') ? setAns(3) : setAns(0);
                                                }} />
                                                {/* {correctValues && correctValues[2] == 1 ?
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="3" id='answerradio3' checked onClick={(e) => {
                                                        e.target.checked ? setAns(3) : setAns(0);
                                                    }} />
                                                    :
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="3" id='answerradio3' onClick={(e) => {
                                                        e.target.checked ? setAns(3) : setAns(0);
                                                    }} />

                                                } */}
                                            </div>
                                        </div>
                                        <div className='col-sm-6 mt-2'>
                                            <label>option 4<span className='text-danger'>*</span></label>
                                            <div className='d-flex'>
                                                {inputValues ?
                                                    <input type="text" className='form-control me-2' name='option4' defaultValue={inputValues[3]} onChange={(e) => { setOptionValues({ ...optionValues, 3: e.target.value }) }} />
                                                    :
                                                    <input type="text" className='form-control me-2' name='option4' onChange={(e) => {
                                                        // items[1] = e.target.value;
                                                        setOptionValues({ ...optionValues, 3: e.target.value });
                                                    }} />
                                                }
                                                <input type="radio" className='form-check-input m-auto fa-xl' name="ans" id='answerradio1' value="4" defaultChecked={correctValues && correctValues[3] === '1'} onChange={(e) => {
                                                    e.target.checked || (correctValues && correctValues[3] === '1') ? setAns(4) : setAns(0); console.log(ans);
                                                }} />

                                                {/* {correctValues && correctValues[3] == 1 ?
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="4
                                                    " id='answerradio4' checked onClick={(e) => {
                                                            e.target.checked ? setAns(4) : setAns(0);
                                                        }} />
                                                    :
                                                    <input type="radio" className='form-check-input m-auto fa-xl' name="ans" value="4
                                                    " id='answerradio4' onClick={(e) => {
                                                            e.target.checked ? setAns(4) : setAns(0);
                                                        }} />
                                                } */}
                                            </div>
                                        </div>
                                    </div>

                                    <div className='form-group mt-4 text-end'>
                                        <button name="submit" value="submit" className='btn btn-primary'>Submit</button>
                                        <NavLink to={'/admin/book'} className='btn btn-danger ms-2' >Cancel</NavLink>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default Add_question;
