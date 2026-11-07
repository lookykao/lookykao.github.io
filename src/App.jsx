import { useEffect, useRef, useState } from "react";
import { academicWriting } from "./data/academicWriting";
import { books, otherPublications } from "./data/books";
import { independentOpinionProfile, magazineWriting } from "./data/magazineWriting";
import { scholarlyTranslations } from "./data/scholarlyTranslations";
import "./App.css";

const otherProjects = [
  { title: "日文二手書店企劃", label: "Bookstore Concept", text: "以選書、舊書流通、地方記憶與閱讀社群為核心的書店構想。思考書店如何成為城市裡保存知識、語言與記憶的節點。" },
  { title: "地方導覽與文化走讀", label: "Local History Walks", text: "專注地方信仰、街區記憶、歷史材料與日常空間，尤其關注老新莊的地方紋理。" },
];
const keywords = [
  { label: "文學", size: "large", position: "literature" },
  { label: "哲學", size: "small", position: "philosophy" },
  { label: "歷史", size: "medium", position: "history" },
  { label: "電影", size: "medium", position: "cinema" },
  { label: "書", size: "small", position: "books" },
  { label: "語言", size: "small", position: "language" },
  { label: "文字", size: "large", position: "text" },
  { label: "翻譯", size: "medium", position: "translation" },
  { label: "編輯", size: "small", position: "editing" },
  { label: "AI", size: "medium", position: "ai" },
  { label: "科技", size: "small", position: "technology" },
  { label: "轉譯", size: "small", position: "transcreation" },
  { label: "觀察", size: "medium", position: "observation" },
  { label: "記錄", size: "small", position: "recording" },
  { label: "記憶", size: "medium", position: "memory" },
  { label: "照護", size: "small", position: "care" },
  { label: "散步", size: "small", position: "walking" },
  { label: "閒逛", size: "small", position: "wandering" },
  { label: "咖啡", size: "small", position: "coffee" },
  { label: "拍照", size: "small", position: "photography" },
  { label: "爬山", size: "small", position: "hiking" },
  { label: "腳踏車", size: "small", position: "cycling" },
  { label: "貓", size: "large", position: "cats" },
  { label: "LGBT", size: "small", position: "lgbt" },
  { label: "台灣", size: "large", position: "taiwan" },
  { label: "日本", size: "large", position: "japan" },
  { label: "東京", size: "medium", position: "tokyo" },
  { label: "金澤", size: "small", position: "kanazawa" },
];
const buyMeACoffee = {
  url: "https://buymeacoffee.com/sugarpawtaiwan",
  label: "Buy me a coffee ↗",
  text: "如果你喜歡我的翻譯、文字工作或 SugarPaw，也可以請我喝杯咖啡。",
};
const sugarPawAppStoreUrl = "https://apps.apple.com/tw/app/sugarpaw/id6754842402";
const navItems = [
  { href: "#workshelf", label: "作品" }, { href: "#archive", label: "作品檔案" },
  { href: "#sugarpaw", label: "SugarPaw" }, { href: "#about", label: "關於我" }, { href: "#contact", label: "聯絡" },
];

