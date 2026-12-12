// All portfolio content, sourced from 履歴書 / 職務経歴書 (2026-12-02).
// Private details (address, phone, birth date) are intentionally left out of the public site.

export const EMAIL = 'ariungerel1203@gmail.com'

export const LANGS = [
  { code: 'mn', label: 'МН' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本' },
]

export const content = {
  en: {
    nav: { about: 'About', journey: 'Journey', work: 'Experience', skills: 'Skills', contact: 'Contact' },
    hero: {
      badge: 'Open to new opportunities · Tokyo',
      hello: 'Hi, I’m',
      first: 'Ariungerel',
      last: 'Otgonbayar',
      roles: ['Procurement Manager', 'Operations Lead', 'Mongolia ⇄ Japan Bridge', 'Data-driven Planner'],
      lead: 'Five years running procurement, logistics and vendor relations for IT & infrastructure companies in Mongolia — now in Tokyo, building trust between customers, partners and teams across borders.',
      cta: 'Get in touch',
      cta2: 'See experience',
    },
    stats: [
      { value: 5, suffix: '+', label: 'years in procurement management' },
      { value: 4, suffix: '', label: 'working languages' },
      { value: 3, suffix: '', label: 'countries lived & studied in' },
      { value: 580, suffix: '', label: 'TOEFL ITP score' },
    ],
    about: {
      eyebrow: 'About',
      title: ['Communication', 'and a drive to keep learning.'],
      body: [
        'I started out as an education consultant, then spent five years in procurement at Mogul Group — one of Mongolia’s leading IT & infrastructure groups — growing from specialist to manager. I negotiated with vendors like Dell and Canon, managed contracts, budgets and international shipping, wrote a procurement department’s procedures from scratch, and reported to the board every quarter.',
        'Since moving to Japan I’ve earned JLPT N2 and worked in customer-facing roles, learning Japanese business culture first-hand. My goal: use what I’ve built in both countries to grow businesses that connect Mongolia and Japan.',
      ],
      cards: [
        { title: 'Negotiation & vendors', text: 'Dell, Canon and Chinese manufacturers — from PO to arrival.' },
        { title: 'Logistics & customs', text: 'Fastest / cheapest routes, delivery schedules, customs documents.' },
        { title: 'Board-level reporting', text: 'Company-wide Tableau dashboards presented quarterly.' },
        { title: 'Customer first', text: 'Understanding needs precisely and responding with care.' },
      ],
    },
    journey: {
      eyebrow: 'Journey',
      title: 'Three countries, one path.',
      steps: [
        { place: 'Ulaanbaatar', country: 'Mongolia', years: '2008 – 2014 · 2016 – 2022', text: 'BA in Business Administration, then education consulting and five years of procurement at Mogul Group.' },
        { place: 'Changhua', country: 'Taiwan', years: '2014 – 2016', text: 'Master’s in Business Administration (English program) at Da-Yeh University. Picked up Chinese along the way.' },
        { place: 'Tokyo', country: 'Japan', years: '2022 – now', text: 'Japanese language school, JLPT N2, Haneda Airport, and remote customer support for Rakuten Mobile.' },
      ],
    },
    work: {
      eyebrow: 'Experience',
      title: 'Where I’ve made an impact.',
      more: 'Show details',
      less: 'Hide details',
      present: 'Present',
      filters: { all: 'All', proc: 'Procurement', japan: 'Japan' },
      items: [
        {
          tag: 'japan', company: 'VegeCorp Inc.', role: 'Remote Support Staff — Rakuten Mobile', period: '2024.05 – Present', location: 'Tokyo, Japan',
          summary: 'Remote customer support for Rakuten Mobile users in Japanese.',
          points: ['Diagnose and resolve customer issues remotely, in Japanese', 'Understand requests precisely and put customer satisfaction first', 'Daily practice of Japanese business etiquette and communication'],
        },
        {
          tag: 'japan', company: 'Haneda Airport', role: 'Cabin Preparation Staff (part-time)', period: '2022.10 – 2023.12', location: 'Tokyo, Japan',
          summary: 'Aircraft cabin preparation on tight turnaround schedules.',
          points: ['Team-based work under strict time and quality standards', 'Learned Japanese workplace culture alongside language school'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: 'Procurement Manager', period: '2021.03 – 2022.04', location: 'Ulaanbaatar, Mongolia',
          summary: 'Led procurement & vendor relations for an enterprise IT and security solutions provider (~100 staff).',
          points: ['Managed all inventory and equipment purchasing', 'Reviewed equipment orders and manufacturing processes', 'Sourced the fastest / most cost-effective shipping routes', 'Managed delivery schedules, shortages and delay communication', 'Built company-wide Tableau reports, presented to the board quarterly'],
        },
        {
          tag: 'proc', company: 'Digital Power LLC · Mogul Group', role: 'Procurement Manager', period: '2019.08 – 2021.03', location: 'Ulaanbaatar, Mongolia',
          summary: 'Set up procurement for a new subsidiary in automation, power and network infrastructure (~80 staff).',
          points: ['Wrote the procurement department’s procedures from scratch', 'Quickly cleared backorders on ongoing projects in a brand-new industry', 'Prepared project pre-documents, budgets, quotations and proposals', 'Coordinated order status and changes with project teams', 'Prepared logistics documents for customs clearance'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: 'Procurement Specialist → Senior Specialist', period: '2017.04 – 2019.08', location: 'Ulaanbaatar, Mongolia',
          summary: 'Grew from domestic orders to international vendors; promoted to senior in 1 year 10 months.',
          points: ['Created and sent purchase orders; handled changes and cancellations', 'Expanded scope: Chinese vendors (2 mo) → Canon (6 mo) → inventory (8 mo)', 'Owned Dell & Canon shipments from order to arrival', 'Became an ITZone-certified Project Management Specialist'],
        },
        {
          tag: 'other', company: 'Gegeen Blue LLC', role: 'Education Consultant', period: '2013.02 – 2014.09', location: 'Ulaanbaatar, Mongolia',
          summary: 'Study-abroad consulting for students heading to Australia.',
          points: ['20–30 one-on-one counseling sessions per day: school selection & visa advice', 'Co-organized the Australian Education Fair with overseas institutions', 'Built a scholarship and education-info database'],
        },
      ],
    },
    edu: {
      eyebrow: 'Education & Certificates',
      title: 'Always learning.',
      items: [
        { school: 'ABK College (Japanese Language School)', degree: 'Japanese language', period: '2022.04 – 2024.03', place: 'Tokyo, Japan' },
        { school: 'Da-Yeh University, Graduate School', degree: 'Master of Business Administration (English program)', period: '2014.09 – 2016.07', place: 'Taiwan' },
        { school: 'University of the Humanities', degree: 'BA, Business Administration', period: '2008.09 – 2012.06', place: 'Mongolia' },
      ],
      certs: [
        { name: 'JLPT N2', note: 'Japanese Language Proficiency Test · 2023' },
        { name: 'TOEFL ITP 580', note: 'English · 2013' },
        { name: 'PMP exam prep', note: 'Project management course completed' },
        { name: 'PM Specialist', note: 'ITZone certified' },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'What I bring.',
      groups: [
        { name: 'Procurement & Operations', items: ['Vendor negotiation', 'Contracts & budgets', 'International logistics', 'Customs documentation', 'Inventory control', 'Process design'] },
        { name: 'Data & Tools', items: ['Tableau', 'Power BI', 'SQL', 'R', 'MS Office', 'Generative AI tools'] },
        { name: 'People & Communication', items: ['Presentations (Prezi, PowerPoint)', 'Customer support', 'Cross-cultural teams', 'Project management'] },
      ],
      langTitle: 'Languages',
      langs: [
        { name: 'Mongolian', level: 'Native', pct: 100 },
        { name: 'English', level: 'Business', pct: 85 },
        { name: 'Japanese', level: 'JLPT N2', pct: 72 },
        { name: 'Chinese', level: 'Conversational', pct: 45 },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: ['Let’s build something', 'across borders.'],
      text: 'Open to roles in procurement, operations and Mongolia–Japan business development. The fastest way to reach me is email.',
      copy: 'Copy email',
      copied: 'Copied!',
      send: 'Send email',
    },
    footer: 'Designed & built with care in Tokyo.',
  },

  mn: {
    nav: { about: 'Тухай', journey: 'Аялал', work: 'Туршлага', skills: 'Ур чадвар', contact: 'Холбоо' },
    hero: {
      badge: 'Шинэ боломжид нээлттэй · Токио',
      hello: 'Сайн байна уу, би',
      first: 'Ариунгэрэл',
      last: 'Отгонбаяр',
      roles: ['Худалдан авалтын менежер', 'Үйл ажиллагааны удирдагч', 'Монгол ⇄ Япон гүүр', 'Өгөгдөлд суурилсан төлөвлөгч'],
      lead: 'Монголын IT, дэд бүтцийн компаниудад худалдан авалт, логистик, нийлүүлэгчийн харилцааг 5 жил удирдсан. Одоо Токиод амьдарч, улс хоорондын харилцагч, түнш, багуудын итгэлцлийг бүтээж байна.',
      cta: 'Холбоо барих',
      cta2: 'Туршлага харах',
    },
    stats: [
      { value: 5, suffix: '+', label: 'жил худалдан авалтын удирдлагад' },
      { value: 4, suffix: '', label: 'ажлын хэл' },
      { value: 3, suffix: '', label: 'улсад амьдарч, суралцсан' },
      { value: 580, suffix: '', label: 'TOEFL ITP оноо' },
    ],
    about: {
      eyebrow: 'Миний тухай',
      title: ['Харилцааны чадвар', 'ба суралцах хүсэл.'],
      body: [
        'Боловсролын зөвлөхөөр ажлын гараагаа эхлүүлээд, Монголын тэргүүлэх IT, дэд бүтцийн Mogul Group-д худалдан авалтын чиглэлээр 5 жил ажиллаж, мэргэжилтнээс менежер хүртэл өссөн. Dell, Canon зэрэг нийлүүлэгчидтэй хэлэлцээр хийж, гэрээ, төсөв, олон улсын тээврийг удирдан, худалдан авалтын хэлтсийн журмыг эхнээс нь боловсруулж, ТУЗ-д улирал бүр тайлагнадаг байлаа.',
        'Японд ирснээсээ хойш JLPT N2 авч, үйлчлүүлэгчтэй харилцах ажлуудаар дамжуулан Японы бизнесийн соёлыг биеэр сурсан. Зорилго маань — хоёр улсад хуримтлуулсан туршлагаа ашиглан Монгол, Японыг холбосон бизнесийг өсгөх.',
      ],
      cards: [
        { title: 'Хэлэлцээр ба нийлүүлэгч', text: 'Dell, Canon, Хятадын үйлдвэрлэгчид — захиалгаас хүлээн авалт хүртэл.' },
        { title: 'Логистик ба гааль', text: 'Хамгийн хурдан / хямд тээвэр, хүргэлтийн хуваарь, гаалийн бичиг баримт.' },
        { title: 'ТУЗ-ийн тайлагнал', text: 'Компанийн хэмжээний Tableau тайланг улирал бүр танилцуулсан.' },
        { title: 'Үйлчлүүлэгч тэргүүнд', text: 'Хэрэгцээг нь яг зөв ойлгож, анхааралтай хариу өгөх.' },
      ],
    },
    journey: {
      eyebrow: 'Аялал',
      title: 'Гурван улс, нэг зам.',
      steps: [
        { place: 'Улаанбаатар', country: 'Монгол', years: '2008 – 2014 · 2016 – 2022', text: 'Бизнесийн удирдлагын бакалавр, боловсролын зөвлөх, дараа нь Mogul Group-д 5 жил худалдан авалт.' },
        { place: 'Жанхуа', country: 'Тайвань', years: '2014 – 2016', text: 'Да-Е их сургуульд Бизнесийн удирдлагын магистр (англи хөтөлбөр). Хятад хэлтэй болсон.' },
        { place: 'Токио', country: 'Япон', years: '2022 – одоо', text: 'Япон хэлний сургууль, JLPT N2, Ханэда нисэх онгоцны буудал, Rakuten Mobile-ийн алсын дэмжлэг.' },
      ],
    },
    work: {
      eyebrow: 'Ажлын туршлага',
      title: 'Үр нөлөө үзүүлсэн газрууд.',
      more: 'Дэлгэрэнгүй',
      less: 'Хураах',
      present: 'Одоо',
      filters: { all: 'Бүгд', proc: 'Худалдан авалт', japan: 'Япон' },
      items: [
        {
          tag: 'japan', company: 'VegeCorp Inc.', role: 'Алсын дэмжлэгийн ажилтан — Rakuten Mobile', period: '2024.05 – Одоо', location: 'Токио, Япон',
          summary: 'Rakuten Mobile-ийн хэрэглэгчдэд япон хэлээр алсаас тусламж үзүүлдэг.',
          points: ['Хэрэглэгчийн асуудлыг япон хэлээр алсаас оношилж шийдвэрлэх', 'Хүсэлтийг яг зөв ойлгож, сэтгэл ханамжийг нэн тэргүүнд тавих', 'Японы бизнесийн ёс зүй, харилцааг өдөр бүр хэрэгжүүлэх'],
        },
        {
          tag: 'japan', company: 'Ханэда нисэх онгоцны буудал', role: 'Онгоцны салон бэлтгэгч (цагийн)', period: '2022.10 – 2023.12', location: 'Токио, Япон',
          summary: 'Нислэг хоорондын богино хугацаанд онгоцны салоныг бэлтгэх.',
          points: ['Хатуу цаг, чанарын стандарттай багийн ажил', 'Хэлний сургуультай зэрэгцэн Японы ажлын соёлд суралцсан'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: 'Худалдан авалтын менежер', period: '2021.03 – 2022.04', location: 'Улаанбаатар, Монгол',
          summary: 'Байгууллагын IT, аюулгүй байдлын шийдэл нийлүүлэгч (~100 ажилтан)-ийн худалдан авалт, нийлүүлэгчийн харилцааг удирдсан.',
          points: ['Бүх бараа материал, тоног төхөөрөмжийн худалдан авалтыг удирдсан', 'Тоног төхөөрөмжийн захиалга, үйлдвэрлэлийн процессыг хянасан', 'Хамгийн хурдан, хэмнэлттэй тээврийн замыг судалж удирдсан', 'Хүргэлтийн хуваарь, дутагдал, хоцролтын мэдээллийг зохицуулсан', 'Бүх хэлтсийн Tableau тайланг гаргаж, ТУЗ-д улирал бүр танилцуулсан'],
        },
        {
          tag: 'proc', company: 'Digital Power LLC · Mogul Group', role: 'Худалдан авалтын менежер', period: '2019.08 – 2021.03', location: 'Улаанбаатар, Монгол',
          summary: 'Автоматжуулалт, цахилгаан, сүлжээний дэд бүтцийн шинэ охин компанийн (~80 ажилтан) худалдан авалтыг эхнээс нь босгосон.',
          points: ['Худалдан авалтын хэлтсийн журмыг эхнээс нь боловсруулсан', 'Шинэ салбарт явцын төслүүдийн хоцорсон захиалгыг богино хугацаанд шийдсэн', 'Төслийн урьдчилсан баримт, төсөв, үнийн санал, саналыг бэлтгэсэн', 'Төслийн багуудтай захиалгын явц, өөрчлөлтийг зохицуулсан', 'Гаалийн бүрдүүлэлтийн логистикийн бичиг баримт бэлтгэсэн'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: 'Худалдан авалтын мэргэжилтэн → Ахлах мэргэжилтэн', period: '2017.04 – 2019.08', location: 'Улаанбаатар, Монгол',
          summary: 'Дотоодын захиалгаас олон улсын нийлүүлэгч хүртэл өргөжиж, 1 жил 10 сарын дараа ахлах болж дэвшсэн.',
          points: ['Худалдан авалтын захиалга үүсгэж илгээх, өөрчлөлт, цуцлалтыг шийдвэрлэх', 'Хамрах хүрээ: Хятад нийлүүлэгч (2 сар) → Canon (6 сар) → агуулах (8 сар)', 'Dell, Canon-ий ачааг захиалгаас хүлээн авалт хүртэл хариуцсан', 'ITZone-ий баталгаат Төслийн удирдлагын мэргэжилтэн болсон'],
        },
        {
          tag: 'other', company: 'Gegeen Blue LLC', role: 'Боловсролын зөвлөх', period: '2013.02 – 2014.09', location: 'Улаанбаатар, Монгол',
          summary: 'Австралид суралцах оюутнуудад гадаад боловсролын зөвлөгөө өгсөн.',
          points: ['Өдөрт 20–30 ганцаарчилсан зөвлөгөө: сургууль сонголт, визний зөвлөгөө', '“Австралийн боловсролын үзэсгэлэн”-г хамтран зохион байгуулсан', 'Тэтгэлэг, боловсролын мэдээллийн сан үүсгэсэн'],
        },
      ],
    },
    edu: {
      eyebrow: 'Боловсрол ба сертификат',
      title: 'Үргэлж суралцана.',
      items: [
        { school: 'ABK Gakkan япон хэлний сургууль', degree: 'Япон хэл', period: '2022.04 – 2024.03', place: 'Токио, Япон' },
        { school: 'Да-Е их сургуулийн магистрантур', degree: 'Бизнесийн удирдлагын магистр (англи хөтөлбөр)', period: '2014.09 – 2016.07', place: 'Тайвань' },
        { school: 'Хүмүүнлэгийн ухааны их сургууль', degree: 'Бизнесийн удирдлагын бакалавр', period: '2008.09 – 2012.06', place: 'Монгол' },
      ],
      certs: [
        { name: 'JLPT N2', note: 'Япон хэлний мэдлэгийн шалгалт · 2023' },
        { name: 'TOEFL ITP 580', note: 'Англи хэл · 2013' },
        { name: 'PMP бэлтгэл', note: 'Төслийн удирдлагын сургалт дүүргэсэн' },
        { name: 'PM мэргэжилтэн', note: 'ITZone баталгаат' },
      ],
    },
    skills: {
      eyebrow: 'Ур чадвар',
      title: 'Миний давуу тал.',
      groups: [
        { name: 'Худалдан авалт ба үйл ажиллагаа', items: ['Нийлүүлэгчтэй хэлэлцээр', 'Гэрээ ба төсөв', 'Олон улсын логистик', 'Гаалийн бичиг баримт', 'Агуулахын хяналт', 'Процесс боловсруулалт'] },
        { name: 'Өгөгдөл ба хэрэгсэл', items: ['Tableau', 'Power BI', 'SQL', 'R', 'MS Office', 'Generative AI хэрэгслүүд'] },
        { name: 'Хүн ба харилцаа', items: ['Илтгэл (Prezi, PowerPoint)', 'Хэрэглэгчийн дэмжлэг', 'Олон соёлт баг', 'Төслийн удирдлага'] },
      ],
      langTitle: 'Хэлний мэдлэг',
      langs: [
        { name: 'Монгол', level: 'Төрөлх', pct: 100 },
        { name: 'Англи', level: 'Бизнесийн түвшин', pct: 85 },
        { name: 'Япон', level: 'JLPT N2', pct: 72 },
        { name: 'Хятад', level: 'Харилцааны түвшин', pct: 45 },
      ],
    },
    contact: {
      eyebrow: 'Холбоо барих',
      title: ['Хил дамнасан', 'зүйлийг хамтдаа бүтээе.'],
      text: 'Худалдан авалт, үйл ажиллагаа, Монгол–Японы бизнес хөгжлийн чиглэлийн ажлын байранд нээлттэй. Имэйлээр холбогдох нь хамгийн хурдан.',
      copy: 'Имэйл хуулах',
      copied: 'Хуулагдлаа!',
      send: 'Имэйл илгээх',
    },
    footer: 'Токиод сэтгэл гарган бүтээв.',
  },

  ja: {
    nav: { about: '自己紹介', journey: '歩み', work: '職務経歴', skills: 'スキル', contact: 'お問い合わせ' },
    hero: {
      badge: '新しい機会を探しています · 東京',
      hello: 'はじめまして、',
      first: 'アリウンゲレル',
      last: 'オトゴンバヤル',
      roles: ['調達マネージャー', 'オペレーション管理', 'モンゴル ⇄ 日本の架け橋', 'データに基づく計画'],
      lead: 'モンゴルのIT・インフラ系企業で調達・物流・ベンダー管理を約5年間担当。現在は東京で、お客様・取引先・チームの国境を越えた信頼関係づくりに取り組んでいます。',
      cta: 'お問い合わせ',
      cta2: '職務経歴を見る',
    },
    stats: [
      { value: 5, suffix: '+', label: '年の調達マネジメント経験' },
      { value: 4, suffix: '', label: 'つの言語で業務対応' },
      { value: 3, suffix: '', label: 'か国で生活・留学' },
      { value: 580, suffix: '', label: 'TOEFL ITP スコア' },
    ],
    about: {
      eyebrow: '自己紹介',
      title: ['コミュニケーション力と', '学び続ける姿勢。'],
      body: [
        '教育コンサルタントとしてキャリアをスタートし、モンゴルを代表するIT・インフラ企業グループ Mogul Group で約5年間、調達スペシャリストから調達マネージャーへと成長しました。Dell やキヤノンなどとの交渉、契約・予算・国際物流の管理、調達部門の業務手順の整備、取締役会への定期報告を担当しました。',
        '来日後は JLPT N2 を取得し、接客・カスタマーサポート業務を通じて日本の商習慣を肌で学んでいます。両国で培った経験を活かし、モンゴルと日本をつなぐ事業の成長に貢献することが目標です。',
      ],
      cards: [
        { title: '交渉・ベンダー管理', text: 'Dell、キヤノン、中国メーカー — 発注から着荷まで。' },
        { title: '物流・通関', text: '最速・最安の輸送手段、配送スケジュール、通関書類。' },
        { title: '取締役会への報告', text: '全部門の Tableau レポートを四半期ごとに提示。' },
        { title: '顧客第一', text: 'ご要望を正確に理解し、丁寧に対応。' },
      ],
    },
    journey: {
      eyebrow: '歩み',
      title: '3つの国、ひとつの道。',
      steps: [
        { place: 'ウランバートル', country: 'モンゴル', years: '2008 – 2014 · 2016 – 2022', text: '経営管理学士、教育コンサルタント、そして Mogul Group で5年間の調達業務。' },
        { place: '彰化', country: '台湾', years: '2014 – 2016', text: '大葉大学大学院 経営管理学修士（英語プログラム）。中国語も習得。' },
        { place: '東京', country: '日本', years: '2022 – 現在', text: '日本語学校、JLPT N2、羽田空港、楽天モバイル遠隔サポート。' },
      ],
    },
    work: {
      eyebrow: '職務経歴',
      title: '成果を上げてきた現場。',
      more: '詳細を見る',
      less: '閉じる',
      present: '現在',
      filters: { all: 'すべて', proc: '調達', japan: '日本' },
      items: [
        {
          tag: 'japan', company: '株式会社ベジコープ', role: '楽天モバイル 遠隔サポートスタッフ', period: '2024.05 – 現在', location: '東京',
          summary: '楽天モバイルのお客様を日本語で遠隔サポート。',
          points: ['お客様のお困りごとを日本語で遠隔診断・解決', 'ご要望を正確に理解し、顧客満足を最優先に対応', '日本のビジネスマナーとコミュニケーションを日々実践'],
        },
        {
          tag: 'japan', company: '羽田空港', role: '機内準備スタッフ（アルバイト）', period: '2022.10 – 2023.12', location: '東京',
          summary: '限られた折り返し時間での機内準備業務。',
          points: ['厳しい時間・品質基準のもとでのチーム作業', '日本語学校と並行して日本の職場文化を習得'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: '調達マネージャー', period: '2021.03 – 2022.04', location: 'ウランバートル',
          summary: 'エンタープライズIT・セキュリティソリューション企業（約100名）の調達・ベンダー管理を統括。',
          points: ['すべての在庫と機器の購入を管理', '機器の注文検討および製造プロセスを検討', '最速・最安の輸送方法を調査・管理', '配達スケジュール調整、欠品・遅延時の対応', '全部門のレポートを Tableau で作成し、四半期ごとに取締役会に提示'],
        },
        {
          tag: 'proc', company: 'Digital Power LLC · Mogul Group', role: '調達マネージャー', period: '2019.08 – 2021.03', location: 'ウランバートル',
          summary: 'オートメーション・電力・ネットワークインフラの新設子会社（約80名）で調達体制を立ち上げ。',
          points: ['「購買部門の手順」をゼロから作成', '未経験の業界で進行中プロジェクトのバックオーダーを迅速に解消', 'プロジェクトの事前資料・予算・見積もり・提案を作成', 'プロジェクトチームと注文状況・変更を共有', '通関のための物流書類を準備'],
        },
        {
          tag: 'proc', company: 'ITZone LLC · Mogul Group', role: '調達スペシャリスト → シニアスペシャリスト', period: '2017.04 – 2019.08', location: 'ウランバートル',
          summary: '国内受注から海外ベンダーへと担当を拡大し、1年10ヶ月でシニアに昇進。',
          points: ['注文書の作成・送付、変更・キャンセル対応', '担当拡大：中国ベンダー（2ヶ月）→ キヤノン（半年）→ 在庫管理（8ヶ月）', 'Dell・キヤノンの発注後から着荷確認まで担当', 'ITZone 認定プロジェクトマネジメントスペシャリストに'],
        },
        {
          tag: 'other', company: 'Gegeen Blue LLC', role: '教育コンサルタント', period: '2013.02 – 2014.09', location: 'ウランバートル',
          summary: 'オーストラリア留学希望者への留学カウンセリング。',
          points: ['1日20〜30名の個別面談：学校選定・ビザ申請のアドバイス', '「オーストラリア教育フェア」を共同主催', '奨学金・教育情報のデータベースを作成'],
        },
      ],
    },
    edu: {
      eyebrow: '学歴・資格',
      title: '学び続ける。',
      items: [
        { school: 'ABK学館日本語学校', degree: '日本語', period: '2022.04 – 2024.03', place: '日本・東京' },
        { school: '大葉大学大学院 経営管理学研究科', degree: '修士課程（英語プログラム）', period: '2014.09 – 2016.07', place: '台湾' },
        { school: '人文大学 経営管理学科', degree: '学士', period: '2008.09 – 2012.06', place: 'モンゴル' },
      ],
      certs: [
        { name: 'JLPT N2', note: '日本語能力試験 · 2023年' },
        { name: 'TOEFL ITP 580', note: '英語 · 2013年' },
        { name: 'PMP試験準備', note: '研修受講済' },
        { name: 'PMスペシャリスト', note: 'ITZone 認定' },
      ],
    },
    skills: {
      eyebrow: 'スキル',
      title: '提供できる価値。',
      groups: [
        { name: '調達・オペレーション', items: ['ベンダー交渉', '契約・予算管理', '国際物流', '通関書類', '在庫管理', '業務手順の整備'] },
        { name: 'データ・ツール', items: ['Tableau', 'Power BI', 'SQL', 'R', 'MS Office', '生成AIツール'] },
        { name: '対人・コミュニケーション', items: ['プレゼン（Prezi, PowerPoint）', 'カスタマーサポート', '多文化チーム', 'プロジェクトマネジメント'] },
      ],
      langTitle: '語学力',
      langs: [
        { name: 'モンゴル語', level: 'ネイティブ', pct: 100 },
        { name: '英語', level: 'ビジネスレベル', pct: 85 },
        { name: '日本語', level: 'JLPT N2', pct: 72 },
        { name: '中国語', level: '日常会話', pct: 45 },
      ],
    },
    contact: {
      eyebrow: 'お問い合わせ',
      title: ['国境を越えて、', '一緒につくりましょう。'],
      text: '調達・オペレーション・モンゴルと日本をつなぐ事業開発のポジションを歓迎します。メールでお気軽にご連絡ください。',
      copy: 'メールをコピー',
      copied: 'コピーしました！',
      send: 'メールを送る',
    },
    footer: '東京で心を込めて制作。',
  },
}
