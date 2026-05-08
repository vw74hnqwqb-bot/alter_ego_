import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from './components/StarField';
import SentencePrescriber from './components/SentencePrescriber';
import { Sparkles, Send, BookOpen, Share2, Heart } from 'lucide-react';

/**
 * 별문장 (Star-Sentence) 메인 애플리케이션
 */
function App() {
  const [step, setStep] = useState('splash'); // splash, mood, result, constellation
  const [mood, setMood] = useState('');
  const [alterEgo, setAlterEgo] = useState(null);
  const [energy, setEnergy] = useState(30); // Alter Ego 에너지 게이지 (기본 30%)
  const [connections, setConnections] = useState([]); // 연결된 별자리들

  // 타인의 별과 연결하기 (공감)
  const connectStar = () => {
    const newConnection = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      color: ['#F2C94C', '#6FCF97', '#F2994A', '#BB6BD9'][Math.floor(Math.random() * 4)]
    };
    setConnections([...connections, newConnection]);
  };

  // Alter Ego 생성 가상 로직
  const generateAlterEgo = () => {
    if (!mood.trim()) return;
    
    const personas = [
      { id: 1, name: '고독한 데미안', color: '#F2C94C', description: '자신의 내면을 깊이 들여다보는 사색가' },
      { id: 2, name: '사색하는 어린 왕자', color: '#6FCF97', description: '작은 것에서도 소중함을 발견하는 영혼' },
      { id: 3, name: '꿈꾸는 앨리스', color: '#F2994A', description: '낯선 세계에서도 용기를 잃지 않는 탐험가' },
      { id: 4, name: '지혜로운 싯다르타', color: '#BB6BD9', description: '흐르는 강물처럼 평온을 찾는 구도자' }
    ];
    
    const randomPersona = personas[Math.floor(Math.random() * personas.length)];
    setAlterEgo(randomPersona);
    setStep('result');
  };

  return (
    <div className="app-container">
      <StarField />
      
      <AnimatePresence mode="wait">
        {/* 1단계: 스플래시 화면 */}
        {step === 'splash' && (
          <motion.div 
            key="splash"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="screen splash-screen"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.8, 1, 0.8] 
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="logo-icon"
            >
              <Sparkles size={64} color="#F2C94C" />
            </motion.div>
            <h1>별문장</h1>
            <p className="subtitle">Star-Sentence: Alter Ego</p>
            <p className="description">현실의 나는 잠시 잊으세요.<br/>이곳에서 당신은 하나의 빛나는 문장입니다.</p>
            <button 
              className="start-button"
              onClick={() => setStep('mood')}
            >
              나의 별 찾기
            </button>
          </motion.div>
        )}

        {/* 2단계: 기분 입력 화면 */}
        {step === 'mood' && (
          <motion.div 
            key="mood"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="screen mood-screen"
          >
            <h2>오늘 당신의 마음은 어떤 색인가요?</h2>
            <p>지금 느끼는 감정을 한 단어나 짧은 문장으로 적어주세요.</p>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="예: 조금 외로운 밤, 설레는 시작..." 
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && generateAlterEgo()}
              />
              <button onClick={generateAlterEgo} className="icon-button">
                <Send size={24} />
              </button>
            </div>
          </motion.div>
        )}

        {/* 3단계: Alter Ego 결과 화면 */}
        {step === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="screen result-screen"
          >
            <div className="ego-card">
              <div className="ego-glow" style={{ backgroundColor: alterEgo.color }}></div>
              <p className="ego-label">당신의 Alter Ego</p>
              <h1 style={{ color: alterEgo.color }}>"{alterEgo.name}"</h1>
              <p className="ego-desc">{alterEgo.description}</p>
            </div>
            
            <div className="action-buttons">
              <button className="primary-button" onClick={() => setStep('constellation')}>
                <BookOpen size={20} /> 문장 처방받기
              </button>
              <button className="secondary-button" onClick={() => setStep('mood')}>
                다시 적기
              </button>
            </div>
          </motion.div>
        )}

        {/* 4단계: 메인 메인 화면 (처방 및 에너지) */}
        {step === 'constellation' && (
          <motion.div 
            key="constellation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="screen main-screen"
          >
            <header className="main-header">
              <div className="user-info">
                <div className="user-star" style={{ backgroundColor: alterEgo.color, boxShadow: `0 0 10px ${alterEgo.color}` }}></div>
                <div className="user-text">
                  <span className="user-name">{alterEgo.name}</span>
                  <div className="energy-bar-container">
                    <motion.div 
                      className="energy-bar" 
                      initial={{ width: 0 }}
                      animate={{ width: `${energy}%` }}
                      style={{ backgroundColor: alterEgo.color }}
                    ></motion.div>
                  </div>
                </div>
              </div>
              <div className="header-actions">
                <button className="icon-button heartbeat" onClick={connectStar}>
                  <Heart size={20} fill={connections.length > 0 ? "var(--color-primary)" : "none"} />
                </button>
                <button className="icon-button" onClick={() => setStep('splash')}><Share2 size={20} /></button>
              </div>
            </header>
            
            <div className="constellation-overlay">
              <svg className="constellation-svg">
                {connections.map((conn) => (
                  <motion.line
                    key={`line-${conn.id}`}
                    x1="50%"
                    y1="30%"
                    x2={`${conn.x}%`}
                    y2={`${conn.y}%`}
                    stroke="rgba(242, 201, 76, 0.2)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                  />
                ))}
              </svg>
              {connections.map((conn) => (
                <motion.div
                  key={conn.id}
                  className="other-star"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ 
                    left: `${conn.x}%`, 
                    top: `${conn.y}%`,
                    backgroundColor: conn.color,
                    boxShadow: `0 0 10px ${conn.color}`
                  }}
                />
              ))}
            </div>
            
            <div className="content-area">
              <SentencePrescriber 
                alterEgo={alterEgo} 
                onComplete={() => setEnergy(prev => Math.min(prev + 20, 100))}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .app-container {
          width: 100%;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .screen {
          width: 100%;
          max-width: 500px;
          padding: 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        /* Splash Screen */
        .splash-screen h1 {
          font-size: 3.5rem;
          margin-bottom: 0.5rem;
        }
        .subtitle {
          font-size: 1.2rem;
          color: var(--color-primary);
          margin-bottom: 2rem;
        }
        .description {
          line-height: 1.6;
          color: var(--color-text-muted);
          margin-bottom: 3rem;
        }

        /* Buttons */
        .start-button, .primary-button {
          background-color: var(--color-primary);
          color: var(--color-bg);
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 700;
          box-shadow: var(--shadow-gold);
        }
        .start-button:hover, .primary-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(242, 201, 76, 0.4);
        }

        .secondary-button {
          color: var(--color-text-muted);
          text-decoration: underline;
        }

        /* Mood Screen */
        .input-group {
          width: 100%;
          display: flex;
          gap: 0.5rem;
        }
        .input-group input {
          flex: 1;
        }
        .icon-button {
          background: var(--color-glass);
          border: 1px solid var(--color-glass-border);
          color: var(--color-primary);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Ego Card */
        .ego-card {
          background: var(--color-glass);
          border: 1px solid var(--color-glass-border);
          padding: 3rem 2rem;
          border-radius: 24px;
          position: relative;
          width: 100%;
          backdrop-filter: blur(10px);
        }
        .ego-glow {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          filter: blur(20px);
          opacity: 0.6;
        }
        .ego-label {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 1rem;
        }
        .ego-desc {
          margin-top: 1.5rem;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        /* Main Screen Layout */
        .main-screen {
          height: 100vh;
          max-width: none;
          padding: 0;
          justify-content: flex-start;
        }
        .main-header {
          width: 100%;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(to bottom, var(--color-bg), transparent);
          border-bottom: 1px solid var(--color-glass-border);
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .user-star {
          width: 14px;
          height: 14px;
          border-radius: 50%;
        }
        .user-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.3rem;
        }
        .user-name {
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--color-text);
        }
        .energy-bar-container {
          width: 100px;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          overflow: hidden;
        }
        .energy-bar {
          height: 100%;
          border-radius: 2px;
        }
        
        .header-actions {
          display: flex;
          gap: 0.5rem;
        }

        /* Constellation Overlay */
        .constellation-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        .constellation-svg {
          width: 100%;
          height: 100%;
        }
        .other-star {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .content-area {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          padding: 2rem;
          position: relative;
          z-index: 1;
        }

        @keyframes heartbeat {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .heartbeat {
          animation: heartbeat 2s infinite;
        }
        .central-star {
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          margin-bottom: 2rem;
        }
        .star-message {
          font-size: 1.3rem;
          line-height: 1.8;
          color: var(--color-text);
        }

        .bottom-nav {
          width: 100%;
          max-width: 600px;
          padding: 2rem;
          display: flex;
          gap: 1rem;
        }
        .worry-input {
          flex: 1;
          border-radius: 50px;
        }
        .prescribe-button {
          background: var(--color-primary);
          color: var(--color-bg);
          padding: 0 1.5rem;
          border-radius: 50px;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
}

export default App;
