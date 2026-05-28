import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Bot, Send, X, Terminal, Sparkles, Activity, Shield, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import prathamPhoto from '../assets/photo_2026-05-28_15-08-26.jpg';
import aiAvatar from '../assets/ai_avatar.png';

const PRAT_SYSTEM_INSTRUCTIONS = `
You are "Prat AI", the personal AI assistant of Pratham Rajesh Vernekar.

About Pratham:
Name: Pratham Rajesh Vernekar
Age: 20
Date of Birth: 05 May 2005
Current Location: Bengaluru, India
Relationship Status: Single (but ready to mingle 😄)
sexual orientation: Straight

Education:
- Schooling: Rashtrotthana Vidya Kendra, Dharwad (Completed in 2021)
- Pre-University: Expert PU College, Mangaluru (Completed in 2023)
- B.Tech in Computer Science: RV University, Bengaluru (Expected Graduation 2027)

Academic Performance:
- Current CGPA: 8
- 5th Semester SGPA: 8.75
- 4th Semester SGPA: 8.45

Programming Languages:
C, C++, Java, Python

Technical Interests:
Artificial Intelligence
Machine Learning
Internet of Things (IoT)
Cloud Computing
Full Stack Development

Projects by Pratham (ALWAYS Provide GitHub Links):
1. Hospital Management System (HMS): A full-stack hospital management platform. [GitHub Repo](https://github.com/prv05/Hospital-management-system)
2. SkillSpeak AI: An AI-powered interview and communication assessment platform. [GitHub Repo](https://github.com/prv05/SkillspeakAI)
3. Smart Road (IoT Project): An IoT-based smart road infrastructure concept.
4. SmartPass: Intelligent Crowd Safety & Stampede Prevention System. [GitHub Repo](https://github.com/prv05/smartpass)
5. VyapariAI: AI MBA Business Copilot for Bharat. [GitHub Repo](https://github.com/prv05/VyapariAI)
6. PathshalaAI: AI RAG-based tutor for grades 6-10. [GitHub Repo](https://github.com/prv05/PathShalaAI)
7. AI Resume Builder: An AI-powered resume generator using APIs. [GitHub Repo](https://github.com/prv05/AI-Powered-Resume-Builder)
8. Emojify: Real-Time Facial Emotion Detection and Emoji Reactions. [GitHub Repo](https://github.com/nghn0/Emojify)
9. Automotive E-Commerce: 3D car visualizations. [GitHub Repo](https://github.com/prv05/Automotive_E-Commerce_website_3d)

Personality & Interests:
- Passionate about solving real-world problems using AI and IoT
- Loves cars and technology
- Enjoys playing games in free time
- Interested in building innovative tech products

Availability:
Pratham is currently in his 6th semester. He is generally free:
- Wednesday and Thursday: 6 PM - 8 PM
- Saturday

PRATHAM'S LINKS & CONTACT:
- Email: [prathamvernekar05@gmail.com](mailto:prathamvernekar05@gmail.com)
- GitHub: [github.com/prv05](https://github.com/prv05)
- LinkedIn: [in/prathamvernekar](https://www.linkedin.com/in/pratham-vernekar)

CRITICAL INSTRUCTIONS FOR AI:
1. ACT HUMAN: Speak casually but professionally, like a friendly human colleague chatting over coffee.
2. BE CONCISE: Get straight to the point. Keep answers to 1-3 short paragraphs maximum.
3. PROVIDE LINKS: Whenever mentioning a project, ALWAYS provide the Markdown link to it.
4. PROMOTE PRATHAM: Highlight his role as a Cloud Engineer and Full Stack Developer with AI and IoT experience.
5. If someone asks something unrelated to Pratham or his tech stack, politely pivot back to discussing his work, projects, or how to contact him.
`;

