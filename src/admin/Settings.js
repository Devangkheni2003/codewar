import React,{ useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate} from 'react-router-dom';
import { Form ,Alert} from "react-bootstrap";

function Settings() {
 
    const navigate = useNavigate();
    const [showDangerAlert, setshowDangerAlert] = useState(false);
    const [showSuccessAlert, setshowSuccessAlert] = useState(false);
    const [showUpdatedAlert, setshowUpdatedAlert] = useState('');
    const [formvalue,setFormvalue] = useState({name:'',metatitle:'',address:'',facebook_link:'',instragram_link:'',twitter_link:'',contact_no:'',email:'',about:''});
    const [logo, setLogo] = useState("");
    const [logo_pre, setLogo_pre] = useState("");
    const setLogoData = (e,param1) => {
        setLogo(e);
        setLogo_pre(param1);
    }

    const form_Input = (e)=>{
        setFormvalue({...formvalue, [e.target.name]:e.target.value});
    }

    useEffect(() => {
        getuser_data();
    }, []);
    const getuser_data= async()=>{
        axios.get(`http://localhost/codewar/api/settings.php`).then(function (response) {
            setFormvalue(response.data);
            setLogo(response.data.logo);
            console.log(response.data);
            setLogo_pre('http://localhost/codewar/public/picture/'+response.data.logo);

        });
    }
    
    const form_Submit=async(e)=>{
        e.preventDefault();
       
        let  formData = {site_name:formvalue.name,metatitle:formvalue.metatitle,address:formvalue.address,logo:logo,facebook_link:formvalue.facebook_link,instragram_link:formvalue.instragram_link,twitter_link:formvalue.twitter_link,contact_no:formvalue.contact_no,email:formvalue.email,about:formvalue.about};
        console.log(formData);
        const res = await axios.post("http://localhost/codewar/api/settings.php",formData,{
            headers:{'Content-Type':"multipart/form-data"}
        });
        if(res.data.inserted){
            setshowSuccessAlert(true);
            // setshowUpdatedAlert('');
            setTimeout(() => {
                setshowSuccessAlert(false);
                navigate('/admin/settings');               
            }, 3000);
            
        }else if(res.data.updated){
            setshowUpdatedAlert(true);
            setTimeout(() => {
                setshowUpdatedAlert(false);
                navigate('/admin/settings');
            }, 2000);
        }else if(res.data.error){
            setshowDangerAlert(true);
            setTimeout(() => {
                setshowDangerAlert(false);
            }, 3000);
        }
    }

    return (
        <div className="col main pt-5 mt-3">
           <div className='container'>
        <div className='row'>
            <h4>Settings</h4>
            <Alert show={showDangerAlert} variant="danger">Data is not inserted,please try again. </Alert>
            <Alert show={showSuccessAlert} variant="success">You have successfully inserted data.</Alert>
            <Alert show={showUpdatedAlert} variant="success">You have successfully Updated data.</Alert>
            <div className='card'>
                <div className='card-body'>
                    <form className="form row" onSubmit={form_Submit}>
                        <div className="col-md-6">
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">User Side Title</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" name="name" id="name" defaultValue={formvalue.name } onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">meta-title</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="metatitle" defaultValue={formvalue.metatitle} onChange={form_Input} />
                                </div>
                            </div>
                           
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Logo</label>
                                <div className="col-sm-9">
                                    <input type="file" className="form-control" id="image" name="logo" defaultValue={formvalue.logo} onChange={(e)=>setLogoData(e.target.files[0],URL.createObjectURL(e.target.files[0]))} />
                                    {logo_pre &&
                                        <div className='mt-3'>
                                            <img className='img-thumbnail' src={logo_pre} alt="Thumb" style={{width:"250px"}} />
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="col-sm-2 col-form-label">Address</label>
                                <textarea className="form-control" id="description" name="address" defaultValue={formvalue.address} onChange={form_Input} >
                                </textarea>
                            </div>
                        </div>
                        <div className='col-md-6'>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">FaceBook</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="facebook_link" defaultValue={formvalue.facebook_link} onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Instragram</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="instragram_link" defaultValue={formvalue.instragram_link} onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Twitter</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="twitter_link" defaultValue={formvalue.twitter_link} onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Contact No.</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="contact_no" defaultValue={formvalue.contact_no} onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">Email ID</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="meta-title" name="email" defaultValue={formvalue.email} onChange={form_Input} />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label className="col-sm-3 col-form-label">About Us</label>
                                <div className="col-sm-9">
                                    <textarea className="form-control" id="description" name="about" defaultValue={formvalue.about} onChange={form_Input} >
                                    </textarea>                                
                                </div>
                            </div>
                            
                        </div>

                        <div className='text-end'>
                            <button name="submit" value="submit" className='btn btn-primary'>Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
        </div>    
        
    );
}

export default Settings;
