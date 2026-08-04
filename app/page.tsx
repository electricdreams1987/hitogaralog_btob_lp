"use client";

import { useState } from "react";

const concerns = [
  "面接での印象は良かったのに、入社後の仕事への向き合い方にギャップがある",
  "履歴書や職務経歴書だけでは、本人の真面目さやコツコツ続ける力がわからない",
  "実務で使えるPCスキルやAI活用力がどこまであるのか、事前に確かめたい",
  "自社の風土にマッチし、安心して仕事を任せられる誠実な人と働きたい",
];

const reasons = [
  {
    no: "01",
    title: "やり抜く力・誠実性を\n行動データで可視化",
    text: "3ヶ月間の学習データ（課題提出率、継続日数、修正対応力など）を「ヒトガラスコア」として記録。本人の自己アピールではなく、客観的な行動ログに基づく誠実性を事前に把握できます。",
  },
  {
    no: "02",
    title: "実務に直結する\n実践スキルを習得済み",
    text: "Excel、Word、PowerPointの基本操作から、生成AIの活用、ビジネスマナーまで、実務ですぐに活かせるカリキュラムを履修。各コースの成績評価（S〜C評価）も確認可能です。",
  },
  {
    no: "03",
    title: "学習継続率91％を誇る\n環境で育まれた意欲",
    text: "途中で挫折してしまう人も多い中、学習継続率91％という高い完走率を誇るカリキュラムで学んでいます。最後までやり抜く習慣が身についた人材だから安心です。",
  },
];

const steps = [
  ["お問い合わせ・ご相談", "まずはお問い合わせフォームよりお気軽にご連絡ください"],
  ["状況ヒアリング", "求める人物像や必要なスキル、採用・組織における課題を丁寧にお伺いします"],
  ["人材・データのご提案", "ヒトガラレポートを添えて最適な人材やご活用方法をご案内します"],
  ["面談・選考", "候補者とオンラインまたは対面にて面談を行っていただきます"],
];

const faqs = [
  ["どのようなスキルの人材が登録していますか？", "Microsoft Office（Excel、Word、PowerPoint）をはじめ、ChatGPTなどの生成AI活用法、ビジネスマナーや資料作成スキルを身につけた人材が多数在籍しています。"],
  ["費用や契約の形態について教えてください。", "貴社の採用計画やご紹介条件、活用方法にあわせた個別プランをご案内しております。まずはお気軽にお問い合わせください。"],
  ["相談から実際の面談までどのくらいの期間がかかりますか？", "お問い合わせ内容のヒアリング後、条件に合う候補者のヒトガラレポートをご用意し、スムーズにご紹介が可能です。"],
];

const navLinks = [
  ["採用のお悩み", "#challenges"],
  ["選ばれる理由", "#reasons"],
  ["レポート", "#report"],
  ["ご利用の流れ", "#flow"],
  ["よくある質問", "#faq"],
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">→</span>;
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="ヒトガラログ for Business トップへ">
      <img className="logo-image" src="/hitogaralog_logo.svg" alt="ヒトガラログ" />
      <span className="business-label">for Business</span>
    </a>
  );
}

