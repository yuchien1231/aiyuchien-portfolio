import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Command } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, ChatSender } from '../types';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      text: "I am Yuchien Chou's Digital Twin. I can discuss availability, rates, or the philosophy behind the work. What is your inquiry?",
      sender: ChatSender.AI,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: ChatSender.USER,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.sender === ChatSender.USER ? 'user' as const : 'model' as const,
      parts: [{ text: m.text }]
    }));

    try {
      const responseText = await sendMessageToGemini(userMsg.text, history);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: ChatSender.AI,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[320px] md:w-[380px] bg-[#050505] border border-white/20 shadow-2xl flex flex-col h-[450px] animate-[fadeInUp_0.3s_ease-out]">
          {/* Header */}
          <div className="bg-[#0a0a0a] p-4 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white font-bold">Yuchien Chou AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-black">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === ChatSender.USER ? 'items-end' : 'items-start'}`}
              >
                <span className="text-[9px] uppercase tracking-wider text-zinc-600 mb-1">{msg.sender === ChatSender.USER ? 'You' : 'Yuchien AI'}</span>
                <div 
                  className={`max-w-[85%] text-sm leading-relaxed font-light ${
                    msg.sender === ChatSender.USER 
                      ? 'text-white text-right' 
                      : 'text-zinc-300'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                 <span className="text-xs text-zinc-600 animate-pulse">Computing response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-black border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 bg-transparent border-none outline-none text-white text-sm px-2 font-light placeholder-zinc-700"
            />
            <button 
              onClick={handleSend}
              className="text-white hover:text-zinc-400 transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 bg-white text-black px-5 py-3 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-zinc-200 transition-all duration-500 rounded-none"
      >
        <span className="hidden md:block text-[10px] uppercase tracking-[0.25em] font-bold">Ask AI Agent</span>
        {isOpen ? <X size={16} /> : <Command size={16} />}
      </button>
    </div>
  );
};