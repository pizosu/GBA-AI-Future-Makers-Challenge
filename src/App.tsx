import { useEffect, useState } from "react";
import { audiences, functions, members, painPoints } from "./data";

const navItems = [["团队", "team"], ["项目", "project"], ["痛点", "pain"], ["创新", "innovation"], ["目标", "goals"]] as const;
const flow = ["注册", "填写资料", "AI推荐岗位", "查看补助", "投递职位"];

function Brand() {
  return <a className="brand" href="#top" aria-label="澳琴智聘就業平台首页"><span className="brand-logo"><img src="/assets/hero/competition-logo.png" width="1254" height="1254" alt="" /></span><span>澳琴智聘</span></a>;
}

function SectionHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return <div className="section-head reveal"><div><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{lead && <p className="section-lead">{lead}</p>}</div><div className="rule" aria-hidden="true" /></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <>
    <header className="topbar">
      <div className="shell topbar-inner">
        <Brand />
        <button className="nav-toggle" type="button" aria-label="打开导航" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="页内导航">
          {navItems.map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>

    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">MACAU × HENGQIN / EMPLOYMENT CONNECTION</div>
            <h1 id="hero-title">澳琴智聘<br />就業平台</h1>
            <p className="hero-phrase">让每一份能力，在澳琴被看见。</p>
            <p className="hero-positioning">连接澳琴机会，匹配更清晰的职业未来。</p>
            <div className="hero-meta"><span>团队<strong>韭菜煉金師</strong></span><span>项目定位<strong>AI 驱动人才就业服务</strong></span></div>
          </div>
          <figure className="hero-visual">
            <img src="/assets/hero/project-key-visual.jpg" width="1920" height="1080" alt="澳琴智聘项目主视觉，展示澳门与横琴人才连接、岗位匹配与政策服务界面" loading="eager" fetchPriority="high" />
            <figcaption>项目主视觉 · 澳门 × 横琴 AI Employment Platform</figcaption>
          </figure>
        </div>
      </section>

      <section className="team" id="team"><div className="shell"><SectionHeader eyebrow="团队成员" title="把不同的专业，接入同一条职业连接线。" />
        <div className="team-grid reveal">{members.map((member) => <article className={`member ${member.leader ? "leader" : ""}`} key={member.name}>
          {member.photo ? <img className="member-photo" src={member.photo} alt={member.name} /> : <div className="avatar-pending" aria-label="赵扬头像待补充">头像待补充</div>}
          {/* TODO: Replace 赵扬's marked avatar container when the source photo is supplied. */}
          <span className="role-chip">{member.role}</span><h3>{member.name}</h3><p>{member.intro}</p><div className="skills-pending">{member.skills?.length ? <div className="skill-list" aria-label={`${member.name}的技能标签`}>{member.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div> : "技能标签：待补充"}</div>
        </article>)}</div>
      </div></section>

      <section className="intro" aria-labelledby="intro-title"><div className="shell intro-grid reveal">
        <div className="intro-stamp"><p>项目名称</p><strong>澳琴智聘<br />就業平台</strong><p>Macau × Hengqin AI Employment Platform</p></div>
        <div><p className="eyebrow">项目介绍</p><h2 className="section-title" id="intro-title">从信息分散处，建立一处面向职业选择的智能入口。</h2>
          <p className="intro-text">澳琴智聘以人工智能为核心，通过人才画像、岗位匹配和政策导航，打通澳门居民通往横琴及大湾区就业发展的信息壁垒，打造澳门人才融入湾区发展的智能入口。</p>
          <div className="intro-facts"><div className="fact"><span>团队名称</span><strong>韭菜煉金師</strong></div><div className="fact"><span>Slogan</span><strong>AI赋能人才发展，智通澳门人才新机遇。</strong></div></div>
        </div>
      </div></section>

      <section className="project" id="project"><div className="shell"><SectionHeader eyebrow="我们做什么" title="职业规划、岗位匹配到政策服务的一站式智能就业解决方案。" lead="整合澳门与横琴岗位和政策、AI驱动的跨境职业规划+就业匹配+政策导航平台。" />
        <div className="function-list reveal">{functions.map(([label, content]) => <div className="function" key={label}><span className="function-key">{label}</span><p>{content}</p><span className="function-mark" aria-hidden="true" /></div>)}</div>
        <div className="process-copy process-only reveal"><h3>用户使用流程</h3><div className="steps">{flow.map((step) => <span key={step}>{step}</span>)}</div></div>
      </div></section>

      <section className="pain" id="pain"><div className="shell pain-layout"><div className="pain-intro reveal"><p className="eyebrow">痛点分析</p><h2 className="section-title">机会在扩展，连接仍然分散。</h2><p className="section-lead">澳门居民的职业选择已延伸至横琴及大湾区；平台希望回应其中的信息、匹配、政策和规划问题。</p></div>
        <div className="pain-entries reveal">{painPoints.map((item) => <article className="pain-entry" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          <aside className="current-gap"><h3>现有方案不足</h3><p>根据澳门劳工事务局及横琴粤澳深度合作区相关就业服务资料显示，澳门已建立基础就业服务体系，并持续通过琴澳就业专区及人才支持政策拓展居民跨境就业机会。但从现有服务模式来看，相关就业资源仍主要以岗位发布和政策信息展示为主，尚未形成面向澳门居民的综合性智能就业服务平台。一方面，澳门本地及横琴就业岗位信息分散于不同招聘渠道，求职者需要通过多个平台自行搜索，难以快速发现符合自身专业背景、技能特点及职业规划的岗位；另一方面，横琴就业补助、人才扶持及跨境便利措施主要由不同政府部门分别发布，政策信息分布较为分散，求职者往往需要自行理解申请条件和适用范围，缺少基于个人情况的智能化推荐与指导。此外，内地已有BOSS直聘、牛客等成熟招聘平台，在职位搜索、企业沟通和人才匹配方面形成较完善的服务模式，但其主要面向全国市场，未针对澳门居民的就业特点、跨境需求及政策环境进行优化。</p></aside>
        </div>
      </div></section>

      <section className="innovation" id="innovation"><div className="shell"><SectionHeader eyebrow="创新之处" title="不是多一个岗位入口，而是让资源、匹配和政策形成同一套服务。" />
        <div className="innovation-frame reveal"><div className="innovation-label"><span>INTELLIGENT EMPLOYMENT SERVICE</span><strong>职位资源整合<br />AI智能匹配<br />政策服务支持</strong></div><div className="innovation-copy"><p>本项目突破传统招聘平台仅提供岗位搜索与信息发布的局限，围绕澳门居民就业需求，构建“职位资源整合、AI智能匹配、政策服务支持”三位一体的智能就业服务体系。平台通过整合澳门本地及横琴企业招聘资源，建立统一就业信息入口，减少求职者在不同渠道间反复搜索的时间成本，实现人才与企业的直接连接。同时，平台构建横琴就业政策智能服务库，整合就业补助、人才支持及跨境就业相关信息，结合用户个人背景提供精准政策匹配与申请指引，降低政策理解与使用门槛。此外，平台利用AI人才画像与岗位分析技术，综合分析求职者的学历、专业、技能、工作经验及职业发展方向，实现个性化职位推荐，帮助澳门居民更高效地发现适合自身发展的就业机会。通过“AI+就业资源+政策服务”的融合模式，本项目旨在打造连接澳门人才、企业及大湾区发展机会的新型智能就业平台。</p></div></div>
      </div></section>

      <section className="audience"><div className="shell"><SectionHeader eyebrow="服务群体" title="服务个人，也服务两地人才流动的连接效率。" />
        <div className="audience-grid reveal">{audiences.map((item) => <article className="audience-card" key={item.title}><span className="cross">×</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div></section>

      <section className="goals" id="goals"><div className="shell"><p className="eyebrow reveal">参赛目标</p><h2 className="section-title reveal">把概念推进到可被验证的产品原型。</h2><p className="goals-intro reveal">希望通过参加澳门AI创新赛事，完成从概念设计到产品原型验证的转化，展示人工智能技术在就业服务领域的应用价值，并探索解决澳门居民就业信息分散、跨区域就业匹配不足等问题的创新方案。</p>
        <div className="goal-grid reveal"><article className="goal"><span className="goal-tag">SHORT TERM / 赛事期间</span><h3>短期目标</h3><p>完成“澳职通AI”智能就业服务平台的初步产品原型设计与开发，实现双地职位整合、AI岗位推荐、就业政策智能查询等核心功能展示，验证AI技术在人才匹配和就业服务场景中的应用可行性。同时，通过赛事评审、专家反馈及用户体验测试，进一步优化产品功能和服务模式，提升项目竞争力，争取获得赛事相关奖项及行业关注。</p></article><article className="goal"><span className="goal-tag">LONG TERM / 赛事之后</span><h3>长期愿景</h3><p>以赛事成果为基础，持续完善平台功能，扩大澳门及横琴就业资源覆盖范围，探索与政府、高校、企业及人才服务机构合作，推动平台从创新原型向实际应用转化。未来希望打造面向澳门居民的智能职业发展服务平台，促进人才与就业机会精准连接，并为澳门融入粤港澳大湾区人才发展体系提供数字化支持。</p></article></div>
      </div></section>
    </main>

    <footer className="footer"><div className="shell"><div className="footer-grid"><div><Brand /><p>连接澳门本地就业机会与横琴、大湾区发展机遇，为居民提供从职业规划、岗位匹配到政策服务的一站式智能就业解决方案。</p></div></div><div className="footer-line">TEAM JIUCAI ALCHEMIST · MACAU × HENGQIN AI EMPLOYMENT PLATFORM</div></div></footer>
  </>;
}

export default App;
