import React, { useEffect, useState } from 'react';
import './ChatCode.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ContactList = ({ onSelectContact }) => {
    const [selectedContact, setSelectedContact] = useState(null);
    const [expert_data, setExpert_data] = useState([]);
    const { tutorialName } = useParams();

    const staticContacts = [
        {
            id: 1,
            name: "John Doe",
            description: "John Doe is an experienced software engineer with expertise in C language development.",
            contentExperience: "John Doe has over 10 years of experience in software development, specializing in C language programming. He has worked on various projects, including embedded systems development and low-level programming tasks.",
            image: "expert.jpg",
            email: "john.doe@example.com",
            qualification: "Bachelor's in Computer Science",
            designation: "Senior Software Engineer"
        }
    ];
    function getExpertData() {
        axios.get("http://localhost/codewar/api/expert.php/" + tutorialName)
            .then(function (response) {
                if (response.data && response.data !== "blank") {
                    setExpert_data(response.data);
                }
            })
            .catch(function (error) {
                console.error("Error fetching tutorial data:", error);
            });
    }
    useEffect(() => {
        getExpertData();
    },[])
    const handleContactClick = (contact) => {
        setSelectedContact(contact);
        onSelectContact(contact);
    };

    return (
        <div className="contact-list  ">
            {expert_data.map(contact => (
                // <div >
                    // {/* {contact.id === (selectedContact?.id || -1) ? ( */}
                    <div className='bg-black text-white' key={contact.id} onClick={() => handleContactClick(contact)} >
                        <div className='card-content'>
                            <div className="selected-contact-name">{contact.name}</div>
                            <img className='mt-3' style={{ borderRadius: "45px" ,width:"180px"}} src={'/expert_img/'+contact.picture} alt={contact.name} />
                            <div className="selected-contact-description">{contact.description}</div>
                        </div>
                        <div className="selected-contact-info">
                            <div><strong>Name:</strong> {contact.user_name}</div>
                            <div><strong>Email:</strong> {contact.email}</div>
                            <div><strong>speciality:</strong> {contact.speciality}</div>
                            <div><strong>From:</strong> {contact.address}</div>
                            {/* <div><strong>Designation:</strong> {contact.designation }</div>
                            <div><strong>Experience:</strong> {contact.contentExperience}</div> */}
                        </div>
                    </div>
                    // {/* ) : ( */}
                    // {/* <div>{contact.name}</div> */}
                    // {/* )} */}
                // </div>
            ))}
        </div>
    );
}

export default ContactList;
