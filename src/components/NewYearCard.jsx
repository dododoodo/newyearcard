import { useState } from 'react';
import './NewYearCard.css';

export default function NewYearCard({ toName, fromName, greeting, message }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-scene" onClick={() => setIsFlipped((prev) => !prev)}>
      <div className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        {/* 앞면: 피그마 디자인만 깔끔하게 표시 */}
        <div className="card-face card-front">
          <img
            src="/images/front.png"
            alt="연하장 앞면 디자인"
            className="card-bg-image"
          />
          <span className="card-hint">카드를 눌러 뒷면 편지를 확인해 보세요</span>
        </div>

        {/* 뒷면: 배경 이미지 위에 편지 글귀만 쏙 올라가는 면 */}
        <div className="card-face card-back">
          <img
            src="/images/back.png"
            alt="연하장 뒷면 디자인"
            className="card-bg-image"
          />
          <div className="card-text-overlay">
            <p className="card-to">To. {toName || '소중한 분께'}</p>
            <p className="card-greeting">{greeting}</p>
            <p className="card-message">
              {message || '여기에 작성한 편지 내용이 디자인 위로 올라갑니다.'}
            </p>
            <p className="card-from">From. {fromName || '보낸 사람'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}