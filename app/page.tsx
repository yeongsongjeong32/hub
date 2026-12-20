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

  useEffect(() => {
    try { setLinks(JSON.parse(localStorage.getItem(storageKey) || "[]")); } catch { setLinks([]); }
  }, []);

  const shown = useMemo(() => links.filter((link) => (category === "전체" || link.category === category) && `${link.name} ${link.note} ${link.url}`.toLowerCase().includes(query.toLowerCase())), [links, category, query]);
  const save = (next: LinkItem[]) => { setLinks(next); localStorage.setItem(storageKey, JSON.stringify(next)); };

  function addLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let safeUrl = url.trim();
    if (!/^https?:\/\//i.test(safeUrl)) safeUrl = `https://${safeUrl}`;
    try { new URL(safeUrl); } catch { return; }
    save([{ id: crypto.randomUUID(), name: name.trim(), url: safeUrl, category: kind, note: note.trim() }, ...links]);
    setName(""); setUrl(""); setNote(""); setAdding(false);
  }

  return (
    <main className="layout">
      <aside className="sidebar">
        <a className="brand" href="#home"><span className="brand-mark">m</span><span>morrow<span className="brand-period">.</span></span></a>
        <div className="side-caption">YOUR SPACE</div>
        <button className="side-link chosen" onClick={() => setCategory("전체")}><span className="side-symbol">▦</span>내 링크<span className="side-count">{links.length}</span></button>
        <div className="side-caption side-caption-lower">COLLECTIONS</div>
        {categories.slice(1).map((item, i) => <button key={item} className={`side-link ${category === item ? "chosen" : ""}`} onClick={() => setCategory(item)}><span className={`side-dot dot-${i}`}/>{item}</button>)}
        <div className="sidebar-bottom"><div className="mini-orbit">✳</div><p>좋은 발견을<br/><b>오래 간직해요.</b></p><span>작은 링크 보관소</span></div>
      </aside>
      <section className="main-area" id="home">
        <header className="topline"><div className="breadcrumb">내 공간 <span>/</span> 링크 모음</div><div className="top-actions"><span className="today-label">A LITTLE SPACE FOR GOOD THINGS</span><div className="avatar">M</div></div></header>
        <div className="content">
          <section className="welcome"><div className="welcome-text"><div className="overline"><span/> MY PERSONAL ARCHIVE</div><h1>좋아하는 곳을<br/><i>잊지 않도록.</i></h1><p>자주 가는 사이트와 다시 보고 싶은 페이지를<br/>나만의 공간에 차곡차곡 모아보세요.</p><button className="primary-btn" onClick={() => setAdding(true)}><span>＋</span> 링크 추가하기</button></div><div className="welcome-art" aria-hidden="true"><div className="art-glow"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-star star-one">✳</div><div className="art-star star-two">✦</div><div className="art-window"><div className="window-head"><span/><span/><span/></div><div className="window-content"><div className="window-badge">✦</div><div className="window-line wide"/><div className="window-line narrow"/><div className="window-row"><span/><span/><span/></div></div></div><div className="art-note note-one">save the little things</div><div className="art-note note-two">↗</div></div></section>
          <section className="links-section"><div className="section-heading"><div><div className="section-kicker">YOUR BOOKMARKS</div><h2>모아둔 링크 <span>{String(links.length).padStart(2, "0")}</span></h2></div><label className="searchbox"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="링크 검색"/><kbd>⌘ K</kbd></label></div>
            <div className="tools-row"><div className="tabs">{categories.map((item) => <button key={item} className={category === item ? "tab active-tab" : "tab"} onClick={() => setCategory(item)}>{item}{item === "전체" && <small>{links.length}</small>}</button>)}</div><button className="add-small" onClick={() => setAdding(true)}>＋ <span>새 링크</span></button></div>
            {adding && <form className="add-form" onSubmit={addLink}><div className="form-title"><div><b>새 링크 추가</b><span>나중에 다시 찾기 쉽도록 저장해두세요.</span></div><button type="button" className="close-form" onClick={() => setAdding(false)}>×</button></div><div className="form-fields"><label>이름<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 내가 자주 가는 곳"/></label><label>주소<input required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com"/></label><label>분류<select value={kind} onChange={(e) => setKind(e.target.value)}>{categories.slice(1).map((c) => <option key={c}>{c}</option>)}</select></label><label>메모<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="짧은 설명 (선택)"/></label></div><div className="form-actions"><button type="button" className="cancel-btn" onClick={() => setAdding(false)}>취소</button><button className="save-btn">저장하기 <span>↗</span></button></div></form>}
            {shown.length ? <div className="bookmark-grid">{shown.map((link, i) => <article className="bookmark" key={link.id} style={{ animationDelay: `${i * 45}ms` }}><div className="bookmark-top"><div className="favicon">{link.name.slice(0, 1).toUpperCase()}</div><div className="bookmark-actions"><a href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.name} 열기`}>↗</a><button onClick={() => save(links.filter((item) => item.id !== link.id))} aria-label={`${link.name} 삭제`}>×</button></div></div><div className="bookmark-meta">{link.category} <span>·</span> LINK</div><h3>{link.name}</h3><p>{link.note || new URL(link.url).hostname}</p><a className="visit-link" href={link.url} target="_blank" rel="noreferrer">열어보기 <span>↗</span></a></article>)}</div> : <div className="empty-state"><div className="empty-illustration"><span className="empty-back">↗</span><span className="empty-paper"><i>✳</i></span><span className="empty-dot"/></div><div className="empty-copy"><span>YOUR COLLECTION STARTS HERE</span><h3>{query ? "찾는 링크가 없어요." : "아직 비어 있어요."}</h3><p>{query ? "검색어를 바꾸거나 다른 분류를 살펴보세요." : "마음에 드는 사이트를 추가해 첫 번째 링크를 저장해보세요."}</p>{!query && <button className="empty-btn" onClick={() => setAdding(true)}>첫 링크 추가하기 <span>↗</span></button>}</div></div>}
          </section>
          <footer className="footer"><span>© 2026 MORROW</span><span>COLLECT WHAT MATTERS <i>✳</i></span></footer>
        </div>
      </section>
    </main>
  );
}
