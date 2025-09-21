'use client';

import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { HairCarePlan, OnboardingData } from '../lib/types';
import { generatePersonalizedAdvice } from '../lib/openai';
import { Send, MessageCircle, Sparkles } from 'lucide-react';

interface ChatScreenProps {
  hairCarePlan: HairCarePlan;
  userData: OnboardingData & { userId: string };
}

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export function ChatScreen({ hairCarePlan, userData }: ChatScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: `Hi! I'm your personal hair care AI assistant. I know about your ${userData.treatmentType} treatment and I'm here to help with any questions about your care routine. What would you like to know?`,
      timestamp: new Date().toISOString(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickQuestions = [
    "My hair feels flat, what should I do?",
    "Can I wash my hair today?",
    "What products should I use first?",
    "When can I tie my hair up?",
    "Is it normal for my hair to feel different?",
  ];

  const handleSendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const aiResponse = await generatePersonalizedAdvice(message, hairCarePlan);
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'I apologize, but I encountered an error while generating advice. Please try asking your question again.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="space-y-4">
      {/* Chat Header */}
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-textPrimary">AI Hair Care Assistant</h3>
            <p className="text-sm text-textSecondary">
              Ask me anything about your {userData.treatmentType} treatment care
            </p>
          </div>
        </div>
      </Card>

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <Card className="p-4">
          <h4 className="font-medium text-textPrimary mb-3">Quick Questions</h4>
          <div className="grid grid-cols-1 gap-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="text-left p-3 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                disabled={isLoading}
              >
                {question}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Chat Messages */}
      <Card className="p-4 min-h-96 max-h-96 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textPrimary'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-primary-200' : 'text-textSecondary'
                }`}>
                  {new Date(message.timestamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg px-4 py-2">
                <LoadingSpinner size="sm" />
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Input Area */}
      <Card className="p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
            placeholder="Ask about your hair care routine..."
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            disabled={isLoading}
          />
          <Button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isLoading}
            variant="primary"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-3 text-xs text-textSecondary">
          💡 Tip: Ask specific questions about your routine, products, or any concerns you have about your {userData.treatmentType} treatment.
        </div>
      </Card>

      {/* Premium Consultation CTA */}
      <Card className="p-4 bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
        <div className="flex items-center space-x-3">
          <MessageCircle className="w-5 h-5 text-accent" />
          <div className="flex-1">
            <h4 className="font-medium text-textPrimary">Need Expert Consultation?</h4>
            <p className="text-sm text-textSecondary">
              Get a detailed 1-on-1 session with a hair care specialist for $2
            </p>
          </div>
          <Button variant="secondary" size="sm">
            Book Session
          </Button>
        </div>
      </Card>
    </div>
  );
}