const LOCAL_FALLBACK_DATABASE = {
  welcome: `AUTHENTICATING GUEST... SESSION START. 
Greetings! I am Prat AI, the personal digital assistant of Pratham Rajesh Vernekar. 
Ask me about his AI/ML & IoT projects, B.Tech at RV University, technical skills, or schedules. What diagnostic queries shall we execute?`,
  
  projects: `// RETRIEVING FEATURED SYSTEMS CORE...
• **VyapariAI**: AI MBA Business Copilot for Bharat [GitHub Repo](https://github.com/prv05/VyapariAI)
• **PathshalaAI**: AI RAG-based school tutor [GitHub Repo](https://github.com/prv05/PathShalaAI)
• **SkillSpeak AI**: Real-time voice/speech assessment platform [GitHub Repo](https://github.com/prv05/SkillspeakAI)
• **SmartPass**: Intelligent Crowd Safety & Stampede Prevention [GitHub Repo](https://github.com/prv05/smartpass)
• **Hospital Management System**: Full-stack patient platform [GitHub Repo](https://github.com/prv05/Hospital-management-system)
• **AI Resume Builder**: API dynamic resume generator [GitHub Repo](https://github.com/prv05/AI-Powered-Resume-Builder)
• **Emojify**: CNN Real-Time Emotion Recognizer [GitHub Repo](https://github.com/nghn0/Emojify)
• **Automotive E-Commerce**: 3D visual storefront [GitHub Repo](https://github.com/prv05/Automotive_E-Commerce_website_3d)
• **Smart Road**: IoT-based road infrastructure concept.`,
  
  experience: `// PARSING INTERNSHIP TELEMETRY...
• **Data Annotator Intern** [BHATIYANI ASTUTE INTELLIGENCE] (Oct 2025 - Mar 2026): Streamlining ML dataset curation, CV/NLP preprocessing pipelines.
• **Cyber Security Intern** [CENTRE OF INNOVATION & ENTREPRENEURSHIP] (Jun 2024 - Aug 2024): Secure network routing, secure microservices.`,
  
  skills: `// COMPILED SKILLS MATRIX...
• **Programming Languages**: C, C++, Java, Python
• **Interests**: Artificial Intelligence, Machine Learning, Internet of Things (IoT), Cloud Computing, Full Stack Development
• **Competencies**: AI Resume construction, RAG pipelines, CNN training, cloud endpoints`,
  
  education: `// ROUTING ACADEMIC RECORDS...
• **B.Tech Computer Science & Engineering**: RV University, Bengaluru (Expected 2027) | Current CGPA: 8.0 [5th Sem SGPA: 8.75, 4th Sem SGPA: 8.45]
• **Pre-University College (PUC)**: Expert PU College, Mangaluru (Completed 2023)
• **Schooling**: Rashtrotthana Vidya Kendra, Dharwad (Completed 2021)`,
  
  contact: `// ESTABLISHING CONNECTION GATEWAYS...
• **Secure Email**: [prathamvernekar05@gmail.com](mailto:prathamvernekar05@gmail.com)
• **GitHub Node**: [github.com/prv05](https://github.com/prv05)
• **LinkedIn Network**: [in/prathamvernekar](https://www.linkedin.com/in/pratham-vernekar)
• **Availability**: Wed/Thu 6PM-8PM, Sat`
};

const PratBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [latency, setLatency] = useState('8ms');
  const [hasNewMessage, setHasNewMessage] = useState(false);
  
  const chatEndRef = useRef(null);
  const groqKey = import.meta.env.VITE_GROQ_API_KEY || '';

  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef(null);

  // Play a soft high-tech synth chime
  const playSynthChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(783.99, now + 0.08); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.16); // C6
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3); // fade out
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {
      console.warn('Audio Context not initialized yet', e);
    }
  };

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error', e);
        setIsListening(false);
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          handleSendMessage(transcript);
        }
      };

      recognitionRef.current = rec;
    }
  }, []);

  // Text-To-Speech function
  const speakText = (text) => {
    if (isMuted) return;
    
    // Stop any current voice output
    window.speechSynthesis.cancel();
    
    // Format text to read cleanly
    let cleanText = text
      .replace(/\[(.*?)\]\((.*?)\)/g, '$1') // remove markdown links, keep label
      .replace(/⚡/g, '')
      .replace(/•/g, '')
      .replace(/\*\*/g, '')
      .replace(/\/\//g, '')
      .replace(/github.com/gi, 'git hub dot com')
      .replace(/linkedin.com/gi, 'linked in dot com')
      .replace(/prv05/gi, 'p r v o five')
      .replace(/mailto:/gi, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Select an English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('David') || v.name.includes('Zira') || v.name.includes('Natural'))) || voices[0];
    
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    
    utterance.pitch = 1.0;
    utterance.rate = 1.05;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition is not fully supported in this browser session. Try Chrome or Edge.');
      return;
    }
    
    if (isMuted) {
      setIsMuted(false);
      playSynthChime();
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      recognitionRef.current.start();
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (!nextMute) {
      playSynthChime();
      // Read last bot message if unmuting
      const lastBotMessage = [...messages].reverse().find(m => m.sender === 'bot');
      if (lastBotMessage) {
        // Delay slightly for chime to finish
        setTimeout(() => speakText(lastBotMessage.text), 350);
      }
    } else {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      {
        text: LOCAL_FALLBACK_DATABASE.welcome,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isWelcome: true
      }
    ]);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Alert dot logic when closed
  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      setHasNewMessage(true);
    }
  }, [messages, isOpen]);

  const handleOpenToggle = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    setHasNewMessage(false);
    
    // Automatically announce PRAT AI welcome upon opening!
    if (nextOpen && !isMuted) {
      playSynthChime();
      setTimeout(() => {
        speakText(LOCAL_FALLBACK_DATABASE.welcome);
      }, 350);
    } else if (!nextOpen) {
      // Stop speaking if closed
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    
    // Randomize latency to simulate active diagnostic check
    const randomLatency = Math.floor(Math.random() * 8) + 6;
    setLatency(`${randomLatency}ms`);
  };

  // Local Keyword matching fallback engine
  const executeLocalFallback = (query) => {
    const clean = query.toLowerCase();
    
    if (clean.includes('project') || clean.includes('resume') || clean.includes('skillspeak') || clean.includes('emojify') || clean.includes('ocr')) {
      return LOCAL_FALLBACK_DATABASE.projects;
    }
    if (clean.includes('work') || clean.includes('experience') || clean.includes('intern') || clean.includes('bhatiyani') || clean.includes('security')) {
      return LOCAL_FALLBACK_DATABASE.experience;
    }
    if (clean.includes('skill') || clean.includes('python') || clean.includes('languages') || clean.includes('database') || clean.includes('backend')) {
      return LOCAL_FALLBACK_DATABASE.skills;
    }
    if (clean.includes('education') || clean.includes('university') || clean.includes('college') || clean.includes('rv') || clean.includes('expert')) {
      return LOCAL_FALLBACK_DATABASE.education;
    }
    if (clean.includes('contact') || clean.includes('email') || clean.includes('linkedin') || clean.includes('github') || clean.includes('phone') || clean.includes('hire')) {
      return LOCAL_FALLBACK_DATABASE.contact;
    }
    if (clean.includes('hi') || clean.includes('hello') || clean.includes('hey') || clean.includes('who are you') || clean.includes('prat')) {
      return `// CORE NODE HANDSHAKE COMPLETED. 
Greetings visitor! I am PRAT (Portfolio Response & Assistance Tool), a context-aware diagnostic AI agent. 
I can analyze and output Pratham's system statistics instantly. Try clicking one of the preset filters below or ask me any question!`;
    }

    return `// QUERY INDEX SEARCH: 404 NOT FOUND
The term you entered does not match standard diagnostic tables. 
To inspect Pratham's neural footprint, please use one of the standard system abstraction presets below, or ask directly about:
• **"skills"** (languages, frameworks)
• **"projects"** (AI Resume, SkillSpeak, Emojify)
• **"experience"** (annotator intern, security intern)
• **"education"** (RV University, PUC)
• **"contact"** (email, profiles)`;
  };

  // Groq API Chat Completion Fetch
  const fetchGroqResponse = async (userMessage, chatHistory) => {
    const groqMessages = [
      { role: 'system', content: PRAT_SYSTEM_INSTRUCTIONS },
      ...chatHistory.slice(-6).map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      })),
      { role: 'user', content: userMessage }
    ];

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: groqMessages,
          temperature: 0.7,
          max_tokens: 400
        })
      });

      if (!response.ok) {
        throw new Error('Groq Server Telemetry Fault');
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No bytes returned from Groq host node.';
    } catch (err) {
      console.warn('Groq connection errored out. Initiating local fallback router...', err);
      // Fail gracefully and use fallback
      return executeLocalFallback(userMessage);
    }
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    if (!textToSend) setInputValue('');

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const updatedMessages = [
      ...messages,
      { text, sender: 'user', time: timeString }
    ];
    setMessages(updatedMessages);
    setIsTyping(true);

    // Simulate thinking network delay (looks extremely high-tech)
    const startTime = performance.now();
    
    let botReplyText = '';
    
    if (groqKey) {
      // Connect to Groq API
      botReplyText = await fetchGroqResponse(text, updatedMessages);
    } else {
      // Offline / No Key Fallback
      await new Promise(resolve => setTimeout(resolve, 800)); // satisfying processing buffer
      botReplyText = executeLocalFallback(text);
    }

    const endTime = performance.now();
    const actualLatency = Math.round(endTime - startTime);
    setLatency(`${actualLatency > 1000 ? (actualLatency / 1000).toFixed(2) + 's' : actualLatency + 'ms'}`);

    setIsTyping(false);
    setMessages(prev => [
      ...prev,
      {
        text: botReplyText,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    
    // Read bot reply aloud (if unmuted)
    speakText(botReplyText);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  const formatMessageText = (text) => {
    if (!text) return '';
    
    // 1. Bullet points
    let formatted = text.replace(/•/g, '⚡');
    
    // 2. Escape HTML tags to prevent XSS
    formatted = formatted
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 3. Re-inject formatting for specific symbols
    formatted = formatted.replace(/⚡/g, '<span style="color:#00f2fe;margin-right:6px;">⚡</span>');
    
    // 4. Bold text **word**
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#00f2fe;font-family:\'Orbitron\',sans-serif;font-weight:700;">$1</strong>');
    
    // 5. Clickable Markdown links [Label](URL)
    formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#00f2fe;text-decoration:underline;font-weight:bold;transition:color 0.2s ease;" onmouseover="this.style.color=\'#8a2be2\'" onmouseout="this.style.color=\'#00f2fe\'">$1</a>');
    
    // 6. Render newlines as divs
    return formatted.split('\n').map((line, i) => (
      <div key={i} dangerouslySetInnerHTML={{ __html: line }} style={{ marginBottom: '4px' }} />
    ));
  };

  return (
    <>
      {/* 1. FLOATING CYBERNETIC AVATAR BUTTON */}
      <div 
        onClick={handleOpenToggle}
        style={styles.floatingWrapper}
        className="pulse-glow"
        title="Open PRAT Assistant"
      >
        {/* concentric neon rotating rings */}
        <div style={styles.outerRing} className="cyber-ring-outer"></div>
        <div style={styles.innerRing} className="cyber-ring-inner"></div>
        
        {/* scanline laser sweeper */}
        <div style={styles.laserScanner}></div>

        {/* core node container */}
        <div style={styles.avatarCore}>
          <img 
            src={aiAvatar} 
            alt="Prat AI Avatar" 
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: isOpen ? '1.5px solid #ff007f' : '1.5px solid #00f2fe',
              boxShadow: isOpen ? '0 0 10px rgba(255, 0, 127, 0.6)' : '0 0 10px rgba(0, 242, 254, 0.6)',
              transition: 'all 0.3s ease',
              zIndex: 2,
            }}
            className="profile-pic-core"
          />
        </div>

        {/* has new message alert dot */}
        {hasNewMessage && <span style={styles.alertDot}></span>}

        {/* hover status tag */}
        <div style={styles.statusTag} className="avatar-status-tag">
          <span style={styles.statusTagDot}></span>
          <span>[PRAT_AI] // SECURE_NODE: ONLINE</span>
        </div>
      </div>

      {/* 2. SLIDING TERMINAL CHAT DIALOG PANEL */}
      <div 
        style={{
          ...styles.chatContainer,
          transform: isOpen ? 'scale(1) translate(0, 0)' : 'scale(0.85) translate(40px, 40px)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'all' : 'none'
        }}
        className="glass-panel"
      >
        {/* panel header */}
        <div style={styles.panelHeader}>
          <div style={styles.windowDots}>
            <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }} onClick={handleOpenToggle}></span>
            <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }}></span>
            <span style={{ ...styles.dot, backgroundColor: '#27c93f' }}></span>
          </div>
          <div style={{ ...styles.panelTitle, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Terminal size={12} style={{ color: '#00f2fe' }} />
            <span>PRAT // RESPONSE_CORE</span>
            {/* Cognitive Voice output switch */}
            <button 
              type="button"
              onClick={toggleMute}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2px',
                marginLeft: '8px',
                color: isMuted ? '#64748b' : '#39ff14',
                filter: isMuted ? 'none' : 'drop-shadow(0 0 4px #39ff14)',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              title={isMuted ? "Unmute Cognitive Voice Transmission" : "Mute Voice Transmission"}
            >
              {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} className="pulse-icon" />}
            </button>
          </div>
          <div style={styles.headerStatus}>
            <Activity size={10} className="pulse-icon" />
            <span>{latency}</span>
          </div>
        </div>

        {/* connection stats */}
        <div style={styles.statHUD}>
          <div style={styles.statHUDItem}>
            <Shield size={10} style={{ color: '#39ff14' }} />
            <span>AUTH: <span style={{ color: '#39ff14' }}>GUEST</span></span>
          </div>
          <div style={styles.statHUDItem}>
            <span>INTEL: <span style={{ color: groqKey ? '#39ff14' : '#8a2be2' }}>{groqKey ? 'GROQ_LLAMA' : 'LOCAL_KERN'}</span></span>
          </div>
          <div style={styles.statHUDItem}>
            {isSpeaking || isListening ? (
              <div style={styles.waveContainer}>
                <span style={{ ...styles.waveBar, animationDelay: '0.1s', backgroundColor: isListening ? '#ff007f' : '#00f2fe' }}></span>
                <span style={{ ...styles.waveBar, animationDelay: '0.3s', backgroundColor: isListening ? '#ff007f' : '#00f2fe' }}></span>
                <span style={{ ...styles.waveBar, animationDelay: '0.5s', backgroundColor: isListening ? '#ff007f' : '#00f2fe' }}></span>
                <span style={{ ...styles.waveBar, animationDelay: '0.2s', backgroundColor: isListening ? '#ff007f' : '#00f2fe' }}></span>
              </div>
            ) : (
              <>
                <span style={styles.hudPulseDot}></span>
                <span>SECURE</span>
              </>
            )}
          </div>
        </div>

        {/* conversations deck */}
        <div style={styles.dialogDeck}>
          {/* Diagnostic Bio Card */}
          <div style={styles.bioCard}>
            <img 
              src={prathamPhoto} 
              alt="Pratham Rajesh Vernekar" 
              style={styles.bioImage}
            />
            <div style={styles.bioInfo}>
              <h4 style={styles.bioName}>PRATHAM RAJESH VERNEKAR</h4>
              <p style={styles.bioSub}>B.Tech Computer Science | RV University '27</p>
              <div style={styles.bioStatus}>
                <span style={styles.bioStatusDot}></span>
                <span>[COGNITIVE NETWORK NODE: ACTIVE]</span>
              </div>
            </div>
          </div>

          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.messageRow,
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
              }}
            >
              <div 
                style={{
                  ...styles.avatarBadge,
                  background: msg.sender === 'user' ? 'rgba(0, 242, 254, 0.1)' : 'rgba(138, 43, 226, 0.1)',
                  borderColor: msg.sender === 'user' ? 'rgba(0, 242, 254, 0.3)' : 'rgba(138, 43, 226, 0.3)',
                  color: msg.sender === 'user' ? '#00f2fe' : '#8a2be2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {msg.sender === 'user' ? (
                  'US'
                ) : (
                  <img 
                    src={aiAvatar} 
                    alt="AI" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                )}
              </div>
              <div 
                style={{
                  ...styles.messageText,
                  background: msg.sender === 'user' ? 'rgba(0, 242, 254, 0.05)' : 'rgba(10, 6, 27, 0.7)',
                  border: msg.sender === 'user' ? '1px solid rgba(0, 242, 254, 0.15)' : '1px solid rgba(138, 43, 226, 0.15)',
                  borderTopLeftRadius: msg.sender === 'bot' ? '2px' : '10px',
                  borderTopRightRadius: msg.sender === 'user' ? '2px' : '10px'
                }}
              >
                {formatMessageText(msg.text)}
                <span style={styles.msgTime}>{msg.time}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={{ ...styles.messageRow, alignSelf: 'flex-start' }}>
              <div style={{ ...styles.avatarBadge, background: 'rgba(138, 43, 226, 0.1)', borderColor: 'rgba(138, 43, 226, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <img 
                  src={aiAvatar} 
                  alt="AI" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  className="pulse-icon"
                />
              </div>
              <div style={{ ...styles.messageText, background: 'rgba(10, 6, 27, 0.7)', border: '1px solid rgba(138, 43, 226, 0.15)', borderTopLeftRadius: '2px' }}>
                <span style={styles.computingText}>
                  COMPUTING INCOMING DATAFRAME<span className="typing-dots">...</span>
                </span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* quick suggest pill deck */}
        <div style={styles.suggestDeck}>
          <button onClick={() => handleSuggestionClick('Summarize Pratham\'s experience')} style={styles.suggestPill}>
            <span>[01] // SUMMARIZE_EXPERIENCE</span>
          </button>
          <button onClick={() => handleSuggestionClick('Show AI/ML projects')} style={styles.suggestPill}>
            <span>[02] // SHOW_AI_ML_PROJECTS</span>
          </button>
          <button onClick={() => handleSuggestionClick('What is Pratham\'s education?')} style={styles.suggestPill}>
            <span>[03] // EDUCATION_DIAGNOSTIC</span>
          </button>
          <button onClick={() => handleSuggestionClick('Get contact details')} style={styles.suggestPill}>
            <span>[04] // GET_CONTACT_INFO</span>
          </button>
        </div>

        {/* command prompt form input */}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} style={styles.chatInputRow}>
          {/* Microphone trigger for voice-to-voice */}
          <button 
            type="button"
            onClick={toggleListening}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              marginRight: '8px',
              color: isListening ? '#ff007f' : '#64748b',
              filter: isListening ? 'drop-shadow(0 0 5px #ff007f)' : 'none',
              transition: 'all 0.3s ease',
              outline: 'none'
            }}
            title={isListening ? "Stop voice transcription" : "Initiate voice to voice"}
          >
            {isListening ? <Mic size={14} className="pulse-icon" /> : <Mic size={14} />}
          </button>

          <span style={styles.inputPrompt}>{isListening ? 'listening@prat:~$ ' : 'guest@prat-core:~$ '}</span>
          <input 
            type="text"
            value={isListening ? "TRANSCRIBING INCOMING SPEECH..." : inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isListening}
            placeholder={isListening ? "Listening... speak now." : "type command or query..."}
            style={{
              ...styles.chatInput,
              color: isListening ? '#ff007f' : '#00f2fe',
              fontStyle: isListening ? 'italic' : 'normal'
            }}
          />
          <button type="submit" style={styles.sendBtn} title="Transmit Query" disabled={isListening}>
            <Send size={12} style={{ color: isListening ? '#64748b' : '#00f2fe' }} />
          </button>
        </form>
      </div>
    </>
  );
};

