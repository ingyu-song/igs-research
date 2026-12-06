/* ===========================================================
   IGS Research (IGS Partners Research Division) — i18n.js
   Trilingual KO / EN / ZH toggle with shared localStorage key.
   =========================================================== */
(function () {
  'use strict';

  var T = {
    ko: {
      'parent.back':      '← IGS Partners',
      'brand.division':   'IGS Partners 리서치 부문 · 서울 · 싱가포르',
      'bio.kicker':       'IGS PARTNERS · RESEARCH DIVISION',
      'bio.name':         '송인규 (In Gyu Song)',
      'bio.role':         'Founder & Managing Partner · IGS Partners',
      'bio.desc':         '한국 및 APAC 프라이빗 에쿼티(PE), M&A, 에쿼티 리서치와 밸류에이션 모델을 기록하는 IGS Partners 산하 리서치 아카이브입니다.',
      'bio.cred1':        'IMM인베스트먼트 싱가포르 (Investment Intern)',
      'bio.cred2':        'SPX Capital (Long/Short Equity)',
      'bio.cred3':        'Maybank Securities (S&T) · 우아한청년들 (BD)',
      'bio.cred4':        'NUS Business School (Finance) · CFA Level II · NUS CFA Club 회장 · NUSPEC BD 디렉터',
      'bio.ctaFund':      'IGS Partners 펀드 보기 →',
      'bio.stat1Lbl':     '포트폴리오 모델',
      'bio.stat2Lbl':     '심층 리서치 리포트',
      'bio.stat3Lbl':     '한국 PE/M&A 아카이브',
      'tab.portfolio':    '포트폴리오 & 모델',
      'tab.sector':       '심층 리포트',
      'tab.dealnews':     '딜 뉴스',
      'portfolio.label':  'Selected Works · PDF & Excel',
      'portfolio.title':  '리서치 포트폴리오',
      'portfolio.desc':   '케이스 컴피티션, 학회, 실무에서 수행한 밸류에이션 모델과 투자 리포트입니다. PDF는 브라우저에서 바로 열람하고 Excel 모델은 다운로드할 수 있습니다.',
      'portfolio.empty':  '아직 업로드된 항목이 없습니다.',
      'btn.preview':      '미리보기',
      'btn.download':     '다운로드',
      'btn.readReport':   '리포트 읽기 →',
      'dealnews.label':   'Auto-archived · Korea PE / M&A',
      'dealnews.title':   '한국 PE / M&A 딜 뉴스',
      'dealnews.desc':    '한국 사모펀드(PE), 경영권 인수, 엑싯, 블록딜 기사를 매일 자동 수집·그룹화한 딜 아카이브입니다.',
      'chip.all':         '전체',
      'chip.acq':         '인수',
      'chip.exit':        '엑싯',
      'chip.lbo':         'LBO',
      'chip.sec':         '세컨더리',
      'chip.block':       '블록딜',
      'chip.strategic':   '전략적M&A',
      'sector.label':     'Deep-Dive Primers & Deal Memos',
      'sector.title':     '심층 리서치 리포트',
      'sector.desc':      '한국·글로벌 PE 딜 분석 및 산업 구조 프라이머 리포트입니다. 각 카드를 클릭하면 전체 리포트를 확인할 수 있습니다.',
      'sector.empty':     '리포트가 아직 없습니다.',
      'meta.date':        '보고서 일자',
      'meta.dealsize':    '딜 / 시장 규모',
      'meta.opinion':     '투자 의견',
      'meta.sector':      '섹터',
      'nav.back':         'IGS Research',
      'preview.back':     '← IGS Research로 돌아가기',
      'preview.title':    '문서 미리보기',
      'preview.fallback': 'PDF가 표시되지 않는 경우 다운로드 버튼을 이용해 주십시오.',
      'footer.note':      'IGS Partners 산하 퍼블릭 리서치 아카이브 · 정보 제공 목적이며 투자 권유가 아닙니다',
      'disclaimer':       '본 리서치는 공개된 뉴스 및 시장 정보를 기반으로 작성된 정보 제공 목적의 자료이며, 투자 권유 또는 법적 조언이 아닙니다. 수록된 수치 및 분석은 추정치를 포함하며 실제와 다를 수 있습니다. IGS Partners / IGS Research는 본 자료의 활용으로 인한 결과에 대해 책임을 지지 않습니다.'
    },
    en: {
      'parent.back':      '← IGS Partners',
      'brand.division':   'Research Division of IGS Partners · Seoul · Singapore',
      'bio.kicker':       'IGS PARTNERS · RESEARCH DIVISION',
      'bio.name':         'In Gyu (Andy) Song',
      'bio.role':         'Founder & Managing Partner · IGS Partners',
      'bio.desc':         'Public research archive of IGS Partners covering Korea & APAC private equity, M&A deal analysis, equity research, and financial models.',
      'bio.cred1':        'IMM Investment Singapore (Investment Intern)',
      'bio.cred2':        'SPX Capital (Long/Short Equity)',
      'bio.cred3':        'Maybank Securities (S&T) · Woowa Youths (BD)',
      'bio.cred4':        'NUS Business School (Finance) · CFA Level II · President, NUS CFA Club · BD Director, NUSPEC',
      'bio.ctaFund':      'Open IGS Partners Fund →',
      'bio.stat1Lbl':     'Portfolio Models',
      'bio.stat2Lbl':     'Deep-Dive Reports',
      'bio.stat3Lbl':     'Korea PE Deal Archive',
      'tab.portfolio':    'Portfolio & Models',
      'tab.sector':       'Deep-Dive Reports',
      'tab.dealnews':     'Deal News',
      'portfolio.label':  'Selected Works · PDF & Excel',
      'portfolio.title':  'Research Portfolio',
      'portfolio.desc':   'Investment memos and financial models from pitch competitions, clubs, and prior roles. Preview PDFs in-browser or download full Excel models.',
      'portfolio.empty':  'No items uploaded yet.',
      'btn.preview':      'Preview',
      'btn.download':     'Download',
      'btn.readReport':   'Read Report →',
      'dealnews.label':   'Auto-archived · Korea PE / M&A',
      'dealnews.title':   'Korea PE / M&A Deal News',
      'dealnews.desc':    'Automated daily tracker aggregating and grouping Korean private equity buyouts, exits, secondary trades, and block deals.',
      'chip.all':         'All',
      'chip.acq':         'Acquisition',
      'chip.exit':        'Exit',
      'chip.lbo':         'LBO',
      'chip.sec':         'Secondary',
      'chip.block':       'Block Deal',
      'chip.strategic':   'Strategic M&A',
      'sector.label':     'Deep-Dive Primers & Deal Memos',
      'sector.title':     'Research Reports',
      'sector.desc':      'Long-form Korean PE deal memos and global industry primers formatted to IGS Partners institutional standards.',
      'sector.empty':     'No reports yet.',
      'meta.date':        'Report Date',
      'meta.dealsize':    'Deal / Market Size',
      'meta.opinion':     'Opinion',
      'meta.sector':      'Sector',
      'nav.back':         'IGS Research',
      'preview.back':     '← Back to IGS Research',
      'preview.title':    'Document Preview',
      'preview.fallback': 'If the PDF does not render inline, use the Download button above.',
      'footer.note':      'Public Research Division of IGS Partners · Informational only, not investment advice',
      'disclaimer':       'This research is prepared solely for informational purposes based on publicly available news and market data, and does not constitute investment advice or legal counsel. Figures and analysis include estimates and may differ from actual results. IGS Partners / IGS Research accepts no liability for outcomes arising from use of this material.'
    },
    zh: {
      'parent.back':      '← IGS Partners',
      'brand.division':   'IGS Partners 研究部 · 首尔 · 新加坡',
      'bio.kicker':       'IGS PARTNERS · 研究部',
      'bio.name':         '宋仁逵 (In Gyu Song)',
      'bio.role':         '创始管理合伙人 · IGS Partners',
      'bio.desc':         'IGS Partners 旗下公开投研档案库，聚焦韩国与亚太私募股权(PE)、并购交易复盘、股票深度研究及财务估值模型。',
      'bio.cred1':        'IMM Investment 新加坡 (投资实习)',
      'bio.cred2':        'SPX Capital (多空股票策略)',
      'bio.cred3':        '马来亚银行证券 Maybank (S&T) · Woowa Youths (BD)',
      'bio.cred4':        '新加坡国立大学商学院 (金融) · CFA 二级 · NUS CFA 社团主席 · NUSPEC BD 总监',
      'bio.ctaFund':      '进入 IGS Partners 基金 →',
      'bio.stat1Lbl':     '投研模型项目',
      'bio.stat2Lbl':     '深度行业报告',
      'bio.stat3Lbl':     '韩国并购新闻库',
      'tab.portfolio':    '投研作品与模型',
      'tab.sector':       '深度报告',
      'tab.dealnews':     '并购资讯',
      'portfolio.label':  '精选作品 · PDF 与 Excel',
      'portfolio.title':  '投研作品集',
      'portfolio.desc':   '收录在投资大赛、投研社团及过往实习中完成的估值模型与备忘录。PDF 支持浏览器直接预览，Excel 模型可直接下载。',
      'portfolio.empty':  '暂无上传项目。',
      'btn.preview':      '在线预览',
      'btn.download':     '下载文件',
      'btn.readReport':   '阅读全文 →',
      'dealnews.label':   '自动归档 · 韩国 PE / M&A',
      'dealnews.title':   '韩国 PE / 并购资讯',
      'dealnews.desc':    '每日自动抓取并按标的归类的韩国私募股权控股收购、退出、老股转让与大宗交易资讯。',
      'chip.all':         '全部',
      'chip.acq':         '收购',
      'chip.exit':        '退出',
      'chip.lbo':         'LBO',
      'chip.sec':         '二级转让',
      'chip.block':       '大宗交易',
      'chip.strategic':   '战略并购',
      'sector.label':     '深度行业框架与并购备忘录',
      'sector.title':     '深度研究报告',
      'sector.desc':      '按照 IGS Partners 机构研究规范整理的韩国 PE 交易备忘录及全球细分行业深度框架。',
      'sector.empty':     '暂无报告。',
      'meta.date':        '报告日期',
      'meta.dealsize':    '交易 / 市场规模',
      'meta.opinion':     '投资观点',
      'meta.sector':      '所属赛道',
      'nav.back':         'IGS Research',
      'preview.back':     '← 返回 IGS Research',
      'preview.title':    '文档在线预览',
      'preview.fallback': '若浏览器未能直接渲染 PDF，请点击右上角下载按钮查看。',
      'footer.note':      'IGS Partners 旗下公开投研档案库 · 仅供参考，不构成任何投资建议',
      'disclaimer':       '本研究报告基于公开新闻及市场信息整理，仅供信息参考，不构成任何投资建议或法律意见。文中数据与分析包含估算成分，可能与实际情况存在差异。IGS Partners / IGS Research 对使用本资料产生的任何后果不承担责任。'
    }
  };

  function applyLang(lang) {
    if (!T[lang]) lang = 'ko';
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var text = T[lang][key];
      if (text !== undefined) el.textContent = text;
    });

    document.querySelectorAll('[data-ko]').forEach(function (el) {
      var text = el.getAttribute('data-' + lang) || el.getAttribute('data-en') || el.getAttribute('data-ko');
      if (text) el.textContent = text;
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('lang-btn--active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try { localStorage.setItem('igs-lang', lang); } catch (e) {}
  }

  function init() {
    var saved = 'ko';
    try { saved = localStorage.getItem('igs-lang') || 'ko'; } catch (e) {}
    if (!T[saved]) saved = 'ko';
    applyLang(saved);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
