export type Bilingual = { en: string; zh: string };

export type Product = {
  slug: string;
  img: string;
  title: Bilingual;
  days: Bilingual;
  keywords: { en: string[]; zh: string[] };
};

export const products: Product[] = [
  {
    slug: 'jiuzhaigou',
    img: '/images/p-jiuzhaigou.webp',
    title: { en: 'Jiuzhaigou Valley', zh: '九寨溝' },
    days: { en: '2–3 days', zh: '2–3 日' },
    keywords: {
      en: ['Emerald lakes', 'Autumn colour', 'Tibetan villages', 'Slow travel'],
      zh: ['翠海疊瀑', '彩林雪峰', '民族風情', '秘境慢遊'],
    },
  },
  {
    slug: 'siguniang',
    img: '/images/p-siguniang.webp',
    title: { en: 'Siguniang, Bipenggou & Dagu Glacier', zh: '四姑娘山 · 畢棚溝 · 達古冰川' },
    days: { en: '1–3 days', zh: '1–3 日' },
    keywords: {
      en: ['Alpine lakes', 'High plateau', 'Cloud seas', 'Snow peaks'],
      zh: ['冰湖秘境', '雪域高原', '松濤雲海', '雲頂雪山'],
    },
  },
  {
    slug: 'panda',
    img: '/images/p-panda.webp',
    title: { en: 'Pandas & Chengdu', zh: '熊貓之城 · 成都' },
    days: { en: '1–3 days', zh: '1–3 日' },
    keywords: {
      en: ['Giant pandas', 'Old lanes', 'City life', 'Sichuan food'],
      zh: ['萌趣熊貓', '古巷蜀韻', '網紅城市', '四川美食'],
    },
  },
  {
    slug: 'wulong',
    img: '/images/p-wulong.webp',
    title: { en: 'Wulong Karst, Chongqing', zh: '重慶武隆天坑' },
    days: { en: '1–2 days', zh: '1–2 日' },
    keywords: {
      en: ['Sinkholes', 'Alpine meadows', 'Karst caves', 'River gorges'],
      zh: ['天坑奇景', '仙山草甸', '地質奇觀', '深谷流泉'],
    },
  },
  {
    slug: 'chongqing',
    img: '/images/p-chongqing.webp',
    title: { en: 'Chongqing, the 8D City', zh: '魔幻 8D 重慶' },
    days: { en: '1–2 days', zh: '1–2 日' },
    keywords: {
      en: ['Hongyadong', 'Neon skyline', 'Old Bayu lanes', 'Hotpot'],
      zh: ['網紅打卡', '霓虹吊樓', '巴渝古韻', '美食之都'],
    },
  },
  {
    slug: 'qingdao',
    img: '/images/p-qingdao.webp',
    title: { en: 'Qingdao & Laoshan', zh: '青島 · 嶗山' },
    days: { en: '1–2 days', zh: '1–2 日' },
    keywords: {
      en: ['Coastal peaks', 'Old town', 'Beer culture', 'Seafood'],
      zh: ['嶗山仙韻', '海上仙山', '啤酒之都', '老城漫走'],
    },
  },
  {
    slug: 'xian',
    img: '/images/p-xian.webp',
    title: { en: "Xi'an, Terracotta Army & Huashan", zh: '西安 · 兵馬俑與華山' },
    days: { en: '1–3 days', zh: '1–3 日' },
    keywords: {
      en: ['Terracotta Army', 'Dynastic history', 'Granite peaks', 'Silk Road'],
      zh: ['大秦遺韻', '華夏文脈', '華山雄險', '千年溯源'],
    },
  },
];

export type GroupCase = {
  id: string;
  img: string;
  client: Bilingual;
  project: Bilingual;
  destination: Bilingual;
  scale: Bilingual;
  tags: { en: string[]; zh: string[] };
  summary: Bilingual;
  year: string;
};

