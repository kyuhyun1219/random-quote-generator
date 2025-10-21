import React, { useState } from "react";
import "./App.css";

function App() {
  const quotes = [
  { text: "성공은 준비된 자에게 찾아온다.", author: "알렉산더 그레이엄 벨" },
  { text: "실패는 성공의 어머니이다.", author: "토마스 에디슨" },
  { text: "행복은 결과가 아니라 과정이다.", author: "알버트 아인슈타인" },
  { text: "시작이 반이다.", author: "아리스토텔레스" },
  { text: "꿈은 꾸는 것이 아니라 이루는 것이다.", author: "나폴레옹 힐" },
  { text: "오늘의 선택이 내일의 나를 만든다.", author: "존 맥스웰" },
  { text: "인생은 속도가 아니라 방향이다.", author: "스티븐 코비" },
  { text: "작은 일이라도 꾸준히 하라.", author: "레오나르도 다 빈치" },
  { text: "포기하지 마라. 그 순간이 바로 기적이 일어나는 때다.", author: "헬렌 켈러" },
  { text: "작은 성공이 큰 자신감을 만든다.", author: "조지 에디슨" },
  { text: "긍정적인 생각이 긍정적인 결과를 만든다.", author: "윌리엄 제임스" },
  { text: "지금 이 순간이 바로 기회다.", author: "달라이 라마" },
  { text: "노력 없는 천재는 없다.", author: "알베르트 슈바이처" },
  { text: "스스로를 믿는 순간 기적은 시작된다.", author: "에크하르트 톨레" },
  { text: "끝까지 하면 이긴다.", author: "마이클 조던" },
  { text: "행복은 멀리 있지 않고, 지금 여기 있다.", author: "부처" },
  { text: "매일 조금씩 나아가는 것이 중요하다.", author: "벤자민 프랭클린" },
  { text: "변화는 두려움 뒤에 숨어 있다.", author: "존 F. 케네디" },
  { text: "오늘의 노력은 내일의 나를 만든다.", author: "루이 파스퇴르" },
  { text: "작은 친절이 큰 변화를 만든다.", author: "마더 테레사" },
  { text: "지식보다 중요한 것은 상상력이다.", author: "알베르트 아인슈타인" },
  { text: "자신감은 모든 성공의 비밀이다.", author: "랄프 왈도 에머슨" },
  { text: "용기란 공포를 느끼면서도 나아가는 것이다.", author: "넬슨 만델라" },
  { text: "실패를 두려워하지 마라.", author: "로버트 F. 케네디" },
  { text: "노력은 배신하지 않는다.", author: "홍익인간" },
  { text: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤자민 프랭클린" },
  { text: "과거는 바꿀 수 없지만 미래는 바꿀 수 있다.", author: "앤디 워홀" },
  { text: "위대한 일은 작은 것들의 반복에서 나온다.", author: "빈센트 반 고흐" },
  { text: "자신을 아는 것이 진정한 지혜이다.", author: "소크라테스" },
  { text: "모든 성취는 꿈에서 시작된다.", author: "월트 디즈니" },
  { text: "목표가 없으면 길을 잃는다.", author: "잭 캔필드" },
  { text: "배움에는 끝이 없다.", author: "소크라테스" },
  { text: "긍정적인 마인드가 인생을 바꾼다.", author: "루이스 헤이" },
  { text: "오늘의 선택이 내일의 운명을 만든다.", author: "월터 크레이" },
  { text: "성공은 반복된 작은 노력의 결과이다.", author: "로버트 콜리어" },
  { text: "자신을 믿어라.", author: "패블로 피카소" },
  { text: "행동 없는 생각은 의미가 없다.", author: "나폴레옹 힐" },
  { text: "용서할 줄 아는 사람이 강하다.", author: "마하트마 간디" },
  { text: "기회는 준비된 자에게 찾아온다.", author: "루이 파스퇴르" },
  { text: "인내는 모든 것의 열쇠이다.", author: "벤자민 프랭클린" },
  { text: "실패는 성공으로 가는 과정이다.", author: "찰스 F. 케터링" },
  { text: "매 순간 최선을 다하라.", author: "라이오넬 메시" },
  { text: "성공은 태도에서 시작된다.", author: "윌리엄 제임스" },
  { text: "호기심이 지식을 만든다.", author: "앨버트 아인슈타인" },
  { text: "작은 행동이 큰 변화를 만든다.", author: "마더 테레사" },
  { text: "자기 자신에게 정직하라.", author: "셰익스피어" },
  { text: "희망은 가장 어두운 순간에도 빛난다.", author: "마틴 루터 킹" },
  { text: "오늘의 한 걸음이 내일의 성공을 만든다.", author: "에디슨" },
  { text: "성공은 반복된 노력의 결과이다.", author: "토마스 에디슨" },
  { text: "스스로를 믿는 자가 세상을 바꾼다.", author: "넬슨 만델라" },
  { text: "생각은 행동으로 연결되어야 한다.", author: "월트 디즈니" },
  { text: "노력은 습관이 된다.", author: "아리스토텔레스" },
];


  const backgroundImages = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1483794344563-d27a8d5632c5?auto=format&fit=crop&w=800",
    "https://images.unsplash.com/photo-1495562569060-2eec283d3391?auto=format&fit=crop&w=800",
  ];

  const [quote, setQuote] = useState("버튼을 눌러 명언을 확인하세요 ✨");
  const [author, setAuthor] = useState("");
  const [bgImage, setBgImage] = useState(backgroundImages[0]);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const subtitleText = `${year}년 ${month}월 ${day}일 오늘의 명언`;

  const handleClick = () => {
    const randomQuoteIndex = Math.floor(Math.random() * quotes.length);
    const randomBgIndex = Math.floor(Math.random() * backgroundImages.length);

    setQuote(quotes[randomQuoteIndex].text);
    setAuthor(quotes[randomQuoteIndex].author);
    setBgImage(backgroundImages[randomBgIndex]);
  };

  return (
    <div
      className="App"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.5s ease-in-out",
      }}
    >
      <div className="overlay">
        <h1>Words to Inspire🌝</h1>
        <p className="subtitle">{subtitleText}</p>
        <p className="quote">“{quote}”</p>
        {author && <p className="author">- {author}</p>}
        <button onClick={handleClick}>GO!</button>
      </div>
    </div>
  );
}

export default App;