function Radar({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`radar ${compact ? "radar-compact" : ""}`} aria-label="ヒトガラスコアのレーダーチャート">
      <div className="radar-axis a1" /><div className="radar-axis a2" /><div className="radar-axis a3" />
      <div className="radar-grid g1" /><div className="radar-grid g2" /><div className="radar-grid g3" />
      <div className="radar-value" />
      <span className="rl1">継続力</span><span className="rl2">誠実性</span><span className="rl3">対応力</span><span className="rl4">主体性</span><span className="rl5">対話力</span><span className="rl6">レジリエンス</span>
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="メインメニュー">{navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <div className="header-actions">
            <a className="header-cta" href="#contact">お問い合わせ <Arrow /></a>
            <button className={`menu-toggle ${menuOpen ? "open" : ""}`} type="button" aria-label="メニューを開閉" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
          </div>
        </div>
        <nav className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-label="スマートフォンメニュー">{navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<span>→</span></a>)}<a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>お問い合わせ<span>→</span></a></nav>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> HUMANITY × DATA</p>
            <h1>これからの採用は<br /><em>「ヒトガラ」</em>から。</h1>
            <p className="hero-lead">履歴書や1回の面接では見抜けない、日々の勤勉性や誠実さ。<br className="desktop" />学習プロセスから得られた客観的な「行動データ」で、<br className="desktop" />本当に信頼できる人材と出会える新しいサービスです。</p>
            <div className="achievement"><span className="achievement-no">91<small>%</small></span><span><strong>学習継続率91％</strong><small>教育プログラムを修了・学習中の人材をご紹介</small></span></div>
            <a className="primary-btn" href="#contact">まずはお気軽にお問い合わせ <Arrow /></a>
          </div>
          <div className="hero-visual" aria-label="ヒトガラスコアと人物のイメージ">
            <div className="photo-frame"><img src="/hero-person.png" alt="明るいオフィスで前向きに仕事へ取り組むビジネスパーソン" /></div>
            <div className="score-card glass-card">
              <div className="card-heading"><span>ヒトガラスコア</span><strong>86<small>/100</small></strong></div>
              <Radar compact />
            </div>
            <div className="streak-card glass-card"><span className="streak-icon">✓</span><span><small>学習継続日数</small><strong>82日</strong></span></div>
            <div className="submit-card glass-card"><small>課題提出率</small><strong>96%</strong><div><i /></div></div>
          </div>
        </div>
        <div className="trust-strip"><span>BEHAVIOR DATA</span><span>LEARNING PROCESS</span><span>TRUSTED TALENT</span></div>
      </section>

      <section className="section concerns" id="challenges">
        <div className="container">
          <div className="section-head centered"><p className="section-kicker">CHALLENGES</p><h2>採用活動や組織づくりにおいて、<br />このような課題を感じていませんか？</h2></div>
          <div className="concern-grid">{concerns.map((item, i) => <article className="concern-card" key={item}><span className="check">✓</span><small>0{i + 1}</small><p>{item}</p></article>)}</div>
          <p className="section-note">これらはすべて、従来の紙の書類や短時間の面接だけでは<br className="desktop" /><strong>「人柄」や「姿勢」が見えにくい</strong>ことが原因です。</p>
        </div>
      </section>

      <section className="section reasons" id="reasons">
        <div className="container">
          <div className="section-head split-head"><div><p className="section-kicker">WHY HITOGARALOG</p><h2 className="reason-heading">「本当の姿」を、行動データから。</h2><p className="reason-description">ヒトガラログは、学習のプロセスを行動データとして蓄積することで、面接だけでは判断できない受講生の「本当の姿」をお伝えします。</p></div></div>
          <div className="reason-grid">{reasons.map((reason) => <article className="reason-card" key={reason.no}><span className="reason-no">{reason.no}</span><h3>{reason.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h3><p>{reason.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section report-section" id="report">
        <div className="container report-grid">
          <div className="report-showcase">
            <div className="report-paper">
              <div className="report-top"><Logo /><span>CONFIDENTIAL</span></div>
              <div className="profile-row"><div className="avatar">H</div><div><small>CANDIDATE 024</small><strong>ヒトガラレポート</strong></div><span className="grade">A</span></div>
              <div className="report-body"><Radar /><div className="report-stats"><div><small>学習継続率</small><strong>91%</strong></div><div><small>課題提出率</small><strong>96%</strong></div><div><small>修正完了率</small><strong>94%</strong></div></div></div>
              <div className="course-row"><span>Excel実務</span><b>S</b><span>生成AI活用</span><b>A</b><span>ビジネスマナー</span><b>A</b></div>
            </div>
            <span className="report-tag">SAMPLE REPORT</span>
          </div>
          <div className="report-copy"><p className="section-kicker">HITOGARA REPORT</p><h2>数字の向こうにある、<br />その人らしさまで。</h2><p className="report-intro">受講生一人ひとりの取り組み姿勢を分析・集計した「ヒトガラレポート」をご提示します。</p>
            <ul className="metric-list"><li><span>01</span><div><strong>ヒトガラスコア</strong><p>レジリエンス、誠実性、継続力、コミュニケーション力などの数値指標</p></div></li><li><span>02</span><div><strong>修了成績</strong><p>各コースの理解度と実績をS〜Cの4段階で評価</p></div></li><li><span>03</span><div><strong>行動ログデータ</strong><p>課題提出率、学習習慣、修正対応の丁寧さを記録</p></div></li></ul>
            <p className="report-summary">定量的なスキルと、定性的なお人柄の両面を数値化・可視化することで、自社に合うかどうかを多角的に判断できます。</p>
          </div>
        </div>
      </section>

      <section className="section flow" id="flow">
        <div className="container"><div className="section-head centered"><p className="section-kicker">HOW IT WORKS</p><h2>ご活用の流れ</h2><p>貴社の課題や状況に合わせて柔軟に対応いたします</p></div><div className="steps">{steps.map(([title, text], i) => <article className="step" key={title}><span className="step-label">STEP {String(i + 1).padStart(2, "0")}</span><div className="step-number">{i + 1}</div><h3>{title}</h3><p>{text}</p>{i < steps.length - 1 && <span className="step-arrow" aria-hidden="true">→</span>}</article>)}</div></div>
      </section>

      <section className="section faq" id="faq">
        <div className="container faq-grid"><div className="faq-title"><p className="section-kicker">FAQ</p><h2>よくあるご質問</h2><p>ご不明な点がございましたら、<br />お気軽にお問い合わせください。</p><a href="#contact">お問い合わせはこちら <Arrow /></a></div><div className="faq-list">{faqs.map(([q, a], i) => { const open = openFaq === i; return <article className={`faq-item ${open ? "open" : ""}`} key={q}><button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open}><span className="q-mark">Q</span><strong>{q}</strong><span className="toggle">{open ? "−" : "+"}</span></button><div className="answer-wrap"><div className="answer"><span className="a-mark">A</span><p>{a}</p></div></div></article>; })}</div></div>
      </section>

      <section className="closing" id="contact"><div className="closing-orb o1" /><div className="closing-orb o2" /><div className="container closing-inner"><p className="section-kicker light">CONTACT</p><h2>履歴書だけでは見えてこない、<br />候補者の「真の魅力」を見つけませんか？</h2><p>貴社の採用課題や求める人物像にあわせて、<br className="desktop" />個別に最適なご提案をいたします。</p><a className="closing-btn" href="mailto:contact@example.com">まずはお気軽にお問い合わせください <Arrow /></a><small>ご相談・お見積もりは無料です</small></div></section>

      <footer><div className="container footer-inner"><div className="footer-brand"><Logo /><p>人柄とデータで、採用の未来を変える。</p></div><nav className="footer-nav" aria-label="フッターメニュー">{navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="#contact">お問い合わせ</a></nav><small>© 2026 ヒトガラログ for Business</small></div></footer>
    </main>
  );
}
