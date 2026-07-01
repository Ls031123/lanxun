/**
 * 湖北兰荀 - 统一页面路由与导航
 * 所有页面切换逻辑集中在此文件，供全站复用
 *
 * 修改下方 SITE_CONFIG 即可更新全站文案、图片、联系方式
 */
const SITE_CONFIG = {
  name: 'hubeilanxun.com',
  slogan: '专业 · 创新 · 值得信赖',
  siteUrl: 'https://hubeilanxun.com',

  contact: {
    address: '湖北省武汉市洪山区某某路 888 号',
    phone: '027-8888-8888',
    email: 'contact@hubeilanxun.com',
    hours: '周一至周五 9:00 - 18:00',
  },

  // 轮播图：将 image 改为你的图片路径（建议放在 images/ 目录）
  // 图片未上传时会自动显示占位图
  carousel: [
    {
      image: 'images/banner1.jpg',
      fallback: 'https://picsum.photos/seed/lanxun1/1920/600',
      alt: '湖北兰荀 - 企业形象',
      title: '湖北兰荀',
      titleTag: 'h1',
      subtitle: '专业引领未来，创新成就价值',
      link: { route: 'about', text: '了解更多' },
    },
    {
      image: 'images/banner2.jpg',
      fallback: 'https://picsum.photos/seed/lanxun2/1920/600',
      alt: '优质产品与服务',
      title: '优质产品与服务',
      titleTag: 'h2',
      subtitle: '以客户需求为导向，提供全方位解决方案',
      link: { route: 'services', text: '查看服务' },
    },
    {
      image: 'images/banner3.jpg',
      fallback: 'https://picsum.photos/seed/lanxun3/1920/600',
      alt: '携手共创辉煌',
      title: '携手共创辉煌',
      titleTag: 'h2',
      subtitle: '与合作伙伴一起成长，共创美好未来',
      link: { route: 'contact', text: '联系我们' },
    },
  ],

  stats: [
    { value: 10, suffix: '+', label: '年行业经验' },
    { value: 500, suffix: '+', label: '服务客户' },
    { value: 50, suffix: '+', label: '专业团队' },
    { value: 98, suffix: '%', label: '客户满意度' },
  ],

  partners: [
    { name: '华中科技', abbr: '华科' },
    { name: '长江实业', abbr: '长江' },
    { name: '楚天集团', abbr: '楚天' },
    { name: '光谷创新', abbr: '光谷' },
    { name: '荆楚物流', abbr: '荆楚' },
    { name: '汉江能源', abbr: '汉江' },
  ],

  news: [
    { date: '2026-07-03', title: '湖北兰荀荣获行业创新奖', summary: '公司在年度行业评选中凭借卓越的创新能力获得认可，这是对公司持续创新努力的肯定。' },
    { date: '2026-06-15', title: '新产品线正式发布', summary: '经过一年研发，公司全新产品系列正式面向市场推出，将为用户带来更优质的体验。' },
    { date: '2026-05-28', title: '与多家知名企业达成战略合作', summary: '进一步拓展业务版图，携手合作伙伴共创价值，实现资源共享与优势互补。' },
    { date: '2026-04-10', title: '公司参加行业博览会', summary: '湖北兰荀亮相年度行业博览会，展示最新产品与技术成果，获得广泛关注。' },
    { date: '2026-03-20', title: '2026年度工作会议顺利召开', summary: '总结过去一年的成绩，部署新一年的工作规划，全体员工凝聚共识、砥砺前行。' },
    { date: '2026-02-08', title: '春节慰问活动温暖人心', summary: '公司组织开展春节慰问活动，向一线员工及合作伙伴送上新春祝福与关怀。' },
  ],
};

