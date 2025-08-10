import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ChatWindow = ({ contact }) => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');

    const [expert_data, setExpert_data] = useState([]);
    const { tutorialName } = useParams();

    let userData = JSON.parse(localStorage.getItem("login_admin"));
console.log(userData);
    useEffect(() => {
        getExpertData();
        // getMessages();
    }, []);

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

    function getChatData() {
        axios.get("http://localhost/codewar/api/chat.php/",{
            expert_id:contact.expert_id,user_id:contact.user_id
        }).then(function (response) {
                if (response.data && response.data !== "blank") {
                    setExpert_data(response.data);
                }
            })
            .catch(function (error) {
                console.error("Error fetching tutorial data:", error);
            });
    }



    // Function to handle sending messages
    const sendMessage = () => {
        // if (inputMessage.trim() === '') {
        //     // If input message is empty, populate it with contact number
        //     setInputMessage(contact.contactNo);
        //     return;
        // }
        if (expert_data.length === 0) {
            console.error("Expert data not available yet.");
            return;
        }
        // Send the message
        axios.post('http://localhost/codewar/api/chat.php/', {
            message: inputMessage,
            sender: userData.id,
            receiver: expert_data[0].id,
            message_type: '1'
        }, { headers: { 'Content-Type': "multipart/form-data" } })
            .then(response => {
                // Handle success if needed
                console.log('Message sent successfully');
            })
            .catch(error => {
                // Handle error if needed
                console.error('Error sending message:', error);
            });

        // Update local state
        setMessages([...messages, { text: inputMessage, sender: userData.id,message_type:1 }]);
        setInputMessage('');
    };

    // console.log(expert_data);
    useEffect(() => {
        getMessages();
    }, [expert_data]);
    useEffect(() => {
        getChatData();
    }, [contact.expert_id,contact.user_id]);
    console.log(messages);

    function getMessages() {
        expert_data.map((map_val) => {
            console.log(map_val.id);
            // if (expert_data.length === 0) return; // Don't fetch messages if expert_data is not available yet
            axios.get('http://localhost/codewar/api/chat.php/' + map_val.id + '/' + userData.id)
                .then(response => {
                    console.log(response);
                    setMessages(response.data);
                })
                .catch(error => {
                    console.error('Error fetching messages:', error);
                });
        })
    }

    // Render a placeholder if contact is null
    // if (!contact) {
    //     return <div className="chat-window">Please select a contact</div>;
    // }

    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    };
    console.log(messages);
    return (
        <div className="chat-window">
            {/* <div className="chat-header text-black">{contact.name}</div> */}
            <div className="messages">
                {messages && messages.map((message, index) => (
                    <div key={index} className={`message ${message.message_type === '1' ? 'sent' : 'received'}`}>
                        {message.message}
                    </div>
                ))}
            </div>
            <div className="input-box">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
}

export default ChatWindow;
