import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Quizegame.css';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { Button, Modal } from 'react-bootstrap';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Achievement() {

    const [acheive, setAcheieve] = useState([]);
    let login_user = JSON.parse(localStorage.getItem("login_user"));

    const [showModal, setShowModal] = useState(false);
    const [userId, setUserId] = useState(null);
    const [lan, setLan] = useState(null);
    const handleCloseModal = () => setShowModal(false);
    const handleShowModal = (userId,lan_name) => {
        setUserId(userId);
        setLan(lan_name);
        setShowModal(true);
    };

    useEffect(() => {
        getAchievementData();
    }, []);

    function getAchievementData() {
        axios.get(`http://localhost/codewar/api/achievement.php/` + login_user.id).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setAcheieve(response.data);
                console.log(response.data);
            }
        });
    }



    console.log(acheive);
    return (
        <>
            <div className="container">
                <div className="row">
                    {acheive && acheive.length > 0 ?
                        acheive.map((acheive) => (
                            <div className="col-6 mt-4">
                                <div className="achievement-box">
                                    <div className="achievement-box-icon d-flex ">
                                        <div className="m-auto">
                                            {acheive.lan_name}
                                        </div>
                                    </div>
                                    <div className="achievement-box-namebar-area">
                                        <div className='d-flex justify-content-between'>
                                            <span>score : {acheive.score}/15</span>
                                            {acheive.level == 'hard' &&
                                                // <button className='btn btn-primary btn-sm text-end' onClick={handleDownload}>Download Certificate</button>
                                                <Button variant="primary" onClick={() => handleShowModal(acheive.user_id,acheive.lan_name)}>
                                                    Show Achievement
                                                </Button>
                                            }
                                        </div>
                                        <div className="achievement-box-bar">
                                            {acheive.level == 'easy' &&
                                                < div className="achievement-box-status-25"></div>
                                            }
                                            {acheive.level == 'medium' &&
                                                < div className="achievement-box-status-50"></div>
                                            }
                                            {acheive.level == 'hard' &&
                                                < div className="achievement-box-status-100"></div>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                        :
                        <div className='text-center mt-5 alert alert-primary bg-danger-subtle'>You haven't achieve any suceess yet</div>
                    }


                    <Modal show={showModal} onHide={handleCloseModal} size="xl">
                        <Modal.Header closeButton>
                            <Modal.Title>Achievement Certificate</Modal.Title>
                        </Modal.Header>
                        <Modal.Body className='table-responsive overflow-visible-lg'>
                            {/* Render your component inside the modal body */}
                            <MyComponentToDisplay userId={userId} lan={lan} />
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleCloseModal}>
                                Close
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            </div >

        </>
    );
}

const MyComponentToDisplay = ({ userId,lan }) => {

    const [acheive_modal, setAcheieve_modal] = useState([]);

    useEffect(() => {
        getAchievementData();
    }, []);
    function getAchievementData() {
        axios.get(`http://localhost/codewar/api/achievement.php/` + userId +`/`+lan).then(function (response) {
            console.log(response);
            if (response.data != "blank") {
                setAcheieve_modal(response.data);
                console.log(response.data);
            }
        });
    }
    const certificateRef = useRef(null);
    const handleDownload = () => {
        // Assuming the certificate data is fetched from an API
        // axios.get('http://localhost/codewar/api/getCertificate.php/' + login_user.id, { responseType: 'blob' })
        //     .then(response => {
        //         const url = window.URL.createObjectURL(new Blob([response.data]));
        //         const link = document.createElement('a');
        //         link.href = url;
        //         link.setAttribute('download', 'certificate.pdf');
        //         document.body.appendChild(link);
        //         link.click();
        //     })
        //     .catch(error => console.error('Error downloading certificate:', error));
        const input = certificateRef.current;

        html2canvas(input)
            .then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF();
                const imgWidth = 210;
                const pageHeight = 295;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                while (heightLeft >= 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }

                pdf.save('certificate.pdf');
            })
            .catch((error) => {
                console.error('Error generating PDF:', error);
            });
    };
    return (
        <>
            {/* <body> */}
            <button className='btn btn-primary btn-sm text-end' onClick={handleDownload}>Download Certificate</button>
            {acheive_modal.length > 0 ? (
                acheive_modal.map((acheive_modal) => (
                    <div ref={certificateRef} className="certificate container pm-certificate-container" style={{ position: "relative", width: "800px", height: "600px", backgroundColor: "#618597", padding: "30px", color: "#333", fontFamily: "'Open Sans', sans-serif", boxShadow: "0 0 5px rgba(0, 0, 0, .5)" }}>
                        <div className="outer-border" style={{ width: "794px", height: "594px", position: "absolute", left: "50%", marginLeft: "-397px", top: "50%", marginTop: "-297px", border: "2px solid #fff" }}></div>
                        <div className="inner-border" style={{ width: "730px", height: "530px", position: "absolute", left: "50%", marginLeft: "-365px", top: "50%", marginTop: "-265px", border: "2px solid #fff" }}></div>
                        <div className="pm-certificate-border col-xs-12" style={{ position: "relative", width: "720px", height: "520px", padding: "0", border: "1px solid #E1E5F0", backgroundColor: "rgba(255, 255, 255, 1)", backgroundImage: "none", left: "50%", marginLeft: "-360px", top: "50%", marginTop: "-260px" }}>
                            <div className="row pm-certificate-header">
                                <div className="pm-certificate-title cursive col-xs-12 text-center" style={{ marginBottom: "10px" }}>
                                    <h2>Codewar Certificate of Completion of Quize</h2>
                                </div>
                            </div>
                            <div className="row pm-certificate-body">
                                <div className="pm-certificate-block" style={{ width: "650px", height: "200px", position: "relative", left: "50%", marginLeft: "-325px", top: "70px", marginTop: "0" }}>
                                    <div className="col-xs-12">
                                        <div className="row">
                                            <div className="col-xs-2"></div>
                                            <div className="pm-certificate-name underline margin-0 col-xs-8 text-center">
                                                <span className="pm-name-text bold">{acheive_modal.username}</span>
                                            </div>
                                            <div className="col-xs-2"></div>
                                        </div>
                                    </div>
                                    <div className="col-xs-12">
                                        <div className="row">
                                            <div className="col-xs-2"></div>
                                            <div className="pm-earned col-xs-8 text-center">
                                                <span className="pm-earned-text padding-0 block cursive">has earned</span>
                                                <span className="pm-credits-text block bold sans">{acheive_modal.score} Points</span>
                                            </div>
                                            <div className="col-xs-2"></div>
                                            <div className="col-xs-12"></div>
                                        </div>
                                    </div>
                                    <div className="col-xs-12">
                                        <div className="row">
                                            <div className="col-xs-2"></div>
                                            <div className="pm-course-title col-xs-8 text-center">
                                                <span className="pm-earned-text block cursive">while completing the training course of</span>
                                            </div>
                                            <div className="col-xs-2"></div>
                                        </div>
                                    </div>
                                    <div className="col-xs-12">
                                        <div className="row">
                                            <div className="col-xs-2"></div>
                                            <div className="pm-course-title underline col-xs-8 text-center">
                                                <span className="pm-credits-text block bold sans">{acheive_modal.lan_name}</span>
                                            </div>
                                            <div className="col-xs-2"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xs-12">
                                    <div className="row">
                                        <div className="pm-certificate-footer row" style={{ width: "650px", height: "100px", position: "relative", left: "50%", marginLeft: "-325px", bottom: "-105px" }}>
                                            <div className="col-4 pm-certified col-xs-4 text-center">
                                                <span className="pm-credits-text block sans">CodeWar.com</span>
                                                <span className="pm-empty-space block underline" style={{ height: "40px", width: "100%" }}><img src="/picture/sign.png" style={{ position: "absolute", width: "130px", left: "47px", bottom: "-30px" }} />
                                                </span>
                                                <span className="bold block">Surat,Gujarat,India</span>
                                            </div>
                                            <div className="col-4"></div>
                                            <div className="col-4 pm-certified col-xs-4 text-center">
                                                <span className="pm-credits-text block sans">Date Completed</span>
                                                <span className="pm-empty-space block underline" style={{ height: "40px", width: "100%", fontSize: "medium" }}>08/09/2003</span>
                                                <span className="bold block">DOB: </span>
                                                {/* <span className="bold block">Social Security # (last 4 digits)</span> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className='text-center'>No achievements found.</div>
            )
            }

            {/* </body> */}
        </>
    );
}
export default Achievement;