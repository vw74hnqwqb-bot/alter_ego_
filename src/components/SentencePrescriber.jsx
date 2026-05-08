import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Sparkles, RefreshCw } from 'lucide-react';

/**
 * SentencePrescriber 컴포넌트
 * 사용자의 고민을 입력받아 적절한 문학 구절을 처방해줍니다.
 * 처방 시 별이 빛나는 애니메이션 효과를 구현합니다.
 */
const SentencePrescriber = ({ alterEgo, onComplete }) => {
  const [worry, setWorry] = useState('');
  const [prescription, setPrescription] = useState(null);
  const [isPrescribing, setIsPrescribing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // 문학 문장 데이터베이스 (예시)
  const quotes = [
    { text: "당신이 사랑하는 것을 당신의 자유 속에 두어라. 그것이 돌아오면 당신의 것이요, 돌아오지 않으면 처음부터 당신의 것이 아니었다.", author: "헤르만 헤세", book: "데미안" },
    { text: "가장 중요한 것은 눈에 보이지 않아.", author: "생텍쥐페리", book: "어린 왕자" },
    { text: "내 기분은 내가 정해. 오늘은 '행복'으로 할래.", author: "루이스 캐럴", book: "이상한 나라의 앨리스" },
    { text: "모든 흐름은 멈추지 않는다. 고통도 기쁨도 흘러가는 강물과 같다.", author: "헤르만 헤세", book: "싯다르타" },
    { text: "시련은 사람을 더욱 단단하게 만드는 대장장이의 망치와 같다.", author: "빅토르 위고", book: "레 미제라블" },
    { text: "우리는 모두 진흙탕 속에서 살아가지만, 우리 중 누군가는 별을 바라본다.", author: "오스카 와일드", book: "거인의 이기주의" }
  ];

  const handlePrescribe = () => {
    if (!worry.trim()) return;

    setIsPrescribing(true);
    
    // 2초간의 '명상' 애니메이션 후 처방
    setTimeout(() => {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setPrescription(randomQuote);
      setIsPrescribing(false);
    }, 2000);
  };

  const handleTranscription = (e) => {
    const value = e.target.value;
    setTranscription(value);
    
    // 문장이 일치하면 완료 처리
    if (value.trim() === prescription.text.trim()) {
      setIsComplete(true);
      if (onComplete) onComplete();
    }
  };

  const reset = () => {
    setPrescription(null);
    setWorry('');
    setTranscription('');
    setIsTranscribing(false);
    setIsComplete(false);
  };

  return (
    <div className="prescriber-container">
      <AnimatePresence mode="wait">
        {!prescription ? (
          <motion.div 
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="worry-form"
          >
            <div className="star-glow-container">
              <motion.div 
                animate={{ 
                  scale: isPrescribing ? [1, 2, 1.5] : [1, 1.2, 1],
                  opacity: isPrescribing ? [0.5, 1, 0.8] : 0.5
                }}
                transition={{ repeat: Infinity, duration: isPrescribing ? 1 : 4 }}
                className="central-glow"
                style={{ backgroundColor: alterEgo.color }}
              ></motion.div>
              <Sparkles className="star-icon" size={32} color={alterEgo.color} />
            </div>

            <p className="instruction">
              {isPrescribing 
                ? "별이 당신의 마음을 읽고 있습니다..." 
                : "어떤 마음이 머무르나요? 별에게 들려주세요."}
            </p>

            {!isPrescribing && (
              <div className="input-area">
                <textarea 
                  placeholder="여기에 당신의 고민이나 생각을 적어보세요..."
                  value={worry}
                  onChange={(e) => setWorry(e.target.value)}
                />
                <button 
                  className="prescribe-btn" 
                  onClick={handlePrescribe}
                  disabled={!worry.trim()}
                >
                  문장 처방받기
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="prescription"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="prescription-result"
          >
            {!isTranscribing ? (
              <>
                <Quote className="quote-icon" size={48} color="var(--color-primary)" />
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1.5 }}
                  className="quote-text"
                >
                  "{prescription.text}"
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="quote-source"
                >
                  {prescription.author}, 《{prescription.book}》
                </motion.p>
                
                <div className="result-actions">
                  <button className="primary-button" onClick={() => setIsTranscribing(true)}>
                    문장 필사하며 에너지 채우기
                  </button>
                  <button className="action-btn" onClick={reset}>
                    <RefreshCw size={18} /> 다른 고민 나누기
                  </button>
                </div>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="transcription-area"
              >
                {isComplete ? (
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="completion-msg"
                  >
                    <Sparkles size={48} color={alterEgo.color} />
                    <h3>문장이 당신의 마음에 새겨졌습니다.</h3>
                    <p>Alter Ego의 에너지가 상승했습니다.</p>
                    <button className="primary-button" onClick={reset} style={{ marginTop: '2rem' }}>
                      돌아가기
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <p className="transcribe-guide">아래 문장을 그대로 따라 적어보세요.</p>
                    <h2 className="target-text">"{prescription.text}"</h2>
                    <textarea 
                      className="transcribe-input"
                      placeholder="여기에 문장을 입력하세요..."
                      value={transcription}
                      onChange={handleTranscription}
                    />
                    <button className="action-btn" onClick={() => setIsTranscribing(false)}>
                      취소
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .prescriber-container {
          width: 100%;
          max-width: 600px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .worry-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .star-glow-container {
          position: relative;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .central-glow {
          position: absolute;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          filter: blur(20px);
        }

        .instruction {
          font-size: 1.2rem;
          color: var(--color-text);
          text-align: center;
          line-height: 1.6;
        }

        .input-area {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        textarea {
          width: 100%;
          height: 150px;
          resize: none;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 1.5rem;
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--color-text);
        }

        .prescribe-btn {
          background: var(--color-primary);
          color: var(--color-bg);
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: var(--shadow-gold);
        }

        .prescribe-btn:disabled {
          background: #444;
          box-shadow: none;
          cursor: not-allowed;
          color: #888;
        }

        /* Prescription Result */
        .prescription-result {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 2rem;
          padding: 2rem;
        }

        .quote-text {
          font-size: 1.8rem;
          line-height: 1.6;
          color: var(--color-primary);
          text-shadow: 0 0 15px rgba(242, 201, 76, 0.2);
          word-break: keep-all;
        }

        .quote-source {
          font-size: 1.1rem;
          color: var(--color-text-muted);
          font-style: italic;
        }

        .result-actions {
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-text-muted);
          border: 1px solid var(--color-glass-border);
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
        }

        .action-btn:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        /* Transcription Area */
        .transcription-area {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .transcribe-guide {
          color: var(--color-text-muted);
          font-size: 1rem;
        }

        .target-text {
          font-size: 1.4rem;
          color: var(--color-text);
          opacity: 0.8;
          word-break: keep-all;
        }

        .transcribe-input {
          width: 100%;
          height: 120px;
          background: rgba(242, 201, 76, 0.05);
          border: 1px solid var(--color-primary);
          border-radius: 15px;
          padding: 1.2rem;
          font-size: 1.2rem;
          color: var(--color-primary);
          box-shadow: inset 0 0 10px rgba(242, 201, 76, 0.1);
        }

        .completion-msg {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .completion-msg h3 {
          font-size: 1.5rem;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
};

export default SentencePrescriber;