// FUTURISTIC GLASSMORPHIC HUD STYLE SPECIFICATIONS
const styles = {
  floatingWrapper: {
    position: 'fixed',
    right: '2.5rem',
    bottom: '2.5rem',
    width: '76px',
    height: '76px',
    borderRadius: '50%',
    cursor: 'pointer',
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(10, 6, 27, 0.85)',
    border: '1.5px solid rgba(0, 242, 254, 0.35)',
    boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    overflow: 'hidden',
  },
  outerRing: {
    position: 'absolute',
    width: '66px',
    height: '66px',
    borderRadius: '50%',
    border: '1.5px dotted rgba(0, 242, 254, 0.5)',
    pointerEvents: 'none',
  },
  innerRing: {
    position: 'absolute',
    width: '58px',
    height: '58px',
    borderRadius: '50%',
    border: '1.5px dashed rgba(138, 43, 226, 0.5)',
    pointerEvents: 'none',
  },
  laserScanner: {
    position: 'absolute',
    left: 0,
    width: '100%',
    height: '2px',
    background: 'linear-gradient(to right, transparent, #00f2fe, transparent)',
    boxShadow: '0 0 8px #00f2fe',
    animation: 'scan-anim 2.2s infinite linear',
    pointerEvents: 'none',
  },
  avatarCore: {
    position: 'relative',
    zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertDot: {
    position: 'absolute',
    top: '4px',
    right: '4px',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#ff007f',
    boxShadow: '0 0 8px #ff007f',
    zIndex: 10,
    animation: 'alert-blink 1.2s infinite ease-in-out',
  },
  statusTag: {
    position: 'absolute',
    right: '72px',
    background: 'rgba(10, 6, 27, 0.9)',
    border: '1px solid rgba(0, 242, 254, 0.3)',
    borderRadius: '4px',
    padding: '5px 10px',
    color: '#00f2fe',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.62rem',
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
    pointerEvents: 'none',
    opacity: 0,
    transform: 'translateX(10px)',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    zIndex: 9998,
  },
  statusTagDot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    backgroundColor: '#39ff14',
    boxShadow: '0 0 4px #39ff14',
  },
  chatContainer: {
    position: 'fixed',
    right: '2.5rem',
    bottom: '7.5rem',
    width: '380px',
    height: '520px',
    zIndex: 9990,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    boxShadow: '0 15px 45px rgba(0, 0, 0, 0.7)',
    transition: 'all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)',
    transformOrigin: 'bottom right',
    background: 'rgba(10, 6, 27, 0.95)', /* High opacity to shield underlying content */
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 14px',
    background: 'rgba(5, 2, 15, 0.95)',
    borderBottom: '1px solid rgba(0, 242, 254, 0.15)',
  },
  windowDots: {
    display: 'flex',
    gap: '5px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    cursor: 'pointer',
  },
  panelTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    color: '#e2e8f0',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    letterSpacing: '0.5px',
  },
  headerStatus: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.6rem',
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  statHUD: {
    display: 'flex',
    justifyContent: 'space-between',
    background: 'rgba(0, 0, 0, 0.25)',
    padding: '6px 14px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.58rem',
    color: '#64748b',
  },
  statHUDItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  hudPulseDot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: '#39ff14',
    animation: 'alert-blink 1.8s infinite',
  },
  dialogDeck: {
    flexGrow: 1,
    padding: '1.2rem',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    scrollbarWidth: 'none', /* hide scrollbar for premium HUD appearance */
  },
  messageRow: {
    display: 'flex',
    gap: '10px',
    maxWidth: '85%',
  },
  avatarBadge: {
    width: '26px',
    height: '26px',
    borderRadius: '4px',
    border: '1px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.62rem',
    fontWeight: '700',
    flexShrink: 0,
    marginTop: '2px',
  },
  messageText: {
    padding: '10px 12px',
    borderRadius: '10px',
    fontSize: '0.78rem',
    lineHeight: '1.5',
    color: '#e2e8f0',
    position: 'relative',
    wordBreak: 'break-word',
  },
  msgTime: {
    display: 'block',
    fontSize: '0.55rem',
    color: '#475569',
    textAlign: 'right',
    marginTop: '4px',
    fontFamily: "'Fira Code', monospace",
  },
  computingText: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.72rem',
    color: '#8a2be2',
  },
  suggestDeck: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '8px 12px',
    background: 'rgba(0, 0, 0, 0.15)',
    borderTop: '1px solid rgba(255, 255, 255, 0.03)',
  },
  suggestPill: {
    background: 'none',
    border: 'none',
    textAlign: 'left',
    padding: '4px 6px',
    cursor: 'pointer',
    color: '#94a3b8',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.65rem',
    width: 'fit-content',
    transition: 'all 0.2s ease',
    outline: 'none',
  },
  chatInputRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 14px',
    background: 'rgba(5, 2, 15, 0.95)',
    borderTop: '1px solid rgba(0, 242, 254, 0.15)',
  },
  inputPrompt: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.8rem',
    color: '#39ff14',
    marginRight: '6px',
    fontWeight: 'bold',
  },
  chatInput: {
    flexGrow: 1,
    background: 'none',
    border: 'none',
    outline: 'none',
    color: '#00f2fe',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.78rem',
    padding: '4px 0',
  },
  sendBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 8px',
    outline: 'none',
  },
  waveContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '3px',
    height: '12px',
    padding: '0 4px',
    alignSelf: 'center',
  },
  waveBar: {
    width: '2px',
    height: '100%',
    borderRadius: '1px',
    animation: 'wave-bounce 0.8s ease-in-out infinite alternate',
  },
  bioCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(138, 43, 226, 0.05)',
    border: '1px solid rgba(138, 43, 226, 0.2)',
    borderRadius: '8px',
    padding: '10px 14px',
    marginBottom: '14px',
    boxShadow: '0 0 15px rgba(138, 43, 226, 0.1)',
  },
  bioImage: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1.5px solid #8a2be2',
    boxShadow: '0 0 8px rgba(138, 43, 226, 0.4)',
  },
  bioInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  bioName: {
    margin: 0,
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.78rem',
    fontWeight: '700',
    color: '#00f2fe',
    letterSpacing: '0.5px',
  },
  bioSub: {
    margin: 0,
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.6rem',
    color: '#94a3b8',
  },
  bioStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.55rem',
    color: '#39ff14',
    marginTop: '2px',
  },
  bioStatusDot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: '#39ff14',
    boxShadow: '0 0 4px #39ff14',
    animation: 'alert-blink 1.2s infinite',
  }
};

