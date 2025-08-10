import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import ContactList from './ContactList';
import './ChatCode.css';
import { useParams } from 'react-router-dom';

const ChatApp = () => {
  const [selectedContact, setSelectedContact] = useState([]);
  // const tutorialName = useParams();
  return (
    <div className="col-md-9 col-lg-10 chat-app ">
      <ContactList onSelectContact={setSelectedContact}  />
      <ChatWindow contact={selectedContact} />
    </div>
  );
}

export default ChatApp;