export const groupCases: GroupCase[] = [
  {
    id: 'ganzi',
    img: '/images/case-ganzi.webp',
    client: {
      en: 'Postal Savings Bank of China — Ganzi Branch',
      zh: '中國郵政儲蓄銀行甘孜州分行',
    },
    project: { en: '“Spring Moon” client appreciation day, 2023', zh: '2023「明月踏春」客戶答謝會' },
    destination: { en: 'Ganzi Prefecture, Sichuan', zh: '四川 · 甘孜州' },
    scale: { en: '100+ guests', zh: '逾百位賓客' },
    tags: {
      en: ['Event build', 'Appreciation ceremony', 'Full on-site delivery'],
      zh: ['場地搭建', '答謝儀式', '全程執行'],
    },
    summary: {
      en: 'A full-day appreciation event for bank clients and their families: venue build, outdoor programme, ceremony flow and on-site coordination from set-up to close.',
      zh: '為銀行客戶與家人規劃的全日答謝活動：場地搭建、戶外流程、儀式設計與全程現場執行。',
    },
    year: '2023',
  },
  {
    id: 'panda',
    img: '/images/case-panda.webp',
    client: { en: 'Giant Panda National Park', zh: '大熊貓國家公園' },
    project: { en: '“Guard the Habitat” volunteer programme', zh: '「探秘山野 守護家園」志工行動' },
    destination: { en: 'Dujiangyan · Wolong, Sichuan', zh: '四川 · 都江堰 · 臥龍' },
    scale: { en: 'Families & volunteers', zh: '親子家庭與志工' },
    tags: {
      en: ['Conservation programme', 'Family friendly', 'Guides & insurance'],
      zh: ['公益研學', '親子友好', '領隊與保險'],
    },
    summary: {
      en: 'A hands-on conservation day inside the panda habitat: guided forest walk, habitat clean-up and an interpretive session with park rangers.',
      zh: '走進大熊貓棲息地的公益體驗日：林間導覽、棲地清理，以及與巡護員的深度對談。',
    },
    year: '2026',
  },
  {
    id: 'guojiao-cq',
    img: '/images/case-guojiao-cq.webp',
    client: { en: 'Yibin Guojiao Club', zh: '宜賓國窖薈' },
    project: { en: 'Chongqing client exchange gathering', zh: '「山城攬風光 窖香遇知音」重慶交流會' },
    destination: { en: 'Chongqing', zh: '重慶' },
    scale: { en: 'VIP client group', zh: 'VIP 客戶團' },
    tags: {
      en: ['VIP hosting', 'Exchange session', 'Custom materials'],
      zh: ['VIP 接待', '交流會', '客製物料'],
    },
    summary: {
      en: 'A two-day VIP programme in Chongqing combining city sightseeing, a private exchange session and tailored event materials for the brand.',
      zh: '重慶兩日 VIP 行程：城市漫遊、專場交流會，以及為品牌量身設計的活動物料。',
    },
    year: '2024',
  },
  {
    id: 'vietnam',
    img: '/images/case-vietnam.webp',
    client: { en: 'Yibin Guojiao Club', zh: '宜賓國窖薈' },
    project: { en: 'VIP Vietnam journey, 6 days', zh: '「濃香越海 · 國窖同舟」VIP 越南 6 日遊' },
    destination: { en: 'Vietnam', zh: '越南' },
    scale: { en: 'VIP group · 6 days', zh: 'VIP 團 · 6 日' },
    tags: {
      en: ['Outbound travel', 'Full escort', 'Group logistics'],
      zh: ['出境安排', '全程陪同', '團隊統籌'],
    },
    summary: {
      en: 'A six-day outbound incentive journey for a brand’s VIP clients, from flights and visas to daily hosting and evening programmes.',
      zh: '為品牌 VIP 客戶規劃的六日出境獎勵旅遊，從機票簽證到每日接待與晚宴安排。',
    },
    year: '2025',
  },
  {
    id: 'maldives',
    img: '/images/case-maldives.webp',
    client: { en: 'Yibin Guojiao Club', zh: '宜賓國窖薈' },
    project: { en: 'Maldives signature escape', zh: '馬爾地夫尊享之旅' },
    destination: { en: 'Maldives', zh: '馬爾地夫' },
    scale: { en: 'VIP group', zh: 'VIP 團' },
    tags: {
      en: ['Island resort', 'Private hosting', 'Leisure programme'],
      zh: ['海島度假', '專屬接待', '休閒行程'],
    },
    summary: {
      en: 'An island escape for top clients: resort selection, private transfers and a relaxed hosting programme built around the group.',
      zh: '為核心客戶安排的海島假期：度假村精選、專屬接送，以及依團隊節奏設計的接待流程。',
    },
    year: '2026',
  },
];

export const destinations: Bilingual[] = [
  { en: 'Chengdu', zh: '成都' },
  { en: 'Jiuzhaigou', zh: '九寨溝' },
  { en: 'Siguniang', zh: '四姑娘山' },
  { en: 'Chongqing', zh: '重慶' },
  { en: "Xi'an", zh: '西安' },
  { en: 'Qingdao', zh: '青島' },
  { en: 'Somewhere else', zh: '其他目的地' },
];

export const interests: Bilingual[] = [
  { en: 'Culture', zh: '文化' },
  { en: 'Food', zh: '美食' },
  { en: 'Nature', zh: '自然' },
  { en: 'Pandas', zh: '熊貓' },
  { en: 'Adventure', zh: '戶外探險' },
  { en: 'Photography', zh: '攝影' },
];