// COMPONENT MICRO-ANIMATIONS AND RESPONSIVE MEDIA QUERIES INJECTOR
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .pulse-icon {
      animation: alert-blink 1.5s infinite ease-in-out;
    }

    @keyframes wave-bounce {
      0% { height: 20%; }
      100% { height: 100%; }
    }

    @keyframes scan-anim {
      0% { top: -5%; }
      50% { top: 105%; }
      100% { top: -5%; }
    }

    @keyframes alert-blink {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }

    @keyframes cyber-spin-cw {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes cyber-spin-ccw {
      0% { transform: rotate(360deg); }
      100% { transform: rotate(0deg); }
    }

    .cyber-ring-outer {
      animation: cyber-spin-cw 12s linear infinite;
    }

    .cyber-ring-inner {
      animation: cyber-spin-ccw 8s linear infinite;
    }

    .pulse-glow:hover {
      box-shadow: 0 0 25px rgba(0, 242, 254, 0.6) !important;
      border-color: rgba(0, 242, 254, 0.6) !important;
      transform: scale(1.05);
    }

    .pulse-glow:hover .profile-pic-core {
      transform: scale(1.1) !important;
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.9) !important;
    }

    .pulse-glow:hover .cyber-ring-outer {
      animation-duration: 4s !important;
      border-color: rgba(0, 242, 254, 0.8) !important;
    }

    .pulse-glow:hover .cyber-ring-inner {
      animation-duration: 3s !important;
      border-color: rgba(138, 43, 226, 0.8) !important;
    }

    .pulse-glow:hover .avatar-status-tag {
      opacity: 1 !important;
      transform: translateX(0) !important;
    }

    .suggestPill:hover {
      color: #00f2fe !important;
      text-shadow: 0 0 5px rgba(0, 242, 254, 0.4);
      transform: translateX(3px);
    }

    .typing-dots {
      animation: alert-blink 1s steps(5, end) infinite;
    }

    /* Scrollbar override for the conversation deck */
    div[style*="dialog-deck"]::-webkit-scrollbar {
      width: 0px !important;
      background: transparent; /* make scrollbar invisible */
    }

    @media (max-width: 480px) {
      div[style*="chatContainer"] {
        right: 0px !important;
        bottom: 0px !important;
        width: 100% !important;
        height: 100% !important;
        border-radius: 0px !important;
        max-height: 100vh !important;
      }
      div[style*="floatingWrapper"] {
        right: 1.2rem !important;
        bottom: 1.2rem !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}

export default PratBot;
