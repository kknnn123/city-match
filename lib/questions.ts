import type { Question } from "./types";

// 10 道题，每个选项给 0~3 个维度加权（正负皆可）。
// 设计原则：场景具体、口语、避免"你喜欢自然还是城市"这种白开水。
// 本土化版：把"机票/Google Maps/Instagram"等替换为高铁/高德/小红书等中文语境。
export const QUESTIONS: Question[] = [
  {
    id: 1,
    emoji: "🛏️",
    title: "理想假期的第一天早上 9 点，你在干嘛？",
    options: [
      { label: "还在睡，窗帘都没拉开", weights: { chill: 3, party: -1 } },
      { label: "已经在山顶看日出了", weights: { adventure: 3, nature: 2, chill: -2 } },
      { label: "排队等本地最火的早茶/早面", weights: { food: 3, culture: 1 } },
      { label: "昨晚根本没睡，刚回酒店", weights: { party: 3, chill: -2 } },
    ],
  },
  {
    id: 2,
    emoji: "🚄",
    title: "出发前订票时你的反应：",
    options: [
      { label: "高铁商务/直飞 + 大床房，必须", weights: { budget: 3, chill: 1, party: 1 } },
      { label: "红眼航班 / 硬座也行，省下来吃喝玩", weights: { budget: -3, food: 1, adventure: 1 } },
      { label: "找小红书攻略对比两小时", weights: { aesthetic: 2, culture: 1 } },
      { label: "随便订就行，落地再说", weights: { adventure: 2, chill: 2 } },
    ],
  },
  {
    id: 3,
    emoji: "🎒",
    title: "你的行李箱里一定有：",
    options: [
      { label: "三套以上拍照穿搭 + 美妆全套", weights: { aesthetic: 3, shopping: 1 } },
      { label: "防晒霜、登山鞋、能量棒", weights: { adventure: 3, nature: 2 } },
      { label: "胃药 / 健胃消食片 / 各种零嘴", weights: { food: 3 } },
      { label: "Kindle / 一本厚厚的小说", weights: { chill: 3, culture: 2, party: -1 } },
    ],
  },
  {
    id: 4,
    emoji: "🏛️",
    title: "看到一座古迹/博物馆，你会：",
    options: [
      { label: "请讲解员，逛半天还做笔记", weights: { culture: 3 } },
      { label: "门口拍个照打卡，进不进随缘", weights: { aesthetic: 2, culture: -1 } },
      { label: "略略走一圈，主要为安静", weights: { chill: 2, culture: 1 } },
      { label: "完全跳过，直奔下一个吃的", weights: { food: 2, culture: -2 } },
    ],
  },
  {
    id: 5,
    emoji: "🌃",
    title: "傍晚六点，你最想去哪？",
    options: [
      { label: "本地夜市，烧烤啤酒撸到底", weights: { food: 3, party: 1, budget: -1 } },
      { label: "黑珍珠/米其林餐厅，拍一桌", weights: { food: 2, aesthetic: 2, budget: 3 } },
      { label: "跟着本地人去 Livehouse / 夜店", weights: { party: 3, chill: -1 } },
      { label: "回民宿点外卖，看夜景就行", weights: { chill: 3, party: -2 } },
    ],
  },
  {
    id: 6,
    emoji: "🏨",
    title: "你愿意为这种住宿多花钱：",
    options: [
      { label: "山顶/海边设计师民宿，view 拉满", weights: { aesthetic: 3, nature: 2, budget: 3 } },
      { label: "胡同/古城里的老宅院改造民宿", weights: { culture: 3, aesthetic: 2 } },
      { label: "市中心干净酒店就行，能 citywalk", weights: { shopping: 1, party: 1 } },
      { label: "青旅 / 帐篷 / 拼房都能睡", weights: { budget: -3, adventure: 2, chill: 1 } },
    ],
  },
  {
    id: 7,
    emoji: "📷",
    title: "回来发朋友圈，你会发啥？",
    options: [
      { label: "九宫格美图，色调统一", weights: { aesthetic: 3, shopping: 1 } },
      { label: "一长串吃过的，配定位", weights: { food: 3 } },
      { label: "极地 / 深山 / 沙漠那种猛图", weights: { adventure: 3, nature: 3, aesthetic: 1 } },
      { label: "几乎不发，自己玩自己爽", weights: { chill: 3, party: -1 } },
    ],
  },
  {
    id: 8,
    emoji: "📱",
    title: "出门必备 App：",
    options: [
      { label: "小红书 + 抖音（找机位 / 抄作业）", weights: { aesthetic: 3, shopping: 1 } },
      { label: "高德 + 本地公交 / 滴滴", weights: { culture: 1, chill: 1 } },
      { label: "大众点评 + 黑珍珠 + 必吃榜", weights: { food: 3, budget: 1 } },
      { label: "天气 + 户外轨迹 + 离线地图", weights: { adventure: 3, nature: 2 } },
    ],
  },
  {
    id: 9,
    emoji: "🌅",
    title: "下面四个画面，最戳你的是：",
    options: [
      { label: "雪山下的桃花村，一个人都没有", weights: { nature: 3, chill: 3, aesthetic: 2 } },
      { label: "凌晨夜市烟火气，胡同口卤味店", weights: { food: 3, culture: 2 } },
      { label: "苗寨夜里万家灯火铺满整个山谷", weights: { aesthetic: 3, culture: 2, nature: 1 } },
      { label: "沙漠星空 + 篝火 + 一群陌生人", weights: { adventure: 3, party: 2, nature: 1 } },
    ],
  },
  {
    id: 10,
    emoji: "💭",
    title: "你出来玩，本质上是为了：",
    options: [
      { label: "把脑子放空，回去还能撑半年", weights: { chill: 3 } },
      { label: "看点没见过的，世界比想象大", weights: { adventure: 2, culture: 2, nature: 2 } },
      { label: "把胃和相册都喂饱", weights: { food: 2, aesthetic: 2 } },
      { label: "找点能让自己心跳加速的事", weights: { adventure: 3, party: 2 } },
    ],
  },
];