function SectionHeading({ label, children }) {
  return <header className="section-heading"><p className="section-label">{label}</p><h2>{children}</h2></header>;
}
function BookCover({ book }) {
  return book.cover ? <img className="book-cover-image" src={book.cover} alt={`《${book.title}》書封`} /> : <div className="book-cover-placeholder" role="img" aria-label={`《${book.title}》書封待補`}><span>書封待補</span></div>;
}
function getDisplayTitle(title) {
  return title.split(/[：:]/)[0];
}
function AcademicPaperList() {
  return <div className="academic-paper-list">{academicWriting.map((paper) => (
    <article key={paper.id}>
      {paper.year && <p className="academic-paper-year">{paper.year}</p>}
      <div>
        {paper.title && <h4>〈{paper.title}〉</h4>}
        {paper.englishTitle && <p className="academic-paper-english" lang="en">{paper.englishTitle}</p>}
        {paper.type && <p className="academic-paper-type">{paper.type}</p>}
        {((paper.publication && paper.publication !== paper.type) || paper.volumeIssue) && <p>{paper.publication && paper.publication !== paper.type && <>《{paper.publication}》</>}{paper.volumeIssue && <> {paper.volumeIssue}</>}</p>}
        {paper.pages && <p>頁{paper.pages}</p>}
        {paper.institution && <p>{paper.institution}</p>}
        {paper.publisher && <p>{paper.publisher}</p>}
        {paper.url && <a href={paper.url} target="_blank" rel="noopener noreferrer">{paper.urlLabel || "資料來源 ↗"}</a>}
      </div>
    </article>
  ))}</div>;
}
function ScholarlyTranslationList() {
  return <div className="academic-paper-list scholarly-translation-list">{scholarlyTranslations.map((article) => (
    <article key={article.id}>
      {article.year && <p className="academic-paper-year">{article.year}</p>}
      <div>
        {article.title && <h4>〈{article.title}〉</h4>}
        {(article.author || article.translator) && <p>{article.author && <>{article.author} 著</>}{article.author && article.translator && <>｜</>}{article.translator && <>{article.translator} 譯</>}</p>}
        {(article.publication || article.volume || article.issue) && <p>{article.publication && <>《{article.publication}》</>}{article.volume && <>{article.volume}卷</>}{article.issue && <>{article.issue}期</>}</p>}
        {article.pages && <p>頁{article.pages}</p>}
        {article.url && <a href={article.url} target="_blank" rel="noopener noreferrer">全文／資料 ↗</a>}
      </div>
    </article>
  ))}</div>;
}
function MagazineWritingList() {
  return <div className="academic-paper-list magazine-writing-list">{magazineWriting.map((article) => (
    <article key={article.id}>
      {article.year && <p className="academic-paper-year">{article.year}</p>}
      <div>
        {article.title && <h4>〈{article.title}〉</h4>}
        {(article.publication || article.issue) && <p>{article.publication && <>《{article.publication}》</>}{article.issue && <> {article.issue}</>}</p>}
        {(article.byline || article.role) && <p>{article.byline}{article.byline && article.role && <>｜</>}{article.role}</p>}
        {article.pages && <p>頁{article.pages}</p>}
        {article.url && <a href={article.url} target="_blank" rel="noopener noreferrer">{article.linkLabel}</a>}
      </div>
    </article>
  ))}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [academicDialogOpen, setAcademicDialogOpen] = useState(false);
  const [scholarlyDialogOpen, setScholarlyDialogOpen] = useState(false);
  const [magazineDialogOpen, setMagazineDialogOpen] = useState(false);
  const [sugarPawDialogOpen, setSugarPawDialogOpen] = useState(false);
  const dialogRef = useRef(null);
  const lastBookTriggerRef = useRef(null);
  const academicDialogRef = useRef(null);
  const academicTriggerRef = useRef(null);
  const academicDialogWasOpenRef = useRef(false);
  const scholarlyDialogRef = useRef(null);
  const scholarlyTriggerRef = useRef(null);
  const scholarlyDialogWasOpenRef = useRef(false);
  const magazineDialogRef = useRef(null);
  const magazineTriggerRef = useRef(null);
  const magazineDialogWasOpenRef = useRef(false);
  const sugarPawDialogRef = useRef(null);
  const sugarPawTriggerRef = useRef(null);
  const sugarPawDialogWasOpenRef = useRef(false);
  const closeMenu = () => setMenuOpen(false);
  const bookGroups = books.reduce((groups, book) => ({ ...groups, [book.year]: [...(groups[book.year] ?? []), book] }), {});
  const sortedBookGroups = Object.entries(bookGroups).sort(([yearA], [yearB]) => Number(yearB) - Number(yearA));
  const selectedBook = [...books, ...otherPublications].find((book) => book.id === selectedBookId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedBook) {
      if (!dialog.open) dialog.showModal();
      document.body.classList.add("dialog-open");
    } else {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("dialog-open");
      lastBookTriggerRef.current?.focus();
    }
    return () => document.body.classList.remove("dialog-open");
  }, [selectedBook]);

  useEffect(() => {
    const dialog = academicDialogRef.current;
    if (academicDialogOpen) {
      if (!dialog.open) dialog.showModal();
      academicDialogWasOpenRef.current = true;
      document.body.classList.add("dialog-open");
    } else {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("dialog-open");
      if (academicDialogWasOpenRef.current) {
        academicTriggerRef.current?.focus();
        academicDialogWasOpenRef.current = false;
      }
    }
    return () => document.body.classList.remove("dialog-open");
  }, [academicDialogOpen]);

  useEffect(() => {
    const dialog = scholarlyDialogRef.current;
    if (scholarlyDialogOpen) {
      if (!dialog.open) dialog.showModal();
      scholarlyDialogWasOpenRef.current = true;
      document.body.classList.add("dialog-open");
    } else {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("dialog-open");
      if (scholarlyDialogWasOpenRef.current) {
        scholarlyTriggerRef.current?.focus();
        scholarlyDialogWasOpenRef.current = false;
      }
    }
    return () => document.body.classList.remove("dialog-open");
  }, [scholarlyDialogOpen]);

  useEffect(() => {
    const dialog = magazineDialogRef.current;
    if (magazineDialogOpen) {
      if (!dialog.open) dialog.showModal();
      magazineDialogWasOpenRef.current = true;
      document.body.classList.add("dialog-open");
    } else {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("dialog-open");
      if (magazineDialogWasOpenRef.current) {
        magazineTriggerRef.current?.focus();
        magazineDialogWasOpenRef.current = false;
      }
    }
    return () => document.body.classList.remove("dialog-open");
  }, [magazineDialogOpen]);

  useEffect(() => {
    const dialog = sugarPawDialogRef.current;
    if (sugarPawDialogOpen) {
      if (!dialog.open) dialog.showModal();
      sugarPawDialogWasOpenRef.current = true;
      document.body.classList.add("dialog-open");
    } else {
      if (dialog?.open) dialog.close();
      document.body.classList.remove("dialog-open");
      if (sugarPawDialogWasOpenRef.current) {
        sugarPawTriggerRef.current?.focus();
        sugarPawDialogWasOpenRef.current = false;
      }
    }
    return () => document.body.classList.remove("dialog-open");
  }, [sugarPawDialogOpen]);

  const openBook = (bookId, event) => {
    lastBookTriggerRef.current = event.currentTarget;
    setSelectedBookId(bookId);
  };
  const closeBook = () => setSelectedBookId(null);
  const closeAcademicWriting = () => setAcademicDialogOpen(false);
  const closeScholarlyTranslations = () => setScholarlyDialogOpen(false);
  const closeMagazineWriting = () => setMagazineDialogOpen(false);
  const closeSugarPaw = () => setSugarPawDialogOpen(false);
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">跳至主要內容</a>
      <header className="site-header">
        <a className="identity" href="#top" onClick={closeMenu}><strong>高彩雯</strong><span>Tsai-Wen Kao</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "CLOSE" : "MENU"}</button>
        <nav className={`nav ${menuOpen ? "is-open" : ""}`} id="primary-navigation" aria-label="主要導覽">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
        </nav>
      </header>
      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <p className="hero-imprint"><span>01</span> LOOKY KAO<br />高彩雯的書房</p>
          <div className="hero-name"><p lang="en">Tsai-Wen Kao</p><h1 id="hero-title">高 彩 雯</h1></div>
          <div className="hero-statement">
            <p className="hero-kicker">日文 → 繁體中文</p><p className="hero-role"><span>譯者</span><span>編輯</span><span>寫字的人</span><span>產品設計</span></p>
            <div className="hero-meta"><span>出版・文化・科技</span><span>台北</span></div>
            <p className="hero-japanese" lang="ja">翻訳・編集<br />日本語から繁体字中国語へ</p>
          </div>
          <a className="scroll-link" href="#workshelf">查看作品 <span aria-hidden="true">↓</span></a>
        </section>

        <section className="section bookshelf-section" id="workshelf" aria-labelledby="bookshelf-title">
          <span id="archive" className="anchor-target" aria-hidden="true" />
          <header className="archive-heading"><h2 id="bookshelf-title">書籍翻譯</h2><p>BOOKS / TRANSLATIONS</p></header>
          <p className="section-intro">翻過的書，一本一本留下來。</p>
          <div className="book-archive">
            {sortedBookGroups.map(([year, yearBooks]) => (
              <section className="book-year-group" key={year} aria-labelledby={`year-${year}`}>
                <h3 id={`year-${year}`}>{year}</h3>
                <div className="book-grid">
                  {[...yearBooks].sort((bookA, bookB) => bookB.publicationDate.localeCompare(bookA.publicationDate)).map((book) => (
                    <article className="book-entry" key={book.id}>
                      <button className="book-trigger" type="button" onClick={(event) => openBook(book.id, event)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBook(book.id, event); } }} aria-label={`查看《${book.title}》詳細資料`}>
                        <BookCover book={book} />
                      </button>
                      <h4>{getDisplayTitle(book.title)}</h4>
                      <p>{book.author}</p>
                      <p>{book.year}</p>
                      {book.status === "forthcoming" && <p className="book-status">即將出版</p>}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <section className="scholarly-translations" aria-labelledby="scholarly-translations-title">
            <header><h3 id="scholarly-translations-title">學術論文翻譯</h3><p>SCHOLARLY TRANSLATION</p></header>
            <div className="academic-summary">
              <p className="academic-summary-focus">日文學術論文 → 繁體中文</p>
              <p>中研院《中國文哲研究通訊》｜{scholarlyTranslations.length} 篇</p>
              <button ref={scholarlyTriggerRef} type="button" onClick={() => setScholarlyDialogOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setScholarlyDialogOpen(true); } }}>查看單篇譯作 ↗</button>
            </div>
          </section>
          <section className="coauthored-publications" aria-labelledby="coauthored-publications-title">
            <header><h3 id="coauthored-publications-title">共著</h3><p>CO-AUTHORED</p></header>
            <div className="book-grid other-publications-grid">
              {otherPublications.map((publication) => (
                <article className="book-entry" key={publication.id}>
                  <button className="book-trigger" type="button" onClick={(event) => openBook(publication.id, event)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBook(publication.id, event); } }} aria-label={`查看《${publication.title}》詳細資料`}>
                    <BookCover book={publication} />
                  </button>
                  <h4>{getDisplayTitle(publication.title)}</h4>
                  <p>{publication.author}</p>
                  <p>{publication.year}</p>
                  <p className="publication-role">{publication.role}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="magazine-writing" aria-labelledby="magazine-writing-title">
            <header><h3 id="magazine-writing-title">雜誌小文</h3><p>MAGAZINE WRITING</p></header>
            <div className="academic-summary">
              <p className="academic-summary-focus">人物・文化・歷史・地方・採訪</p>
              <span aria-hidden="true" />
              <button ref={magazineTriggerRef} type="button" onClick={() => setMagazineDialogOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setMagazineDialogOpen(true); } }}>看看寫過什麼 ↗</button>
            </div>
          </section>
          <section className="academic-writing" aria-labelledby="academic-writing-title">
            <header><h3 id="academic-writing-title">學術研究</h3><p>ACADEMIC WRITING</p></header>
            <div className="academic-summary">
              <p className="academic-summary-focus">中國現代文學・郁達夫研究</p>
              <p>2005–2018｜5 筆研究成果</p>
              <button ref={academicTriggerRef} type="button" onClick={() => setAcademicDialogOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setAcademicDialogOpen(true); } }}>查看研究成果 ↗</button>
            </div>
          </section>
        </section>

        <section className="editorial-transition" aria-label="工作方法">
          <h2>
            <span className="manifesto-pair"><span>我把一種語言的書寫，</span><span>轉譯成另一種語言；</span></span>
            <span className="manifesto-pair"><span>把數字與症狀，</span><span>轉化成容易理解、可以追蹤的趨勢；</span></span>
            <span className="manifesto-pair"><span>也讓貓與飼主同在的日常，</span><span>轉印成最恒久的記憶體。</span></span>
          </h2>
          <div><span>有時候，它成為一本書。</span><span>有個下午，它是一場走讀。</span><span>有時候，它成為一個工具。</span></div>
        </section>

        <section className="section sugarpaw-section" id="projects" aria-labelledby="sugarpaw-title">
          <span id="sugarpaw" className="anchor-target" aria-hidden="true" />
          <div className="sugarpaw-compact">
            <header><p className="section-label">PRODUCT</p><h2 id="sugarpaw-title">SugarPaw</h2></header>
            <div className="sugarpaw-compact-copy"><h3>糖尿病貓長期照護工具</h3><p>從年年與 momo 的實際照護經驗出發，整理血糖、胰島素、飲食、體重與長期照護紀錄。</p><div className="sugarpaw-links"><button ref={sugarPawTriggerRef} type="button" onClick={() => setSugarPawDialogOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSugarPawDialogOpen(true); } }}>看看 SugarPaw ↗</button><a href={sugarPawAppStoreUrl} target="_blank" rel="noopener noreferrer">下載 App Store ↗</a></div></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <SectionHeading label="ABOUT">關於我</SectionHeading>
          <div className="about-grid"><p className="about-lead">我是高彩雯。</p><div className="about-copy"><p>主要從事日文至繁體中文的翻譯與編輯工作。</p><p>我喜歡閱讀文本，也長期走踏各地，尤其關注老新莊的地方紋理。多年來，我在翻譯、研究、編輯與照護經驗中，累積出整理複雜資訊的方法。</p><p>近年除了翻譯與研究，也開始進行數位產品設計與開發。對我來說，翻譯一本書、理解一場對話，或設計一個工具，其實都在做相似的事：理解細節、建立脈絡，再把它轉化成另一個人可以理解與使用的形式。</p></div><aside className="background-note" aria-label="學歷與研究經歷"><section><header><h3>學歷</h3><small lang="en">EDUCATION</small></header><ul><li><span>國立臺灣大學</span><small>中國文學系</small></li><li><span>國立臺灣大學</span><small>中國文學研究所</small></li><li><span>東京大學</span><small>亞洲文化研究專攻</small></li></ul></section><section><header><h3>研究經歷</h3><small lang="en">RESEARCH</small></header><p><span>中央研究院</span><small>中國文哲研究所<br />博士候選人</small></p></section></aside></div>
          <div className="practice-section"><p className="section-label">OTHER PRACTICE</p>{otherProjects.map((project) => <article key={project.title}><p lang="en">{project.label}</p><h3>{project.title}</h3><p>{project.text}</p></article>)}</div>
          <div className="personal-notes"><div className="keyword-section"><p className="section-label" id="keyword-title">KEYWORDS / CONSTELLATION</p><div className="keyword-constellation" aria-labelledby="keyword-title"><ul>{keywords.map((keyword) => <li className={`keyword keyword-${keyword.size} keyword-${keyword.position}`} key={keyword.label}><span>{keyword.label}</span></li>)}</ul><span className="constellation-mark constellation-line-one" aria-hidden="true" /><span className="constellation-mark constellation-dot-one" aria-hidden="true" /><span className="constellation-mark constellation-cross" aria-hidden="true" /></div></div><aside className="support-note"><p className="section-label">SUPPORT</p><p>{buyMeACoffee.text}</p><a href={buyMeACoffee.url} target="_blank" rel="noopener noreferrer">{buyMeACoffee.label}</a></aside></div>
        </section>

        <section className="contact-section" id="contact"><p className="section-label">LET&apos;S WORK TOGETHER</p><h2>一起工作</h2><div className="contact-layout"><p>書籍翻譯<br />編輯與文字工作<br />文化研究與地方內容<br />內容與產品合作</p><div className="contact-links"><a className="contact-link" href="mailto:tsaiwenkao@ntu.edu.tw">Email</a><a className="contact-link" href="https://medium.com/@ilooky2001" target="_blank" rel="noopener noreferrer">Medium <span aria-hidden="true">↗</span></a><a className="contact-link" href={sugarPawAppStoreUrl} target="_blank" rel="noopener noreferrer">SugarPaw on the App Store <span aria-hidden="true">↗</span></a></div></div></section>
      </main>
      <dialog className="book-dialog" ref={dialogRef} aria-labelledby="book-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeBook(); } }} onCancel={closeBook} onClose={() => selectedBookId && setSelectedBookId(null)}>
        {selectedBook && <div className="book-dialog-content">
          <button className="dialog-close" type="button" onClick={closeBook} aria-label="關閉書籍詳細資料">關閉 ×</button>
          <div className="dialog-cover"><BookCover book={selectedBook} /></div>
          <div className="dialog-copy">
            <p className="section-label">BOOK DETAILS</p>
            <h2 id="book-dialog-title">《{selectedBook.title}》</h2>
            {selectedBook.author && <p className="dialog-author">{selectedBook.author}</p>}
            {(selectedBook.publisher || selectedBook.publicationDate || selectedBook.year) && <p>{[selectedBook.publisher, selectedBook.publicationDate || selectedBook.year].filter(Boolean).join(" · ")}</p>}
            {selectedBook.originalTitle && <p lang="ja">原文書名：{selectedBook.originalTitle}</p>}
            <p>{selectedBook.role || "日文 → 繁體中文"}</p>
            {selectedBook.translatorNote && <section className="dialog-note"><h3>譯者短評</h3><p>{selectedBook.translatorNote}</p></section>}
            {selectedBook.sourceUrl && <a className="dialog-source" href={selectedBook.sourceUrl} target="_blank" rel="noopener noreferrer">書籍資料 ↗</a>}
          </div>
        </div>}
      </dialog>
      <dialog className="academic-dialog" ref={academicDialogRef} aria-labelledby="academic-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeAcademicWriting(); } }} onCancel={closeAcademicWriting} onClose={() => academicDialogOpen && setAcademicDialogOpen(false)}>
        <div className="academic-dialog-content">
          <button className="dialog-close" type="button" onClick={closeAcademicWriting} aria-label="關閉學術研究成果">關閉 ×</button>
          <header className="academic-dialog-header">
            <p className="section-label">ACADEMIC WRITING</p>
            <h2 id="academic-dialog-title">學術研究</h2>
            <p>中國現代文學・郁達夫研究<br /><span>2005–2018</span></p>
          </header>
          <AcademicPaperList />
        </div>
      </dialog>
      <dialog className="academic-dialog scholarly-dialog" ref={scholarlyDialogRef} aria-labelledby="scholarly-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeScholarlyTranslations(); } }} onCancel={closeScholarlyTranslations} onClose={() => scholarlyDialogOpen && setScholarlyDialogOpen(false)}>
        <div className="academic-dialog-content">
          <button className="dialog-close" type="button" onClick={closeScholarlyTranslations} aria-label="關閉學術論文翻譯">關閉 ×</button>
          <header className="academic-dialog-header">
            <p className="section-label">SCHOLARLY TRANSLATION</p>
            <h2 id="scholarly-dialog-title">學術論文翻譯</h2>
            <p>日文學術論文 → 繁體中文<br /><span>中研院《中國文哲研究通訊》｜{scholarlyTranslations.length} 篇</span></p>
          </header>
          <ScholarlyTranslationList />
        </div>
      </dialog>
      <dialog className="academic-dialog magazine-dialog" ref={magazineDialogRef} aria-labelledby="magazine-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeMagazineWriting(); } }} onCancel={closeMagazineWriting} onClose={() => magazineDialogOpen && setMagazineDialogOpen(false)}>
        <div className="academic-dialog-content">
          <button className="dialog-close" type="button" onClick={closeMagazineWriting} aria-label="關閉雜誌小文">關閉 ×</button>
          <header className="academic-dialog-header">
            <p className="section-label">MAGAZINE WRITING</p>
            <h2 id="magazine-dialog-title">雜誌小文</h2>
            <p>人物・文化・歷史・地方・採訪</p>
          </header>
          <MagazineWritingList />
          <a className="magazine-profile-link" href={independentOpinionProfile.url} target="_blank" rel="noopener noreferrer">{independentOpinionProfile.label}</a>
        </div>
      </dialog>
      <dialog className="academic-dialog sugarpaw-dialog" ref={sugarPawDialogRef} aria-labelledby="sugarpaw-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeSugarPaw(); } }} onCancel={closeSugarPaw} onClose={() => sugarPawDialogOpen && setSugarPawDialogOpen(false)}>
        <div className="sugarpaw-dialog-content">
          <button className="dialog-close" type="button" onClick={closeSugarPaw} aria-label="關閉 SugarPaw 詳細內容">關閉 ×</button>
          <header className="sugarpaw-dialog-header"><p className="section-label">PRODUCT</p><h2 id="sugarpaw-dialog-title">SugarPaw</h2><h3>糖尿病貓長期照護工具</h3><p>SugarPaw 是從實際照護糖尿病貓的日常需求出發，把血糖、胰島素、飲食、體重與長期紀錄整理在同一個地方。除了健康資料，也保留共同生活的重要時間。</p></header>
          <div className="sugarpaw-screenshots">
            <article><figure><img src="/images/sugarpaw/home-summary.png" width="1179" height="2556" alt="SugarPaw 首頁，顯示貓咪摘要、血糖、體重與主要照護紀錄入口" /></figure><div><h3>日常照護摘要</h3><p>集中查看血糖、體重與主要照護紀錄入口，讓每天需要處理的資訊回到同一個地方。</p></div></article>
            <article><figure><img src="/images/sugarpaw/glucose-trend.png" width="1179" height="2556" loading="lazy" alt="SugarPaw 長期血糖趨勢畫面，顯示日期範圍、血糖摘要與趨勢圖" /></figure><div><h3>長期血糖趨勢</h3><p>把單次血糖紀錄整理成可選日期範圍的長期趨勢，方便閱讀一段時間內的變化。</p></div></article>
            <article><figure><img src="/images/sugarpaw/lifebook-nian.png" width="1179" height="2556" loading="lazy" alt="SugarPaw LifeBook 的 nian 書封，記錄來到身邊第 5372 天" /></figure><div><h3>LifeBook</h3><p>照護不只有數字。LifeBook 也保存與一隻貓共同生活的重要日子。</p></div></article>
          </div>
          <a className="sugarpaw-dialog-cta" href={sugarPawAppStoreUrl} target="_blank" rel="noopener noreferrer">下載 SugarPaw ↗</a>
        </div>
      </dialog>
      <footer className="footer"><p><strong>高彩雯</strong><span>Tsai-Wen Kao</span></p><p>台北<br />© 2026</p><a href="https://github.com/lookykao" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
export default App;
