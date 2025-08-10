import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAddressCard, faEnvelope, faLocation, faMapMarker, faPhone } from '@fortawesome/free-solid-svg-icons';

// import './App.css';

function Footer() {
  const [setting_data, setSetting_data] = useState([]);

  useEffect(() => {
    getSettingData();
  }, [])

  function getSettingData() {
    axios.get("http://localhost/codewar/api/settings.php").then(function (response) {
      if (response.data) {
        if (response.data != "blank") {
          setSetting_data(response.data);
          console.log(response.data);
        }

      }
    })
  }
  return (
    <>
      <div className="modal fade" id="userLogin" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content bg_modal">
            <div className="modal-header">
              {/* <h5 className="modal-title" id="staticBackdropLabel">Modal title</h5> */}
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body text-center">
              <h3>Login to CodeWar </h3>
              <p className='mb-1'>To access our best quality features first you have to login .</p>
              <p>CodeWar lets you improve your coding skills with learning and quize..</p>
              <NavLink to="/signin" ><button type="button" className="btn btn-warning " data-bs-dismiss="modal" style={{ borderRadius: "30px", color: "white" }}>Continue</button></NavLink>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid footer_bg">

        <footer className=" text-center text-lg-start text-white">
          <div className="container p-2">
            <div className="row mt-4">
              <div className="col-lg-4 col-md-6 mb-4 mb-md-0">

                <div className="rounded-circle bg-white shadow-1-strong d-flex align-items-center justify-content-center mb-4 mx-auto" style={{ width: "150px", height: "150px", overflow: "hidden" }} >
                  <img src={`/picture/` + setting_data.logo} height="125" alt=""
                    loading="lazy" className='rounded-circle' />
                </div>

                <p className="text-center">{setting_data.metatitle}</p>

                <ul className="list-unstyled d-flex flex-row justify-content-center">
                  <li>
                    <a className="text-white px-2" href={setting_data.facebook_link}>
                      <i className="fab fa-facebook-square"></i>
                    </a>
                  </li>
                  <li>
                    <a className="text-white px-2" href={setting_data.instragram_link}>
                      <i className="fab fa-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a className="text-white ps-2" href={setting_data.twitter_link}>
                      <i className="fab fa-twitter"></i>
                    </a>
                  </li>
                </ul>
              </div>


              <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase mb-4">About Us</h5>
                {setting_data.about}
              </div>

              <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase mb-4">Contact</h5>

                <ul className="list-unstyled">
                  <li>
                    <p><FontAwesomeIcon icon={faMapMarker} className='me-2' />{setting_data.address}</p>
                  </li>
                  <li>
                    <p><FontAwesomeIcon icon={faPhone} /><i className="fas fa-phone pe-2"></i>{setting_data.contact_no}</p>
                  </li>
                  <li>
                    <p><FontAwesomeIcon icon={faEnvelope} /><i className="fas fa-envelope pe-2 mb-0"></i>{setting_data.email}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center p-3" style={{ backgroundcolor: "rgba(0, 0, 0, 0.2)" }}>
            © 2024, <Link to="/" className="text-white">Codewar.com</Link>, Inc. or its affiliates:
          </div>
        </footer>

      </div>

      {/* <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/js/bootstrap.min.js" crossOrigin="anonymous"></script> */}

    </>
  );
}

export default Footer;
