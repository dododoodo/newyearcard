import { useState } from 'react';
import './NewYearCard.css';

export default function NewYearCard({ toName, fromName, greeting, message }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-scene" onClick={() => setIsFlipped((prev) => !prev)}>
      <div className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        {/* 앞면 */}
        <div className="card-face card-front">
          <div className="card-badge">2027 · 붉은 양의 해</div>
          <div className="card-emblem">🐑</div>
          <h2 className="card-greeting">{greeting || '새해 복 많이 받으세요'}</h2>
          <p className="card-to">To. {toName || '소중한 분께'}</p>
          <span className="card-hint">카드를 눌러 뒤집어 보세요</span>
        </div>

        {/* 뒷면 */}
        <div className="card-face card-back">
          <p className="card-back-to">To. {toName || '소중한 분께'}</p>
          <p className="card-message">{message || '따뜻한 연말 보내시고, 2027년에도 건강하고 행복한 일 가득하시길 바랍니다.'}</p>
          <p className="card-from">From. {fromName || '김도연'}</p>
        </div>
      </div>
    </div>
  );
}