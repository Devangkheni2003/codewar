import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import ContactList from './ContactList';
import './ChatCode.css';
import { useParams } from 'react-router-dom';

const ChatApp = () => {
  const [selectedContact, setSelectedContact] = useState(null);
  // const tutorialName = useParams();
  return (
    <div className="chat-app  px-0 bg-dark">
      <ContactList onSelectContact={setSelectedContact}  />
      <ChatWindow contact={selectedContact} />
    </div>
  );
}

export default ChatApp;
