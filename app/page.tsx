"use client";

import { useEffect, useMemo, useState } from "react";

type LinkItem = { id: string; name: string; url: string; category: string; note: string };
const categories = ["전체", "작업", "읽을거리", "영상", "기타"];
const storageKey = "moa-links-v2";

export default function Home() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [kind, setKind] = useState("작업");
  const [note, setNote] = useState("");
  useEffect(() => { try { setLinks(JSON.parse(localStorage.getItem(storageKey) || "[]")); } catch { setLinks([]); } }, []);
  const shown = useMemo(() => links.filter((x) => (category === "전체" || x.category === category) && `${x.name} ${x.note} ${x.url}`.toLowerCase().includes(query.toLowerCase())), [links, category, query]);
  const save = (next: LinkItem[]) => { setLinks(next); localStorage.setItem(storageKey, JSON.stringify(next)); };
  function addLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); let address = url.trim(); if (!/^https?:\/\//i.test(address)) address = `https://${address}`;
    try { new URL(address); } catch { return; }
    save([{ id: crypto.randomUUID(), name: name.trim(), url: address, category: kind, note: note.trim() }, ...links]);
    setName(""); setUrl(""); setNote(""); setAdding(false);
  }
  return <main className="site-shell">
    <header className="masthead"><a className="wordmark" href="#home"><span className="mark">m</span> 모아<span className="wordmark-dot">.</span></a><span className="mast-note">MY LITTLE DIRECTORY</span><button className="header-add" onClick={() => setAdding(true)}><span>＋</span> 링크 추가</button></header>
    <section className="intro" id="home"><div className="intro-copy"><div className="intro-label"><span/> PERSONAL LINK LIBRARY</div><h1>좋아하는 곳을<br/><em>한데 모아.</em></h1><p>자주 찾는 사이트와 다시 보고 싶은 페이지.<br/>나만의 작은 인터넷 지도를 만들어보세요.</p></div><div className="intro-aside"><div className="big-number">{String(links.length).padStart(2,"0")}</div><div className="number-caption">SAVED PLACES</div><div className="decor-stamp">FIND<br/>YOUR<br/>WAY <span>↗</span></div></div><div className="intro-rule"/></section>
    <section className="directory"><div className="directory-head"><div><span className="section-index">01 / COLLECTION</span><h2>내 링크 <sup>{String(links.length).padStart(2,"0")}</sup></h2></div><label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="이름이나 주소 검색"/><kbd>⌘ K</kbd></label></div>
      <div className="directory-controls"><div className="filters">{categories.map((c) => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter selected" : "filter"}>{c}{c === "전체" && <small>{links.length}</small>}</button>)}</div><span className="sort-note">최근 추가한 순 <span>↓</span></span></div>
      {adding && <form className="add-form" onSubmit={addLink}><div className="form-heading"><div><span className="section-index">NEW BOOKMARK</span><h3>링크 추가하기</h3></div><button type="button" className="close-form" onClick={() => setAdding(false)}>×</button></div><div className="form-grid"><label>이름<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="사이트 이름"/></label><label>주소<input required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com"/></label><label>분류<select value={kind} onChange={(e) => setKind(e.target.value)}>{categories.slice(1).map((x) => <option key={x}>{x}</option>)}</select></label><label>메모<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="어떤 곳인지 한 줄로"/></label></div><div className="form-bottom"><span>링크는 이 브라우저에 저장됩니다.</span><div><button type="button" className="cancel" onClick={() => setAdding(false)}>취소</button><button className="submit">저장 <span>↗</span></button></div></div></form>}
      {shown.length ? <div className="link-list">{shown.map((item, index) => <article className="link-card" key={item.id} style={{animationDelay:`${index*45}ms`}}><span className="card-index">{String(index+1).padStart(2,"0")}</span><div className="card-symbol">{item.name.slice(0,1).toUpperCase()}</div><div className="card-main"><div className="card-kind">{item.category}</div><h3>{item.name}</h3><p>{item.note || new URL(item.url).hostname}</p></div><div className="card-actions"><button onClick={() => save(links.filter((x) => x.id !== item.id))} aria-label={`${item.name} 삭제`}>삭제</button><a href={item.url} target="_blank" rel="noreferrer" aria-label={`${item.name} 열기`}>↗</a></div></article>)}</div> : <div className="empty"><div className="empty-mark">＋</div><div><span className="section-index">A PLACE FOR YOUR FAVORITES</span><h3>{query ? "검색 결과가 없어요." : "아직 모아둔 링크가 없어요."}</h3><p>{query ? "다른 이름으로 검색해보세요." : "첫 번째 링크를 추가하고 나만의 목록을 시작해보세요."}</p></div>{!query && <button onClick={() => setAdding(true)}>첫 링크 추가 <span>↗</span></button>}</div>}
      <footer className="footer"><span>MOA / 2026</span><span>좋아하는 것들을 한데 모아.</span></footer>
    </section>
  </main>;
}
