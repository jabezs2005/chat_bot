import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageCircle, User, Bot, Palette, TrendingUp, DollarSign, Globe, Camera, Heart } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  category?: string;
}

interface AssistanceOption {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentMode, setCurrentMode] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const assistanceOptions: AssistanceOption[] = [
    {
      id: 'product-description',
      title: 'Product Description Generator',
      description: 'Create compelling descriptions for your crafts',
      icon: <Palette className="w-6 h-6" />,
      color: 'bg-orange-500'
    },
    {
      id: 'story-telling',
      title: 'Craft Story Assistant',
      description: 'Share your heritage and craft journey',
      icon: <Heart className="w-6 h-6" />,
      color: 'bg-rose-500'
    },
    {
      id: 'marketing-strategy',
      title: 'Marketing Advisor',
      description: 'Build your digital marketing strategy',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-blue-500'
    },
    {
      id: 'pricing-guidance',
      title: 'Pricing Assistant',
      description: 'Get fair pricing recommendations',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'bg-green-500'
    },
    {
      id: 'digital-presence',
      title: 'Digital Presence Builder',
      description: 'Enhance your online visibility',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-purple-500'
    },
    {
      id: 'trend-analysis',
      title: 'Market Trends',
      description: 'Discover current market opportunities',
      icon: <Camera className="w-6 h-6" />,
      color: 'bg-indigo-500'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Welcome message
    if (messages.length === 0) {
      setTimeout(() => {
        addBotMessage(
          "Namaste! 🙏 I'm your AI Marketplace Assistant, here to help local artisans like you thrive in the digital world. I can help you create compelling product descriptions, share your craft's story, develop marketing strategies, and much more. How can I assist you today?"
        );
      }, 1000);
    }
  }, []);

  const addBotMessage = (content: string, category?: string) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'bot',
      content,
      timestamp: new Date(),
      category
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const simulateTyping = () => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const getAIResponse = async (userMessage: string, mode: string | null): Promise<string> => {
    // Simulate Google Cloud AI response based on the mode and user input
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (mode === 'product-description') {
      return generateProductDescription(userMessage);
    } else if (mode === 'story-telling') {
      return generateStoryResponse(userMessage);
    } else if (mode === 'marketing-strategy') {
      return generateMarketingAdvice(userMessage);
    } else if (mode === 'pricing-guidance') {
      return generatePricingGuidance(userMessage);
    } else if (mode === 'digital-presence') {
      return generateDigitalPresenceAdvice(userMessage);
    } else if (mode === 'trend-analysis') {
      return generateTrendAnalysis(userMessage);
    } else {
      return generateGeneralResponse(userMessage);
    }
  };

  const generateProductDescription = (input: string): string => {
    const responses = [
      `Based on your craft details, here's a compelling product description:

✨ **Handcrafted [Product Name]** ✨
Experience the beauty of traditional Indian craftsmanship with this exquisite piece. Each item is lovingly created using time-honored techniques passed down through generations.

🎨 **Unique Features:**
• Authentic traditional design with modern appeal
• Premium quality materials sourced locally
• Hours of meticulous handwork by skilled artisans
• Perfect for both traditional and contemporary settings

💫 **Your Story Matters:** Every purchase supports local artisans and helps preserve our rich cultural heritage.

Would you like me to customize this further for your specific craft?`,

      `Here's a market-ready description for your beautiful creation:

🌟 **Artisan-Made Excellence** 🌟
Discover the perfect blend of tradition and elegance in this handcrafted masterpiece. Our skilled artisan has poured their heart and expertise into every detail.

✨ **Why Choose This Piece:**
• One-of-a-kind design reflecting authentic craftsmanship
• Sustainable and ethically made
• Rich cultural heritage in every thread/stroke/carve
• Makes a meaningful gift with a story

🎁 **Perfect for collectors, gift-givers, and those who appreciate authentic artistry.**

Let me know if you'd like to adjust the tone or add specific details!`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const generateStoryResponse = (input: string): string => {
    return `Your craft story is powerful! Here's how to share it effectively:

🏺 **Your Heritage Journey**
"My craft is more than art—it's a living tradition. For [X] generations, my family has preserved the ancient techniques of [craft type], each piece carrying the wisdom of our ancestors and the dreams of our future."

📖 **Storytelling Elements to Highlight:**
• **Origin:** Where and how did you learn this craft?
• **Technique:** What makes your method special or unique?
• **Materials:** Do you use traditional, locally-sourced materials?
• **Time:** How long does each piece take to create?
• **Purpose:** What cultural or spiritual significance does your craft hold?

💭 **Personal Touch:**
Share a specific memory or moment that defined your journey as an artisan. People connect with authentic, personal stories.

🌟 **Call to Action:** "When you buy my work, you're not just purchasing art—you're preserving a tradition and supporting a dream."

Would you like help crafting your specific story or developing content for social media?`;
  };

  const generateMarketingAdvice = (input: string): string => {
    return `Here's your personalized digital marketing strategy:

🎯 **Digital Marketing Roadmap for Artisans**

**Phase 1: Foundation (Week 1-2)**
• Create consistent brand story across platforms
• Set up Instagram Business and Facebook Page
• Develop 2-3 key messaging pillars
• Take high-quality photos of your work

**Phase 2: Content Creation (Week 3-4)**
• Share behind-the-scenes process videos
• Post before/after transformation content
• Feature customer testimonials and reviews
• Educational content about your craft

**Phase 3: Community Building (Ongoing)**
• Engage with local community hashtags
• Partner with other local businesses
• Join artisan groups and networks
• Collaborate with lifestyle bloggers

📱 **Platform Strategy:**
• **Instagram:** Visual storytelling, reels, stories
• **Facebook:** Community building, events, longer posts
• **WhatsApp Business:** Direct customer communication
• **Local marketplaces:** Etsy, Amazon Karigar, local platforms

💡 **Pro Tips:**
• Post consistently (3-4 times per week)
• Use relevant hashtags (#IndianCrafts #Handmade #LocalArtisan)
• Show your face—people buy from people they trust
• Share the 'why' behind your craft, not just the 'what'

Need help with any specific platform or strategy?`;
  };

  const generatePricingGuidance = (input: string): string => {
    return `Let's determine fair pricing for your beautiful crafts:

💰 **Pricing Strategy Framework**

**Cost Calculation:**
• Materials cost: ₹____
• Time invested: __ hours × ₹150-300/hour
• Overhead expenses: 15-20% of direct costs
• Skill premium: 25-40% for specialized techniques

**Market Positioning:**
🌟 **Premium Tier:** Unique, complex pieces (₹2,000-15,000+)
🎨 **Mid-Tier:** Quality everyday items (₹500-2,000)
🌱 **Entry-Level:** Simple, accessible pieces (₹200-500)

**Pricing Psychology Tips:**
• Price confidently—underpricing devalues your craft
• Offer different price points to reach various customers
• Bundle items for higher average order value
• Create limited edition pieces at premium prices

**Regional Considerations:**
• Urban markets: 30-50% higher pricing potential
• Tourist areas: Premium pricing for authentic experiences
• Online marketplaces: Competitive but global reach
• Local markets: Community-friendly pricing

📊 **Pricing Confidence:**
Remember: You're not just selling a product, you're offering heritage, skill, and hours of dedicated work. Price accordingly!

Would you like help calculating specific prices for your items?`;
  };

  const generateDigitalPresenceAdvice = (input: string): string => {
    return `Building your digital presence step by step:

🌐 **Digital Presence Checklist**

**Essential Profiles:**
✅ Google My Business (crucial for local discovery)
✅ Instagram Business Account
✅ Facebook Page for your craft business
✅ WhatsApp Business for customer service
✅ Basic website or online portfolio

**Profile Optimization:**
📸 **Professional Photos:**
• Clear, well-lit product images
• Behind-the-scenes crafting photos
• Professional headshot of yourself
• Workshop/studio images

📝 **Compelling Bio:**
"Traditional [Craft] Artisan | [X] Years Experience | [Location] | Preserving Heritage Through Handmade Art | Custom Orders Welcome"

**Content Strategy:**
• 40% Product showcases
• 30% Process/behind-the-scenes
• 20% Educational content about your craft
• 10% Personal story and heritage

**Local SEO Boost:**
• Use location-based keywords
• Join local business directories
• Encourage customer reviews
• Partner with local tourism boards

🚀 **Quick Wins:**
• Update all profiles with consistent branding
• Post regularly (minimum 3x/week)
• Respond promptly to inquiries
• Use relevant local and craft hashtags
• Cross-promote across platforms

Ready to set up any specific platform or need help with content ideas?`;
  };

  const generateTrendAnalysis = (input: string): string => {
    return `Current market trends and opportunities for artisans:

📈 **2024 Market Trends for Indian Crafts**

**Hot Categories:**
🔥 **Sustainable & Eco-friendly crafts** (↑ 45% demand)
🔥 **Home décor with cultural stories** (↑ 38% interest)
🔥 **Personalized/custom pieces** (↑ 52% searches)
🔥 **Wellness & spiritual items** (↑ 29% growth)

**Emerging Opportunities:**
💡 **Corporate Gifts:** Companies seeking authentic, sustainable options
💡 **Wedding Market:** Traditional crafts for modern celebrations
💡 **Digital Art Fusion:** Blending traditional techniques with modern aesthetics
💡 **International Markets:** Growing global interest in Indian crafts

**Consumer Preferences:**
• 73% prefer products with authentic stories
• 68% willing to pay premium for handmade items
• 84% research artisan background before purchase
• 91% share craftsman stories on social media

**Seasonal Insights:**
🎊 **Festival Seasons:** Oct-Dec (300% increase in traditional crafts)
💝 **Wedding Season:** Nov-Mar (High demand for decorative items)
🌸 **Spring Collection:** Mar-May (Home décor and garden accessories)
☀️ **Summer Workshops:** May-Jul (Experience-based offerings)

**Platform Performance:**
• Instagram: Best for discovery (65% of new customers)
• Facebook: Community building (78% customer retention)
• WhatsApp: Sales conversion (89% inquiry-to-sale rate)

Want specific trend analysis for your craft type or region?`;
  };

  const generateGeneralResponse = (input: string): string => {
    const responses = [
      `I understand you'd like assistance with your craft business! Here are some ways I can help:

🎨 **What I can do for you:**
• Generate compelling product descriptions
• Help craft your artisan story
• Develop marketing strategies
• Provide pricing guidance
• Build your digital presence
• Analyze market trends

Which area would you like to explore first? Or feel free to ask me anything specific about growing your craft business!`,

      `Great question! As an AI assistant specialized in helping artisans succeed digitally, I can provide personalized guidance based on your specific craft and goals.

💫 **My capabilities include:**
• Creating market-ready content for your products
• Developing your brand story and messaging
• Suggesting effective marketing strategies
• Analyzing pricing strategies
• Building comprehensive digital presence
• Identifying current market opportunities

What aspect of your craft business would you like to work on today?`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    addUserMessage(userMessage);
    setShowWelcome(false);
    
    simulateTyping();
    
    try {
      const response = await getAIResponse(userMessage, currentMode);
      setIsTyping(false);
      addBotMessage(response);
    } catch (error) {
      setIsTyping(false);
      addBotMessage("I apologize, but I'm having trouble processing your request right now. Please try again in a moment.");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleModeSelection = (optionId: string, title: string) => {
    setCurrentMode(optionId);
    setShowWelcome(false);
    addUserMessage(`I'd like help with: ${title}`);
    
    setTimeout(() => {
      let modeResponse = '';
      switch (optionId) {
        case 'product-description':
          modeResponse = "Perfect! I'll help you create compelling product descriptions. Please tell me about your craft - what do you make, what materials do you use, and what makes your work special?";
          break;
        case 'story-telling':
          modeResponse = "Wonderful! Sharing your story is so important. Tell me about your craft journey - how did you learn this art, what's your family's connection to it, and what drives your passion?";
          break;
        case 'marketing-strategy':
          modeResponse = "Excellent choice! I'll help you build a strong marketing strategy. Tell me about your current situation - what do you make, who are your ideal customers, and what platforms are you currently using (if any)?";
          break;
        case 'pricing-guidance':
          modeResponse = "Great! Pricing your work fairly is crucial. Can you tell me about a specific item you'd like to price? Include details about materials, time taken, complexity, and your skill level.";
          break;
        case 'digital-presence':
          modeResponse = "Perfect timing! Building your digital presence will open many opportunities. Tell me about your current online presence (if any) and what type of craft you specialize in.";
          break;
        case 'trend-analysis':
          modeResponse = "Smart thinking! Understanding trends helps you stay competitive. What type of craft do you practice, and are you interested in local, national, or international market trends?";
          break;
      }
      addBotMessage(modeResponse);
    }, 500);
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentMode(null);
    setShowWelcome(true);
    setTimeout(() => {
      addBotMessage(
        "Welcome back! How can I assist you with your craft business today? 🎨"
      );
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-orange-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-2 rounded-full">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Artisan AI Assistant</h1>
                <p className="text-sm text-gray-600">Empowering Local Crafts for the Digital World</p>
              </div>
            </div>
            <button
              onClick={resetChat}
              className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
            >
              New Chat
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white rounded-xl shadow-lg border border-orange-100 overflow-hidden">
          {/* Welcome Screen */}
          {showWelcome && messages.length <= 1 && (
            <div className="p-6 border-b border-orange-100 bg-gradient-to-r from-orange-50 to-rose-50">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  How can I help you today?
                </h2>
                <p className="text-gray-600">
                  Choose an area where you'd like personalized assistance
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assistanceOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleModeSelection(option.id, option.title)}
                    className="p-4 border border-orange-200 rounded-lg hover:border-orange-300 hover:shadow-md transition-all duration-200 text-left group bg-white"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`${option.color} p-2 rounded-lg text-white group-hover:scale-110 transition-transform duration-200`}>
                        {option.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                          {option.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {option.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-3xl ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 ${message.type === 'user' ? 'ml-3' : 'mr-3'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'user' 
                        ? 'bg-orange-500 text-white' 
                        : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    }`}>
                      {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                    <p className="text-xs mt-1 opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex max-w-3xl">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-orange-100 bg-gradient-to-r from-orange-50 to-rose-50">
            {currentMode && (
              <div className="mb-3 px-3 py-2 bg-white rounded-lg border border-orange-200">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-600">
                    Current mode: <span className="font-medium text-orange-600">
                      {assistanceOptions.find(opt => opt.id === currentMode)?.title}
                    </span>
                  </span>
                  <button
                    onClick={() => setCurrentMode(null)}
                    className="text-xs text-gray-400 hover:text-gray-600 ml-auto"
                  >
                    Change mode
                  </button>
                </div>
              </div>
            )}
            
            <div className="flex space-x-3">
              <div className="flex-1">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about growing your craft business..."
                  className="w-full p-3 border border-orange-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent"
                  rows={1}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="bg-gradient-to-r from-orange-500 to-rose-500 text-white p-3 rounded-lg hover:from-orange-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-xs text-gray-500 mt-2 text-center">
              Powered by Google Cloud AI • Supporting Indian Artisans Worldwide
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;