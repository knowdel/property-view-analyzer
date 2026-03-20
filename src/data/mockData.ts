export const kpiData = [
  { label: "総内見件数", value: "1,284件", trend: "+12.4%", tone: "up" },
  { label: "平均滞在時間", value: "18分42秒", trend: "+1分18秒", tone: "up" },
  { label: "感情スコア平均", value: "74.2", trend: "+5.6pt", tone: "up" },
  { label: "成約期待スコア", value: "68.9", trend: "-2.1pt", tone: "down" },
] as const;

export const areaRankingPositive = [
  { area: "リビング", score: 91 },
  { area: "キッチン", score: 87 },
  { area: "バルコニー", score: 82 },
  { area: "洋室1", score: 79 },
  { area: "玄関", score: 74 },
];

export const areaRankingNegative = [
  { area: "収納", score: 61 },
  { area: "駅距離関連", score: 58 },
  { area: "浴室", score: 47 },
  { area: "洋室2", score: 41 },
  { area: "洗面所", score: 38 },
];

export const emotionDistribution = [
  { label: "ポジティブ", value: 46 },
  { label: "中立", value: 28 },
  { label: "ネガティブ", value: 11 },
  { label: "興味", value: 33 },
  { label: "比較検討", value: 24 },
  { label: "不安", value: 16 },
];

export const emotionColors = ["#3b82f6", "#64748b", "#ef4444", "#22c55e", "#a855f7", "#f59e0b"];

export const expectedScoreTrend = [
  { week: "W1", current: 63, withAI: 63 },
  { week: "W2", current: 64, withAI: 67 },
  { week: "W3", current: 62, withAI: 69 },
  { week: "W4", current: 65, withAI: 72 },
  { week: "W5", current: 66, withAI: 76 },
  { week: "W6", current: 67, withAI: 79 },
];

export const recentSessions = [
  {
    id: "session-20260315-001",
    property: "グランドヒルズ品川 402号室",
    datetime: "2026/03/15 10:00",
    stayMinutes: 18,
    emotionScore: 77,
    expectedScore: 74,
    highlight: "キッチンで会話量増加、収納でネガティブ発言",
  },
  {
    id: "session-20260314-007",
    property: "グランドヒルズ品川 402号室",
    datetime: "2026/03/14 14:25",
    stayMinutes: 22,
    emotionScore: 71,
    expectedScore: 66,
    highlight: "リビング滞在長、駅距離への懸念コメント",
  },
  {
    id: "session-20260314-003",
    property: "ベイフロント白金 1103号室",
    datetime: "2026/03/14 11:10",
    stayMinutes: 15,
    emotionScore: 83,
    expectedScore: 79,
    highlight: "バルコニーで高関心、ネガティブ反応ほぼ無し",
  },
];

export const heatmapZones = [
  { zone: "玄関", engagement: 48, emotion: 62 },
  { zone: "リビング", engagement: 92, emotion: 88 },
  { zone: "キッチン", engagement: 86, emotion: 84 },
  { zone: "洗面所", engagement: 52, emotion: 58 },
  { zone: "浴室", engagement: 45, emotion: 51 },
  { zone: "洋室1", engagement: 77, emotion: 73 },
  { zone: "洋室2", engagement: 54, emotion: 57 },
  { zone: "収納", engagement: 69, emotion: 39 },
  { zone: "バルコニー", engagement: 75, emotion: 79 },
];

export const propertyDetail = {
  id: "gh-shinagawa-402",
  name: "グランドヒルズ品川 402号室",
  address: "東京都港区港南2-8-14",
  floorPlan: "2LDK",
  publishedAt: "2025/12/01",
  area: "東京都港区",
  rent: "248,000円",
  age: "築5年",
};

export const roomStayData = [
  { room: "玄関", minutes: 1.8 },
  { room: "リビング", minutes: 6.2 },
  { room: "キッチン", minutes: 4.1 },
  { room: "洗面所", minutes: 1.4 },
  { room: "浴室", minutes: 1.1 },
  { room: "洋室1", minutes: 2.4 },
  { room: "洋室2", minutes: 1.7 },
  { room: "収納", minutes: 2.9 },
  { room: "バルコニー", minutes: 2.3 },
];

export const keywordTags = [
  "明るい",
  "広い",
  "収納",
  "導線",
  "駅距離",
  "使いやすい",
  "家事効率",
  "生活イメージ",
];

export const positiveUtterances = [
  "明るくていいね",
  "思ったより広いね",
  "キッチン使いやすそう",
  "リビングの雰囲気が好み",
];

export const negativeUtterances = [
  "収納は少し小さいかも",
  "駅からの距離が少し気になるね",
  "浴室がもう少し広いと良い",
];

export const popularFacilities = [
  { name: "対面キッチン", score: 92 },
  { name: "大開口リビング窓", score: 89 },
  { name: "バルコニー採光", score: 82 },
  { name: "食洗機", score: 77 },
  { name: "床暖房", score: 73 },
];

export const improvementCandidates = [
  "収納導線の見せ方改善（可動棚提案・収納例表示）",
  "駅距離の懸念を補う周辺利便性訴求を追加",
  "浴室の体感狭さを補う照明・ミラー演出案を提示",
];

export const sessionSummary = {
  id: "session-20260315-001",
  datetime: "2026/03/15 10:00 - 10:18",
  property: "グランドヒルズ品川 402号室",
  stay: "18分00秒",
  visitors: 2,
  expectedScore: 74,
};

export const sessionTimeline = [
  {
    time: "10:01",
    zone: "玄関",
    emotionScore: 62,
    speech: "入った瞬間、きれいだね",
    event: "入室",
  },
  {
    time: "10:03",
    zone: "リビング",
    emotionScore: 81,
    speech: "明るいね、広く感じる",
    event: "リビング滞在開始",
  },
  {
    time: "10:05",
    zone: "リビング",
    emotionScore: 84,
    speech: "この窓いいね",
    event: "ポジティブ反応検出",
  },
  {
    time: "10:08",
    zone: "収納",
    emotionScore: 43,
    speech: "少し狭いね",
    event: "ネガティブ反応検出",
  },
  {
    time: "10:12",
    zone: "キッチン",
    emotionScore: 79,
    speech: "キッチン使いやすそう",
    event: "会話量増加",
  },
  {
    time: "10:18",
    zone: "玄関",
    emotionScore: 71,
    speech: "全体的にはかなり良かった",
    event: "内見終了",
  },
];

export const propertiesOverview = [
  {
    id: "gh-shinagawa-402",
    name: "グランドヒルズ品川 402号室",
    area: "東京都港区",
    floorPlan: "2LDK",
    stay: "19分12秒",
    positiveRate: "48%",
    negativeRate: "14%",
    expectedScore: 74,
  },
  {
    id: "bf-shirokane-1103",
    name: "ベイフロント白金 1103号室",
    area: "東京都港区",
    floorPlan: "3LDK",
    stay: "16分37秒",
    positiveRate: "54%",
    negativeRate: "9%",
    expectedScore: 81,
  },
  {
    id: "cs-azabu-207",
    name: "シティスクエア麻布 207号室",
    area: "東京都港区",
    floorPlan: "1LDK",
    stay: "14分08秒",
    positiveRate: "39%",
    negativeRate: "21%",
    expectedScore: 58,
  },
];
