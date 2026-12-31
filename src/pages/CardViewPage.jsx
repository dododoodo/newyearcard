    import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import NewYearCard from '../components/NewYearCard';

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
      <div style={centerStyle}>
        <p>연하장을 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={centerStyle}>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={centerStyle}>
      <NewYearCard
        toName={card.to_name}
        fromName={card.from_name}
        greeting={card.greeting}
        message={card.message}
      />
    </div>
  );
}

const centerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#f6f2ea',
  padding: 20,
  boxSizing: 'border-box',
  fontFamily: 'sans-serif',
};