import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWindow = ({ onSendWhatsApp, onSendSMS }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI healthcare assistant. I can help you with vaccination schedules, health queries, and outbreak information. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage, selectedLanguage);
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (message, language) => {
    const lowerMessage = message.toLowerCase();
    
    if (language === 'hi') {
      if (lowerMessage.includes('polio') || lowerMessage.includes('tika')) {
        return "पोलियो का टीका आमतौर पर 6 सप्ताह, 10 सप्ताह, 14 सप्ताह और 16-24 महीने की उम्र में लगाया जाता है। कृपया अपने बच्चे की जन्म तिथि बताएं ताकि मैं सटीक जानकारी दे सकूं।";
      } else if (lowerMessage.includes('bcg') || lowerMessage.includes('बीसीजी')) {
        return "BCG का टीका जन्म के समय या जल्द से जल्द लगाया जाना चाहिए। यह टीका तपेदिक से बचाता है।";
      } else if (lowerMessage.includes('measles') || lowerMessage.includes('खसरा')) {
        return "खसरा का टीका 9 महीने और 15-18 महीने की उम्र में लगाया जाता है। यह बहुत महत्वपूर्ण टीका है।";
      } else {
        return "मैं आपकी स्वास्थ्य संबंधी जानकारी में मदद कर सकता हूं। कृपया अपने सवाल को और विस्तार से बताएं।";
      }
    } else {
      if (lowerMessage.includes('polio') || lowerMessage.includes('vaccine')) {
        return "Polio vaccine is typically given at 6 weeks, 10 weeks, 14 weeks, and 16-24 months of age. Please provide your child's date of birth for accurate information.";
      } else if (lowerMessage.includes('bcg')) {
        return "BCG vaccine should be given at birth or as soon as possible. It protects against tuberculosis.";
      } else if (lowerMessage.includes('measles')) {
        return "Measles vaccine is given at 9 months and 15-18 months of age. It's a very important vaccine.";
      } else if (lowerMessage.includes('schedule') || lowerMessage.includes('reminder')) {
        return "I can help you with vaccination schedules and send reminders. Please register your child's details to receive personalized reminders.";
      } else {
        return "I can help you with health information, vaccination schedules, and outbreak alerts. Please ask me anything specific about healthcare.";
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI Health Assistant</h3>
              <p className="text-sm opacity-90">Always here to help</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onSendWhatsApp(messages[messages.length - 1]?.text)}
              className="p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
              title="Send to WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </button>
            <button
              onClick={() => onSendSMS(messages[messages.length - 1]?.text)}
              className="p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
              title="Send SMS"
            >
              <Phone className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'chat-bubble-user'
                    : 'chat-bubble-bot'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="chat-bubble-bot px-4 py-3 rounded-2xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t">
        <div className="flex space-x-3">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={selectedLanguage === 'hi' ? 'अपना संदेश टाइप करें...' : 'Type your message...'}
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
