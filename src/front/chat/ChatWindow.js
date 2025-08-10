import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const ChatWindow = ({ contact }) => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');

    const [expert_data, setExpert_data] = useState([]);
    const { tutorialName } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        getExpertData();
        // getMessages();
    }, []);

    function getExpertData() {
        axios.get("http://localhost/codewar/api/expert.php/" + tutorialName)
            .then(function (response) {
                if (response.data && response.data !== "blank") {
                    setExpert_data(response.data);
                }else if(response.data[0] == "blank"){
                    navigate('/tutorial/'+ tutorialName);
                }
                console.log(response);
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
            sender: 3,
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
        setMessages([...messages, { message: inputMessage, sender: '3', message_type: '1' }]);
        setInputMessage('');
    };

    console.log(messages);
    useEffect(() => {
        getMessages();
    }, [expert_data]);
    console.log(messages);

    function getMessages() {
        expert_data.map((map_val) => {
            console.log(map_val.id);
            // if (expert_data.length === 0) return; // Don't fetch messages if expert_data is not available yet
            axios.get('http://localhost/codewar/api/chat.php/' + map_val.id + '/' + 3)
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

    return (
        <div className="chat-window">
            {/* <div className="chat-header text-black">{contact.name}</div> */}
            <div className="messages">
                {messages != '' && 
                messages.map((message, index) => (
                    message ?
                    <div key={index} className={`message ${message.message_type === '1' ? 'sent' : 'received'}`}>
                        {message.message}
                    </div>
                    :''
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
