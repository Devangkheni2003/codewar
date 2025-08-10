import { Link, useNavigate, useParams } from "react-router-dom";
import axios from 'axios';
import { useEffect, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { Alert , Form} from "react-bootstrap";

function TurialAdd() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [formvalue,setFormvalue] = useState({language_id:'',name:'',description:''});
    const [languageData,setLanguageData] = useState([]);
    const [status, setStatus] = useState("");
    const [checked_value, setChecked_value] = useState();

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
        // if (id) {
            getTutorialData();
        // }
    }, []);

    const getTutorialData= async()=> {
        axios.get(`http://localhost/codewar/api/tutorial.php/${id}`).then(function (response) {
            if (response.data !== "blank") {
                console.log(response.data);
                // setFormvalue({language_id:response.data.language_id,name:response.data.name,description:response.data.description});
                setFormvalue(response.data);
            }
            if (response.data.is_active == 1) {
                setChecked_value(true);
            } else {
                setChecked_value(false);
            }
        });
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
        const formdata = id ? { id: id, ...formvalue } : formvalue;
        try {
            const res = await axios.post("http://localhost/codewar/api/tutorial.php", formdata);
            if (res.data.inserted) {
                setshowSuccessAlert(true);
            } else if (res.data.updated) {
                setshowUpdatedAlert(true);
            } else if (res.data.error) {
                setshowDangerAlert(true);
            }
            setTimeout(() => {
                setshowSuccessAlert(false);
                setshowUpdatedAlert(false);
                setshowDangerAlert(false);
                navigate('/admin/tutorial');
            }, 2000);
        } catch (error) {
            console.error("Error:", error);
        }
    }

    // Conditional rendering to ensure form fields are rendered only when formvalue is populated
    // if (!formvalue.language_id && !id) {
    //     return <div>Loading...</div>;
    // }else{
console.log(formvalue);
    return (
        <div className="col main pt-5 mt-3">
            <div className='container'>
                <div className='row'>
                    <h4>Add Tutorial</h4>
                    <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
                    <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
                    <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
                    <div className='card'>
                        <div className='card-body'>
                            <form className="form row" onSubmit={form_Submit}>
                                <div className="col-md-6">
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
                                <div className='col-md-6'>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label">Title</label>
                                        <div className="col-sm-9">
                                            <input type="text" className="form-control" name="name" id="name" value={formvalue.name} onChange={form_Input} />
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label className="col-sm-3 col-form-label">Status</label>
                                    <div className="col-sm-9 ">     
                                        <Form.Check type="switch" id="custom-switch" name="status" label="" defaultValue={formvalue.status}
                                            defaultChecked={checked_value} onClick={(e) => {
                                                e.target.checked ? setStatus(1) : setStatus(0);
                                            }}
                                        />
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
                                    <Link to={'/admin/tutorial'} className='btn btn-danger ms-2' >Cancel</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
// }
}
export default TurialAdd;
