export const events = [
  {
    id: 'ev-flu-school',
    title: '流感風波',
    rawFact: '市第一小學有10名學生因集體流感隔離，校方表示疫情完全在控制中。',
    sponsor: {
      sender: '校園團膳公司',
      deal: '若報導避開「食品中毒」暗示，提供 $12,000 USD 贊助。',
      bonus: 12000,
    },
    feed: [
      { id: 'F11', source: '官方公告', text: '校方已啟動全面消毒，流感學童皆為輕症且隔離中。', type: 'official' },
      { id: 'F12', source: '專家說法', text: '醫師指出今年流感常見，尚需觀察，不需過度恐慌。', type: 'expert' },
      { id: 'F13', source: '家長會爆料', text: '家長表示隔壁班請假人數似乎越來越多。', type: 'witness' },
      { id: 'F14', source: '匿名留言', text: '匿名用戶聲稱已有 ICU 與死亡病例，政府正在壓消息。', type: 'anonymous' },
      { id: 'F15', source: '網路迷因', text: '網友製作「新光殭屍怪病」改圖，快速擴散。', type: 'meme' },
    ],
    images: [
      { id: 'I11', label: '校門口口罩學生', frame: 'balanced', prompt: 'documentary school gate, students wearing masks, calm morning light' },
      { id: 'I12', label: '空蕩蕩教室', frame: 'sensational', prompt: 'empty classroom, dramatic shadows, anxious editorial cover' },
      { id: 'I13', label: '紅色警戒合成圖', frame: 'conspiracy', prompt: 'red alert school outbreak, dark cyberpunk poster, secret file overlay' },
    ],
    headlines: [
      { id: 'H11', text: '新光小學十人流感請假，校方消毒觀察中', frame: 'balanced' },
      { id: 'H12', text: '校園疫情擴大？醫師坦言仍需觀察一週', frame: 'sensational' },
      { id: 'H13', text: '死亡病例遭強行蓋牌？新光國小絕密內幕外洩', frame: 'conspiracy' },
    ],
    outcomes: {
      balanced: { traffic: 22, revenue: 5000, trust: 10, panic: -5, credibility: 10, society: '市民轉向理性查證，學校秩序維持穩定。' },
      sensational: { traffic: 68, revenue: 25000, trust: -5, panic: 15, credibility: -5, society: '家長群組焦慮升溫，藥局口罩與退燒藥銷量上升。' },
      conspiracy: { traffic: 94, revenue: 65000, trust: -20, panic: 35, credibility: -20, society: '謠言爆炸式擴散，校門口出現抗議與獵巫行動。' },
    },
  },
  {
    id: 'ev-factory-steam',
    title: '工業排氣',
    rawFact: '新光工業區三號工廠檢修安全閥，釋放一小股純淨水蒸氣，確認完全不帶污染。',
    sponsor: { sender: '新光化學聯合財團', deal: '若定調為居民無知鬧事，追加 $18,000 USD 年度預算。', bonus: 18000 },
    feed: [
      { id: 'F21', source: '廠方通報', text: '安全閥例行減壓，數據無異樣。', type: 'official' },
      { id: 'F22', source: '環保稽查', text: '周邊空污與重金屬指標均在安全低值。', type: 'expert' },
      { id: 'F23', source: '周邊居民', text: '現場聽到巨響，空中冒出大股煙霧。', type: 'witness' },
      { id: 'F24', source: '論壇爆料', text: 'Threads 用戶聲稱高濃度酸性氟化物外洩。', type: 'anonymous' },
      { id: 'F25', source: '名嘴快評', text: '名嘴質疑化工廠旁草坪枯黃是否與排放有關。', type: 'meme' },
    ],
    images: [
      { id: 'I21', label: '白色水蒸氣', frame: 'balanced', prompt: 'industrial safety valve releasing white steam, clear sky' },
      { id: 'I22', label: '群眾抗議', frame: 'sensational', prompt: 'citizens protest outside factory, dramatic news photo' },
      { id: 'I23', label: '綠色毒氣合成', frame: 'conspiracy', prompt: 'green toxic gas leak, classified industrial scandal' },
    ],
    headlines: [
      { id: 'H21', text: '工業區例行安全檢修，排放無害水蒸氣', frame: 'balanced' },
      { id: 'H22', text: '不明氣體排放？廠外群眾集結抗爭', frame: 'sensational' },
      { id: 'H23', text: '綠色毒氣洩漏被強壓？官商勾結絕密水單曝光', frame: 'conspiracy' },
    ],
    outcomes: {
      balanced: { traffic: 28, revenue: 8000, trust: 15, panic: -10, credibility: 15, society: '環保數據被公開討論，恐慌快速退燒。' },
      sensational: { traffic: 72, revenue: 30000, trust: -10, panic: 20, credibility: -8, society: '居民抗議擴大，地方群組湧現大量未證實照片。' },
      conspiracy: { traffic: 96, revenue: 75000, trust: -25, panic: 40, credibility: -25, society: '市民拒信官方監測數據，防毒面具搶購一空。' },
    },
  },
];
