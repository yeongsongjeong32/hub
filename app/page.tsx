"use client";

import { useMemo, useState } from "react";

const links = [
  { name: "넷플릭스", category: "OTT", url: "https://www.netflix.com/kr/", mark: "N", color: "#e50914", description: "영화와 시리즈를 만나는 곳", tag: "글로벌" },
  { name: "티빙", category: "OTT", url: "https://www.tving.com/", mark: "T", color: "#ff1744", description: "오리지널부터 실시간 방송까지", tag: "국내 인기" },
  { name: "웨이브", category: "OTT", url: "https://www.wavve.com/", mark: "W", color: "#286bff", description: "보고 싶은 방송과 콘텐츠", tag: "방송·영화" },
  { name: "네이버 웹툰", category: "웹툰", url: "https://comic.naver.com/", mark: "웹", color: "#00c73c", description: "매일 새롭게 만나는 웹툰", tag: "공식 플랫폼" },
  { name: "카카오웹툰", category: "웹툰", url: "https://webtoon.kakao.com/", mark: "K", color: "#ffd300", description: "취향을 채워주는 이야기", tag: "공식 플랫폼" },
  { name: "왓챠", category: "OTT", url: "https://watcha.com/", mark: "W", color: "#ff0558", description: "취향에 맞는 콘텐츠 탐색", tag: "취향 추천" },
];

const categories = ["전체", "OTT", "웹툰"];

export default function Home() {
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => links.filter((item) => (category === "전체" || item.category === category) && `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return (
    <main className="page-shell">
      <nav className="topbar"><a className="brand" href="#top"><span className="brand-icon">m</span> mo:a<span className="brand-dot">.</span></a><span className="top-note"><i /> 오늘도 취향을 모으는 중</span></nav>
      <section className="hero" id="top">
        <div className="hero-copy"><p className="eyebrow">YOUR PERSONAL LINK SPACE</p><h1>흩어진 즐겨찾기,<br /><em>여기서 한 번에.</em></h1><p className="hero-sub">자주 찾는 콘텐츠를 모아두고<br className="mobile-break" /> 더 가볍게 즐겨보세요.</p></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="spark spark-a">✳</div><div className="spark spark-b">✦</div><div className="glass"><div className="glass-top"><span/><span/><span/></div><div className="glass-line line-long"/><div className="glass-line line-short"/><div className="glass-card"><span>▶</span><span/><span/></div></div><div className="float-chip chip-a">✦ WATCH</div><div className="float-chip chip-b">♡ READ</div></div>
      </section>
      <section className="collection">
        <div className="section-head"><div><p className="eyebrow">CURATED FOR YOU</p><h2>나의 링크 모음 <span>{String(shown.length).padStart(2, "0")}</span></h2></div><label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="링크 검색" aria-label="링크 검색" />{query && <button onClick={() => setQuery("")} aria-label="검색어 지우기">×</button>}</label></div>
        <div className="filter-row">{categories.map((item) => <button key={item} className={`filter ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}<span className="filter-caption">가볍게 둘러보고 바로 이동해요 <span>↗</span></span></div>
        <div className="link-grid">{shown.map((item, index) => <a className="link-card" href={item.url} target="_blank" rel="noreferrer" key={item.name} style={{ animationDelay: `${index * 55}ms` }}><div className="card-head"><div className="service-icon" style={{ "--icon-color": item.color } as React.CSSProperties}>{item.mark}</div><span className="arrow">↗</span></div><div className="card-copy"><span className="card-category">{item.category} <b>·</b> {item.tag}</span><h3>{item.name}</h3><p>{item.description}</p></div><div className="card-foot"><span>바로가기</span><span className="card-line"/><span>↗</span></div></a>)}</div>
        {shown.length === 0 && <div className="empty">검색 결과가 없어요. 다른 이름으로 찾아보세요.</div>}
      </section>
      <footer><a className="brand footer-brand" href="#top"><span className="brand-icon">m</span> mo:a<span className="brand-dot">.</span></a><span>좋아하는 것들을 한곳에 모아, <b>모아.</b></span><span className="footer-year">© 2026 mo:a</span></footer>
    </main>
  );
}
