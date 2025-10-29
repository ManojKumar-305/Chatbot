import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';
import { getCustomResponse } from '../chatbotResponses';
import { calculateExpression, formatCalculation } from '../utils/calculatorUtil';
import { TypingIndicator } from './TypingIndicator';

// Base response time in milliseconds (1.5 seconds)
const BASE_RESPONSE_TIME = 1500;
// Additional time per character for "typing" (50ms per character)
const TIME_PER_CHAR = 50;
// Maximum response time (5 seconds)
const MAX_RESPONSE_TIME = 5000;

// Function to calculate typing time based on response length
const calculateTypingTime = (response) => {
  const responseLength = typeof response === 'string' ? response.length : 20;
  const typingTime = BASE_RESPONSE_TIME + (responseLength * TIME_PER_CHAR);
  return Math.min(typingTime, MAX_RESPONSE_TIME);
};

// Function to ensure typing delay
const ensureTypingDelay = async (startTime, response) => {
  const typingTime = calculateTypingTime(response);
  const elapsedTime = Date.now() - startTime;
  if (elapsedTime < typingTime) {
    await new Promise(resolve => setTimeout(resolve, typingTime - elapsedTime));
  }
};

export function ChatInput({chatMessages, setChatMessages,}){
const [inputText, setInputText] = useState('');
const [isLoading, setIsLoading] = useState(false);

function saveInputText(event){
  setInputText(event.target.value);
}

const handleSpecialCommands = (text) => {
  if (text.startsWith('/')) {
    const [command, ...args] = text.slice(1).split(' ');
    switch (command.toLowerCase()) {
      case 'calc':
        try {
          const expression = args.join(' ');
          const result = calculateExpression(expression);
          return formatCalculation(expression, result);
        } catch {
          return "Invalid calculation. Examples:\n/calc 2 + 2\n/calc (5 + 3) * 2\n/calc 10 / 2.5";
        }
      case 'time':
        return `Current time: ${new Date().toLocaleTimeString()}`;
      case 'date':
        return `Current date: ${new Date().toLocaleDateString()}`;
      case 'help':
        return `Available commands:
• /calc [expression] - Calculate mathematical expressions
• /time - Get current time
• /date - Get current date
• /help - Show this help message`;
      default:
        return null;
    }
  }
  return null;
};

async function sendMessage(){
  if(isLoading || inputText === ''){
    return
  }
  setIsLoading(true);

  // Record start time for delay calculation
  const startTime = Date.now();

  setInputText('');
  const newChatMessages = [
    ...chatMessages,
    {
      message: inputText,
      sender: 'user',
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString()
    }];
    
    // Add typing indicator
    setChatMessages([
      ...newChatMessages,
      {
        message: <TypingIndicator />,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);
    
    // Prepare response while showing typing indicator
    const specialResponse = handleSpecialCommands(inputText);
    const customResponse = getCustomResponse(inputText);
    const response = specialResponse || 
      customResponse ||
      await Chatbot.getResponseAsync(inputText) || 
      "Sorry, I didn't get that. Can you try again?";

    // Wait for typing animation based on response length
    await ensureTypingDelay(startTime, response);

    // Show the actual response
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString()
      }
    ]);
  setIsLoading(false);
}

function handleKeyDown(event){
  if(event.key === 'Enter'){
    sendMessage();
  }if(event.key === 'Escape'){
    setInputText('');
  }          
}

return (
  <div className="chat-input-container">
    <input
      className="chat-input"
      placeholder="Send a message to chatbot" 
      size="30"
      onChange={saveInputText}
      onKeyDown={handleKeyDown}
      value={inputText}
    />
    <button 
      onClick={sendMessage}
      className="send-button"
    >
      {isLoading ? 'Sending...' : 'Send'}
    </button>
  </div>
);
}

