import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import NewYearCard from '../components/NewYearCard';
import './CardViewPage.css';

export default function CardViewPage() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCard() {
      const { data, error: fetchError } = await supabase
        .from('cards')
        .select('*')
        .eq('id', id)
        .single();

      if (fetchError || !data) {
        setError('연하장을 찾을 수 없습니다.');
      } else {
        setCard(data);
      }
      setLoading(false);
    }

    fetchCard();
  }, [id]);

  if (loading) {
    return (
      <div className="view-state">
        <p>연하장을 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-state">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="view-page">
      {/* 상단 아이보리 영역 + 2027 그래픽 */}
      <header className="view-header">
        <img
          src="/images/header-2027.png"
          alt="2027"
          className="header-graphic"
        />
      </header>

      {/* 하단 브라운 영역 */}
      <main className="view-main">
        <div className="view-container">
          <div className="view-copy">
            <p>
              같은 모양의 심장은 없습니다.
              <br />
              대신 붉게 타오르는 열정의 색은 같을 거예요.
            </p>
            <p className="view-copy-sub">
              단단한 마음으로 2027년의 고개도 함께 넘어보아요
            </p>
          </div>

          <div className="view-card-wrap">
            <NewYearCard
              toName={card.to_name}
              fromName={card.from_name}
              greeting={card.greeting}
              message={card.message}
            />
          </div>

          <p className="view-hint">카드를 뒤집어 보세요!</p>
        </div>

        {/* 우측 하단 붉은 하트 그래픽 */}
        <img
          src="/images/heart.png"
          alt=""
          className="floating-heart"
          aria-hidden="true"
        />
      </main>
    </div>
  );
}