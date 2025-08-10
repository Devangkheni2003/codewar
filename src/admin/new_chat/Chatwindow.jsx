
import { useEffect, useState } from 'react';
import './Chatwindow.css';
import axios from 'axios';

function Chatwindow() {

    const [user_data, setUser_data] = useState([]);
    const [user_id, setUser_id] = useState(null);
    const [expert_id, setExpert_id] = useState(null);
    const [chatdata, setChatdata] = useState(null);

    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');

    let expertdata = JSON.parse(localStorage.getItem('login_admin'));
    console.log(expertdata);
    function getExpertData() {
        axios.get("http://localhost/codewar/api/chat.php/" + expertdata.id)
            .then(function (response) {
                if (response.data && response.data.result !== "please check the data") {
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

    function handleContactClick(user_id, expert_id) {

        setUser_id(user_id);
        setExpert_id(expert_id);
        axios.get("http://localhost/codewar/api/chat.php/" + expert_id + "/" + user_id).then(function (response) {
            if (response.data && response.data !== "blank") {
                setMessages(response.data);
            }
        })
            .catch(function (error) {
                console.error("Error fetching tutorial data:", error);
            });
    };
    console.log(messages);
    const sendMessage = () => {
        // if (inputMessage.trim() === '') {
        //     // If input message is empty, populate it with contact number
        //     setInputMessage(contact.contactNo);
        //     return;
        // }
        if (user_data.length === 0) {
            console.error("Expert data not available yet.");
            return;
        }
        // Send the message
        axios.post('http://localhost/codewar/api/chat.php/', {
            message: inputMessage,
            sender: expert_id,
            receiver: user_id,
            message_type: '2'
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
        setMessages([...messages, { message: inputMessage, sender: expert_id, message_type: 2 }]);
        setInputMessage('');
    };


    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <>
            <div className="col chat-app px-0" >
                <div className="contact_list mt-5 bg-white">
                    <ul className='list-group'>
                        {user_data && 
                        user_data.map(user => (
                           
                            // <div key={user.id}>
                                <li className='list-group-item' key={user.id} onClick={() => handleContactClick(user.user_id, user.expert_id)}>
                                    <img src={`/expert_img/`+user.picture} className='rounded-circle img-fluid' width='45px' />
                                    <span className="selected-contact-name h-6 ms-3">{user.username}</span>
                                </li>
                            // </div>
                           
                        ))}
                    </ul>
                </div>

                <div className="chat-window mt-5">
                    <div className="messages">
                        {messages && messages.map((message, index) => (
                            <div key={index} className={`message ${message.message_type === '1' ? 'received' : 'sent'}`}>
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
            </div>
        </>
    );
}

export default Chatwindow;