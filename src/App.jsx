import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState(() => {
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });

  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const clearChat = () => {
    setChatMessages([]);
    localStorage.removeItem('chatMessages');
  };

  return(
    <div className="app-container">
      <div className="chat-header">
        {chatMessages.length > 0 && (
          <button onClick={clearChat} className="clear-chat-button">
            Clear Chat
          </button>
        )}
      </div>
      {chatMessages.length === 0 && (
        <p className="welcome-message">
          Welcome to the chatbot! Send a message to get started.  
        </p>
      )}
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />            
    </div>
  );
}

export default App
