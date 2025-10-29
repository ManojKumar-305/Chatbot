// Custom responses for different types of questions
export const customResponses = {
  // Greetings
  greetings: {
    patterns: [
      'hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'
    ],
    responses: [
      'Hello! How can I help you today?',
      'Hi there! What would you like to know?',
      'Hey! I\'m here to help. What\'s on your mind?',
      'Greetings! How may I assist you?'
    ]
  },

  // Questions about capabilities
  capabilities: {
    patterns: [
      'what can you do', 'help', 'features', 'what are you capable of', 
      'how can you help'
    ],
    responses: [
      `I can help you with various tasks:
1. Answer general questions
2. Perform calculations (/calc command)
3. Show time and date (/time, /date commands)
4. Provide helpful information
Type /help to see all available commands!`
    ]
  },

  // Personal questions
  personal: {
    patterns: [
      'who are you', 'what are you', 'your name', 'about you'
    ],
    responses: [
      'I\'m a friendly chatbot created to help answer your questions!',
      'I\'m your AI assistant, ready to help with information and tasks.',
      'Think of me as your helpful digital friend, here to assist you!'
    ]
  },

  // Weather-related
  weather: {
    patterns: [
      'weather', 'temperature', 'is it going to rain', 'forecast'
    ],
    responses: [
      'I can\'t check the weather directly, but I can suggest checking weather.com or your local weather service.',
      'For accurate weather information, try using a weather app or website!'
    ]
  },

  // Technical support
  technical: {
    patterns: [
      'error', 'problem', 'not working', 'help me fix', 'how to fix'
    ],
    responses: [
      'Could you please provide more details about the issue you\'re experiencing?',
      'To help you better, can you describe the problem in more detail?',
      'Let\'s try to solve this together. What exactly is happening?'
    ]
  },

  // Thank you responses
  thanks: {
    patterns: [
      'thank you', 'thanks', 'appreciate it', 'thank you so much'
    ],
    responses: [
      'You\'re welcome!',
      'Happy to help!',
      'Glad I could assist!',
      'Anytime! Let me know if you need anything else.'
    ]
  }
};

// Helper function to get random response
function getRandomResponse(responses) {
  const randomIndex = Math.floor(Math.random() * responses.length);
  return responses[randomIndex];
}

// Function to check if input matches any patterns
function matchesPattern(input, patterns) {
  return patterns.some(pattern => 
    input.toLowerCase().includes(pattern.toLowerCase())
  );
}

// Main function to get custom response
export function getCustomResponse(input) {
  for (const data of Object.values(customResponses)) {
    if (matchesPattern(input, data.patterns)) {
      return getRandomResponse(data.responses);
    }
  }
  return null; // No custom response found
}