const Router = (() => {
  const routes = {
    home: {
      title: '首页',
      path: '/',
      render: renderHomePage,
      metaDescription: '湖北兰荀官方网站，提供企业介绍、服务方案、新闻动态与联系方式。',
    },
    about: {
      title: '关于我们',
      path: '/about',
      render: renderAboutPage,
      metaDescription: '了解湖北兰荀企业实力、发展历程与核心价值观，展示公司愿景与服务承诺。',
    },
    services: {
      title: '产品服务',
      path: '/services',
      render: renderServicesPage,
      metaDescription: '湖北兰荀提供产品供应、技术咨询、项目合作与定制开发等全方位服务。',
    },
    news: {
      title: '新闻动态',
      path: '/news',
      render: renderNewsPage,
      metaDescription: '查看湖北兰荀最新新闻动态，了解公司活动、产品发布与行业合作。',
    },
    contact: {
      title: '联系我们',
      path: '/contact',
      render: renderContactPage,
      metaDescription: '联系湖北兰荀，获取商务合作、咨询服务与技术支持信息。',
    },
  };

  let currentRoute = 'home';
  let isFirstLoad = true;

  const navItems = Object.entries(routes).map(([key, route]) => ({
    key,
    title: route.title,
    path: route.path,
  }));

  function getRouteFromPath() {
    const path = window.location.pathname || '/';
    const entry = Object.entries(routes).find(([, r]) => r.path === path);
    return entry ? entry[0] : null;
  }

  function navigate(routeKey, pushState = true) {
    if (!routes[routeKey]) routeKey = 'home';
    currentRoute = routeKey;
    const route = routes[routeKey];
    const app = document.getElementById('app');

    if (pushState) {
      window.history.pushState(null, '', route.path);
    }

    document.title = `${route.title} - ${SITE_CONFIG.name}`;
    updatePageMeta(route);
    updateActiveNav(routeKey);

    if (app) {
      const renderPage = () => {
        const first = isFirstLoad;
        route.render();
        if (!first) {
          app.classList.remove('page-leaving');
          app.classList.add('page-entering');
          requestAnimationFrame(() => app.classList.remove('page-entering'));
        }
        isFirstLoad = false;
        window.scrollTo({ top: 0, behavior: first ? 'auto' : 'smooth' });
      };

      if (isFirstLoad) {
        renderPage();
      } else {
        app.classList.add('page-leaving');
        setTimeout(renderPage, 180);
      }
    } else {
      route.render();
    }
  }

  function updateActiveNav(routeKey) {
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === routeKey);
    });
  }

  function updatePageMeta(route) {
    const description = route.metaDescription || SITE_CONFIG.slogan;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;

    let metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (metaOgTitle) metaOgTitle.content = document.title;

    let metaOgDescription = document.querySelector('meta[property="og:description"]');
    if (metaOgDescription) metaOgDescription.content = description;

    let metaOgUrl = document.querySelector('meta[property="og:url"]');
    if (metaOgUrl) metaOgUrl.content = SITE_CONFIG.siteUrl + route.path;

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) linkCanonical.href = SITE_CONFIG.siteUrl + route.path;
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    header.innerHTML = `
      <div class="header-inner container">
        <a href="#/" class="logo" data-nav-link="home">
          <span class="logo-icon">兰</span>
          <span class="logo-text">${SITE_CONFIG.name}</span>
        </a>
        <button class="nav-toggle" id="nav-toggle" aria-label="打开菜单">
          <span></span><span></span><span></span>
        </button>
        <nav class="main-nav" id="main-nav">
          ${navItems
            .map(
              (item) =>
                `<a href="#${item.path}" class="nav-link" data-nav="${item.key}" data-nav-link="${item.key}">${item.title}</a>`
            )
            .join('')}
        </nav>
      </div>
    `;

    header.querySelectorAll('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const key = link.dataset.navLink;
        navigate(key);
        closeMobileNav();
      });
    });

    document.getElementById('nav-toggle')?.addEventListener('click', toggleMobileNav);
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">${SITE_CONFIG.name}</div>
          <p class="footer-desc">${SITE_CONFIG.slogan}</p>
        </div>
        <div class="footer-links">
          <h4>快速导航</h4>
          ${navItems
            .map(
              (item) =>
                `<a href="#${item.path}" data-nav-link="${item.key}">${item.title}</a>`
            )
            .join('')}
        </div>
        <div class="footer-contact">
          <h4>联系方式</h4>
          <p>地址：${SITE_CONFIG.contact.address}</p>
          <p>电话：${SITE_CONFIG.contact.phone}</p>
          <p>邮箱：${SITE_CONFIG.contact.email}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; ${new Date().getFullYear()} ${SITE_CONFIG.name} 版权所有</p>
        </div>
      </div>
    `;

    footer.querySelectorAll('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(link.dataset.navLink);
      });
    });
  }

  function toggleMobileNav() {
    document.getElementById('main-nav')?.classList.toggle('open');
    document.getElementById('nav-toggle')?.classList.toggle('active');
  }

  function closeMobileNav() {
    document.getElementById('main-nav')?.classList.remove('open');
    document.getElementById('nav-toggle')?.classList.remove('active');
  }

  /* ========== 页面渲染函数 ========== */

  function imgWithFallback(src, fallback, alt) {
    return `<img src="${src}" alt="${alt}" onerror="if(this.src!=='${fallback}')this.src='${fallback}'">`;
  }

  function renderCarouselHTML() {
    return SITE_CONFIG.carousel
      .map(
        (slide, i) => `
          <div class="carousel-slide${i === 0 ? ' active' : ''}" data-index="${i}">
            ${imgWithFallback(slide.image, slide.fallback, slide.alt)}
            <div class="slide-caption">
              <${slide.titleTag}>${slide.title}</${slide.titleTag}>
              <p>${slide.subtitle}</p>
              <a href="${slide.link.route === 'home' ? '/' : '/' + slide.link.route}" class="btn btn-primary" data-nav-link="${slide.link.route}">${slide.link.text}</a>
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderHomePage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="hero-carousel" id="hero-carousel">
        <div class="carousel-track">
          ${renderCarouselHTML()}
        </div>
        <button class="carousel-btn prev" aria-label="上一张">&#10094;</button>
        <button class="carousel-btn next" aria-label="下一张">&#10095;</button>
        <div class="carousel-dots"></div>
      </section>

      <section class="section intro-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">关于我们</span>
            <h2>${SITE_CONFIG.name} · 公司简介</h2>
            <p class="section-desc">扎根湖北，服务全国，致力于成为行业领先的综合性企业</p>
          </div>
          <div class="intro-grid">
            <div class="intro-card">
              <div class="intro-icon">🏢</div>
              <h3>企业实力</h3>
              <p>多年行业深耕，拥有专业团队与完善的管理体系，为客户提供可靠保障。</p>
            </div>
            <div class="intro-card">
              <div class="intro-icon">💡</div>
              <h3>创新驱动</h3>
              <p>持续投入研发，以技术创新驱动业务增长，保持行业竞争优势。</p>
            </div>
            <div class="intro-card">
              <div class="intro-icon">🤝</div>
              <h3>客户至上</h3>
              <p>以客户需求为核心，提供个性化、专业化的服务，赢得广泛信赖。</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section stats-section">
        <div class="container stats-grid">
          ${SITE_CONFIG.stats
            .map(
              (s) => `
            <div class="stat-item">
              <span class="stat-number" data-target="${s.value}">0</span><span class="stat-suffix">${s.suffix}</span>
              <span class="stat-label">${s.label}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <section class="section partners-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">合作伙伴</span>
            <h2>携手共进</h2>
            <p class="section-desc">与众多优质企业建立长期稳定的合作关系</p>
          </div>
          <div class="partners-grid">
            ${SITE_CONFIG.partners
              .map((p) => `<div class="partner-item"><span>${p.abbr}</span><small>${p.name}</small></div>`)
              .join('')}
          </div>
        </div>
      </section>

      <section class="section news-preview-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">最新动态</span>
            <h2>新闻资讯</h2>
          </div>
          <div class="news-preview-grid">
            ${SITE_CONFIG.news
              .slice(0, 3)
              .map((item) => {
                const [y, m, d] = item.date.split('-');
                return `
              <article class="news-card">
                <div class="news-date"><span>${d}</span><small>${y}-${m}</small></div>
                <h3>${item.title}</h3>
                <p>${item.summary.slice(0, 40)}...</p>
                <a href="#/news" class="read-more" data-nav-link="news">阅读更多 →</a>
              </article>
            `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <section class="section cta-section">
        <div class="container cta-inner">
          <h2>期待与您合作</h2>
          <p>无论您是寻求合作还是了解更多信息，我们都欢迎您的联系</p>
          <a href="#/contact" class="btn btn-light" data-nav-link="contact">立即咨询</a>
        </div>
      </section>
    `;

    bindNavLinks(app);
    initCarousel();
    animateStats();
    initScrollReveal(app);
  }

  function renderAboutPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <h1>关于我们</h1>
          <p>了解湖北兰荀的故事与愿景</p>
        </div>
      </section>

      <section class="section">
        <div class="container about-content">
          <div class="about-text">
            <span class="section-tag">公司简介</span>
            <h2>湖北兰荀</h2>
            <p>湖北兰荀是一家扎根于湖北、面向全国的综合性企业。自成立以来，我们始终秉承"专业、创新、诚信、共赢"的核心价值观，致力于为客户提供优质的产品与服务。</p>
            <p>公司拥有一支经验丰富、技术精湛的专业团队，在多个领域积累了丰富的项目经验。我们注重技术创新与品质管理，不断追求卓越，赢得了广大客户的信赖与好评。</p>
            <p>面向未来，湖北兰荀将继续深耕主业，拓展新领域，与合作伙伴携手共进，为社会创造更大价值。</p>
          </div>
          <div class="about-image">
            ${imgWithFallback('images/about.jpg', 'https://picsum.photos/seed/lanxun-about/600/400', '公司办公环境')}
          </div>
        </div>
      </section>

      <section class="section values-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">企业文化</span>
            <h2>核心价值观</h2>
          </div>
          <div class="values-grid">
            <div class="value-card">
              <h3>专业</h3>
              <p>以专业的态度和技能，为客户提供最优质的服务</p>
            </div>
            <div class="value-card">
              <h3>创新</h3>
              <p>持续创新，拥抱变化，引领行业发展</p>
            </div>
            <div class="value-card">
              <h3>诚信</h3>
              <p>诚实守信，言行一致，建立长久信任关系</p>
            </div>
            <div class="value-card">
              <h3>共赢</h3>
              <p>与员工、客户、合作伙伴共同成长，实现多方共赢</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section timeline-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">发展历程</span>
            <h2>里程碑</h2>
          </div>
          <div class="timeline">
            <div class="timeline-item">
              <span class="timeline-year">2015</span>
              <div class="timeline-content"><h4>公司成立</h4><p>湖北兰荀正式成立，开启创业征程</p></div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">2018</span>
              <div class="timeline-content"><h4>业务拓展</h4><p>业务范围扩展至全国多个省市</p></div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">2021</span>
              <div class="timeline-content"><h4>技术升级</h4><p>完成核心技术升级，获得多项专利</p></div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">2024</span>
              <div class="timeline-content"><h4>战略升级</h4><p>启动新一轮战略升级，布局新兴领域</p></div>
            </div>
          </div>
        </div>
      </section>
    `;
    bindNavLinks(app);
    initScrollReveal(app);
  }

  function renderServicesPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <h1>产品服务</h1>
          <p>全方位解决方案，满足您的多样化需求</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="services-grid">
            <div class="service-card">
              <div class="service-icon">📦</div>
              <h3>产品供应</h3>
              <p>提供高品质产品，涵盖多个品类，满足企业采购与个人消费需求，确保货源稳定、品质可靠。</p>
              <ul>
                <li>品类齐全，一站式采购</li>
                <li>严格质检，品质保障</li>
                <li>灵活配送，准时送达</li>
              </ul>
            </div>
            <div class="service-card">
              <div class="service-icon">🔧</div>
              <h3>技术咨询</h3>
              <p>专业团队提供技术咨询与方案设计，帮助客户解决实际问题，提升运营效率。</p>
              <ul>
                <li>需求分析与方案定制</li>
                <li>技术评估与优化建议</li>
                <li>全程跟踪与售后支持</li>
              </ul>
            </div>
            <div class="service-card">
              <div class="service-icon">🏗️</div>
              <h3>项目合作</h3>
              <p>承接各类项目合作，从规划到实施全程把控，确保项目高质量交付。</p>
              <ul>
                <li>项目规划与管理</li>
                <li>资源整合与协调</li>
                <li>质量监控与验收</li>
              </ul>
            </div>
            <div class="service-card">
              <div class="service-icon">🌐</div>
              <h3>定制开发</h3>
              <p>根据客户独特需求，提供个性化定制开发服务，打造专属解决方案。</p>
              <ul>
                <li>需求调研与原型设计</li>
                <li>敏捷开发与迭代</li>
                <li>部署上线与运维</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section process-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">服务流程</span>
            <h2>合作流程</h2>
          </div>
          <div class="process-steps">
            <div class="process-step"><span class="step-num">01</span><h4>需求沟通</h4><p>深入了解客户需求</p></div>
            <div class="process-arrow">→</div>
            <div class="process-step"><span class="step-num">02</span><h4>方案制定</h4><p>量身定制解决方案</p></div>
            <div class="process-arrow">→</div>
            <div class="process-step"><span class="step-num">03</span><h4>签约实施</h4><p>高效执行项目计划</p></div>
            <div class="process-arrow">→</div>
            <div class="process-step"><span class="step-num">04</span><h4>验收交付</h4><p>确保质量满意交付</p></div>
            <div class="process-arrow">→</div>
            <div class="process-step"><span class="step-num">05</span><h4>持续服务</h4><p>长期售后与支持</p></div>
          </div>
        </div>
      </section>
    `;
    bindNavLinks(app);
    initScrollReveal(app);
  }

  function renderNewsPage() {
    const app = document.getElementById('app');

    app.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <h1>新闻动态</h1>
          <p>了解湖北兰荀最新资讯</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="news-list">
            ${SITE_CONFIG.news
              .map(
                (item) => `
              <article class="news-list-item reveal">
                <time datetime="${item.date}">${item.date}</time>
                <div class="news-list-body">
                  <h3>${item.title}</h3>
                  <p>${item.summary}</p>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
    bindNavLinks(app);
    initScrollReveal(app);
  }

  function renderContactPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <h1>联系我们</h1>
          <p>我们期待听到您的声音</p>
        </div>
      </section>

      <section class="section">
        <div class="container contact-grid">
          <div class="contact-info">
            <h2>联系方式</h2>
            <div class="contact-item">
              <span class="contact-icon">📍</span>
              <div>
                <strong>公司地址</strong>
                <p>${SITE_CONFIG.contact.address}</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📞</span>
              <div>
                <strong>联系电话</strong>
                <p>${SITE_CONFIG.contact.phone}</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">✉️</span>
              <div>
                <strong>电子邮箱</strong>
                <p>${SITE_CONFIG.contact.email}</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">🕐</span>
              <div>
                <strong>工作时间</strong>
                <p>${SITE_CONFIG.contact.hours}</p>
              </div>
            </div>
          </div>

          <form class="contact-form" id="contact-form">
            <h2>在线留言</h2>
            <div class="form-group">
              <label for="name">姓名</label>
              <input type="text" id="name" name="name" placeholder="请输入您的姓名" required>
            </div>
            <div class="form-group">
              <label for="phone">电话</label>
              <input type="tel" id="phone" name="phone" placeholder="请输入您的联系电话" required>
            </div>
            <div class="form-group">
              <label for="email">邮箱</label>
              <input type="email" id="email" name="email" placeholder="请输入您的邮箱">
            </div>
            <div class="form-group">
              <label for="message">留言内容</label>
              <textarea id="message" name="message" rows="5" placeholder="请输入您的留言" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">提交留言</button>
          </form>
        </div>
      </section>

      <section class="map-section">
        <div class="map-placeholder">
          ${imgWithFallback('images/map.jpg', 'https://picsum.photos/seed/lanxun-map/1920/400', '公司位置地图')}
          <div class="map-overlay">地图区域（可替换为真实地图嵌入代码）</div>
        </div>
      </section>
    `;

    bindNavLinks(app);
    initScrollReveal(app);
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('感谢您的留言！我们会尽快与您联系。');
      e.target.reset();
    });
  }

  function renderNotFoundPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <h1>404</h1>
          <p>抱歉，您访问的页面不存在</p>
        </div>
      </section>
      <section class="section not-found-section">
        <div class="container" style="text-align:center">
          <p style="color:var(--color-text-light);margin-bottom:24px">请检查链接是否正确，或返回首页继续浏览</p>
          <a href="#/" class="btn btn-primary" data-nav-link="home">返回首页</a>
        </div>
      </section>
    `;
    document.title = `页面未找到 - ${SITE_CONFIG.name}`;
    bindNavLinks(app);
  }

  /* ========== 辅助函数 ========== */

  function bindNavLinks(container) {
    container.querySelectorAll('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(link.dataset.navLink);
        closeMobileNav();
      });
    });
  }

  let carouselTimer = null;

  function initCarousel() {
    const carousel = document.getElementById('hero-carousel');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    let current = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = i === 0 ? 'dot active' : 'dot';
      dot.setAttribute('aria-label', `第 ${i + 1} 张`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    carousel.querySelector('.prev')?.addEventListener('click', () => goTo(current - 1));
    carousel.querySelector('.next')?.addEventListener('click', () => goTo(current + 1));

    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => goTo(current + 1), 5000);

    carousel.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    carousel.addEventListener('mouseleave', () => {
      carouselTimer = setInterval(() => goTo(current + 1), 5000);
    });
  }

  function animateStats() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current;
          }, 20);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  function initScrollReveal(container) {
    const targets = container.querySelectorAll('.reveal, .intro-card, .service-card, .value-card, .news-card, .partner-item');
    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 6) * 0.08}s`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function init() {
    renderHeader();
    renderFooter();
    window.addEventListener('popstate', () => {
      const routeKey = getRouteFromPath();
      if (routeKey) {
        navigate(routeKey, false);
      } else {
        renderNotFoundPage();
      }
    });

    const routeKey = getRouteFromPath();
    if (routeKey) {
      navigate(routeKey, false);
    } else {
      renderNotFoundPage();
    }
  }

  return { init, navigate, routes };
})();
