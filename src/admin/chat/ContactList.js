import React, { useEffect, useState } from 'react';
import './ChatCode.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ContactList = (props) => {
    const [selectedContact, setSelectedContact] = useState([]);
    const [user_data, setUser_data] = useState([]);
    const [contactUser, setcontactUser] = useState(null);
    const [contactExpert, setcontactExpert] = useState(null);
    const { tutorialName } = useParams();
    let userData = JSON.parse(localStorage.getItem('login_admin'));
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
        axios.get("http://localhost/codewar/api/chat.php/" + userData.id)
            .then(function (response) {
                if (response.data && response.data !== "blank") {
                    setUser_data(response.data);
                }
            })
            .catch(function (error) {
                console.error("Error fetching tutorial data:", error);
            });
    }
    useEffect(() => {
        getExpertData();
    }, []);
    console.log(user_data);

    function handleContactClick(user_id,expert_id) {
        // setSelectedContact(contact);
        // onSelectContact(contact);
        setcontactUser(user_id);
        setcontactExpert(expert_id);
        props.updateState([user_id,expert_id]);
    };

    return (
        <div className="contact-list mt-5 bg-white">
            <ul className='list-group'>
                {user_data.map(contact => (
                    <div >
                        {/*contact.id === (selectedContact?.id || -1) ? (
                            <div className=' '  >
                                <li className='list-group-item' key={contact.id} onClick={() => handleContactClick(contact.user_id)}>
                                    <span className="selected-contact-name">{contact.username}</span>
                                </li>
                            </div>
                        ) : (
                            <div>{contact.name}</div>
                        )*/}
                        <li className='list-group-item' key={contact.id} onClick={() => handleContactClick(contact.user_id,contact.expert_id)}>
                            <span className="selected-contact-name">{contact.username}</span>
                        </li>
                    </div>
                ))}
            </ul>
        </div>
    );
}

export default ContactList;
