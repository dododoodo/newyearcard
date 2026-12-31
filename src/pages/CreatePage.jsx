import { useState } from 'react';
import { supabase } from '../lib/supabase';
import NewYearCard from '../components/NewYearCard';

export default function CreatePage() {
  const [toName, setToName] = useState('');
  const [fromName, setFromName] = useState('');
  const [greeting, setGreeting] = useState('새해 복 많이 받으세요');
  const [message, setMessage] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const generateId = () => Math.random().toString(36).substring(2, 8);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!toName.trim() || !fromName.trim() || !message.trim()) {
      alert('받는 사람, 보낸 사람, 편지 내용을 모두 입력해 주세요.');
      return;
    }

    setIsSaving(true);
    const id = generateId();

    const { error } = await supabase.from('cards').insert([
      {
        id,
        to_name: toName.trim(),
        from_name: fromName.trim(),
        greeting: greeting.trim(),
        message: message.trim(),
      },
    ]);

    setIsSaving(false);

    if (error) {
      alert('저장 중 오류가 발생했습니다: ' + error.message);
      return;
    }

    setGeneratedUrl(`${window.location.origin}/card/${id}`);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedUrl);
    alert('링크가 복사되었습니다! 친구에게 전송해 보세요.');
  };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 32 }}>연하장 만들기</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'center', alignItems: 'flex-start' }}>
        {/* 입력 폼 */}
        <form onSubmit={handleSubmit} style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input
            type="text"
            placeholder="받는 사람 이름"
            value={toName}
            onChange={(e) => setToName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="보낸 사람 이름"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="앞면 인사말"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
            style={inputStyle}
          />
          <textarea
            placeholder="뒷면에 들어갈 편지 내용을 작성하세요..."
            rows={7}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <button type="submit" disabled={isSaving} style={buttonStyle}>
            {isSaving ? '생성 중...' : '연하장 링크 생성하기'}
          </button>

          {generatedUrl && (
            <div style={{ marginTop: 12, padding: 14, background: '#f5f5f5', borderRadius: 10 }}>
              <p style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700 }}>생성된 링크</p>
              <input
                type="text"
                readOnly
                value={generatedUrl}
                style={{ ...inputStyle, width: '100%', boxSizing: 'border-box', marginBottom: 8 }}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={handleCopy} style={{ ...buttonStyle, flex: 1 }}>
                  링크 복사
                </button>
                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...buttonStyle,
                    flex: 1,
                    background: '#333',
                    textAlign: 'center',
                    textDecoration: 'none',
                  }}
                >
                  미리 열어보기
                </a>
              </div>
            </div>
          )}
        </form>

        {/* 실시간 미리보기 */}
        <div style={{ flex: '0 0 auto' }}>
          <NewYearCard
            toName={toName}
            fromName={fromName}
            greeting={greeting}
            message={message}
          />
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: '12px 14px',
  borderRadius: 10,
  border: '1px solid #d4d4d4',
  fontSize: 15,
};

const buttonStyle = {
  padding: '12px 16px',
  borderRadius: 10,
  border: 'none',
  background: '#8e1c1c',
  color: '#fff',
  fontSize: 15,
  fontWeight: 700,
  cursor: 'pointer',
};