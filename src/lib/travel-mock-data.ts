import type { Product } from '@/types';
import { calcEstimatedEarn } from './utils';

type TravelCategory = 'attraction' | 'tours' | 'transport' | 'food' | 'outdoor';

type RawTravel = {
  category:      TravelCategory;
  externalId:    string;
  name:          string;
  location:      string;
  currentPrice:  number;
  commissionRate: number;
  cookieDays:    number;
  cumulativeSold: number;
  couponInfo?:   string;
  platform:      'klook' | 'kkday';
};

const RAW: RawTravel[] = [
  // ── 景點門票 ─────────────────────────────────────────────
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-001', name: '日本環球影城 Universal Studios Japan 一日票', location: '日本・大阪', currentPrice: 2980, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 89234, couponInfo: '早鳥9折' },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-002', name: '東京迪士尼樂園 一日護照', location: '日本・東京', currentPrice: 2650, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 76543, couponInfo: '免手續費' },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-003', name: '富士急樂園 一日護照（含富士山景觀）', location: '日本・山梨', currentPrice: 1980, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 43210, couponInfo: '買2張折$200' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-001', name: '首爾樂天世界主題樂園 快速通關票', location: '韓國・首爾', currentPrice: 1580, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 38901, couponInfo: '含快速通關' },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-004', name: '香港海洋公園 門票（含接駁）', location: '香港', currentPrice: 1290, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 32456, couponInfo: '電子票即用' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-002', name: '新加坡聖淘沙 環球影城 + 水上樂園套票', location: '新加坡', currentPrice: 3280, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 28934, couponInfo: '套票優惠' },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-005', name: '曼谷大皇宮 + 臥佛寺 導覽票', location: '泰國・曼谷', currentPrice: 680, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 25670, couponInfo: '含中文導覽' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-003', name: '台北 101 觀景台 電子票', location: '台灣・台北', currentPrice: 600, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 22345, couponInfo: '免排隊' },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-006', name: '巴黎鐵塔 頂層 + 塞納河遊船套票', location: '法國・巴黎', currentPrice: 3800, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 19870, couponInfo: '跳過排隊' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-004', name: '沖繩 美麗海水族館 + 古宇利島套裝', location: '日本・沖繩', currentPrice: 1890, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 17654 },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-007', name: '杜拜 哈里發塔 AT THE TOP 觀景台', location: '杜拜', currentPrice: 2100, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 15432, couponInfo: '限時8折' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-005', name: '濟州島 樂天世界 + 城山日出峰套票', location: '韓國・濟州', currentPrice: 1480, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 13210 },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-008', name: '羅馬 競技場 + 梵蒂岡博物館 跳過排隊票', location: '義大利・羅馬', currentPrice: 2800, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 11987, couponInfo: '跳過排隊' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-006', name: '清邁 大象自然公園 半日體驗', location: '泰國・清邁', currentPrice: 1980, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 10543 },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-009', name: '澳門 纜車 + 大熊貓館 一日套票', location: '澳門', currentPrice: 890, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 9876, couponInfo: '含午餐' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-007', name: '吉隆坡 雙子塔觀景台 電子票', location: '馬來西亞・吉隆坡', currentPrice: 560, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 8765 },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-010', name: '紐約 帝國大廈 102樓觀景台 快速通關', location: '美國・紐約', currentPrice: 3200, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 7654, couponInfo: '免排隊' },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-008', name: '峇里島 烏布梯田 + 聖泉廟 一日遊', location: '印尼・峇里島', currentPrice: 1280, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 6543 },
  { platform: 'klook', category: 'attraction', externalId: 'k-attr-011', name: '倫敦 大英博物館 + 泰特現代美術館 導覽', location: '英國・倫敦', currentPrice: 1800, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 5432 },
  { platform: 'kkday', category: 'attraction', externalId: 'kk-attr-009', name: '台南 奇美博物館 + 台江國家公園 一日遊', location: '台灣・台南', currentPrice: 890, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 4321, couponInfo: '含午餐' },

  // ── 一日遊/行程 ─────────────────────────────────────────
  { platform: 'klook', category: 'tours', externalId: 'k-tour-001', name: '東京一日遊：淺草 + 秋葉原 + 台場 中文導遊', location: '日本・東京', currentPrice: 2800, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 45670, couponInfo: '含午餐' },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-001', name: '首爾 DMZ 非武裝地帶 半日遊 中文', location: '韓國・首爾', currentPrice: 1580, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 38901 },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-002', name: '曼谷 水上市場 + 大城 古都 一日遊', location: '泰國・曼谷', currentPrice: 1280, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 34560, couponInfo: '含接送' },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-002', name: '峇里島 火山日出 + 溫泉 一日遊', location: '印尼・峇里島', currentPrice: 1980, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 29870, couponInfo: '含早餐' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-003', name: '京都 嵐山竹林 + 伏見稻荷 一日遊 中文', location: '日本・京都', currentPrice: 3200, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 26543 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-003', name: '胡志明市 湄公河 一日遊 中文導遊', location: '越南・胡志明', currentPrice: 980, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 23456, couponInfo: '含午餐接送' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-004', name: '台灣 太魯閣國家公園 一日遊（台北出發）', location: '台灣・花蓮', currentPrice: 1980, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 20123 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-004', name: '普吉島 PP 島 + 瑪雅灣 快艇一日遊', location: '泰國・普吉', currentPrice: 2480, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 18901, couponInfo: '含午餐' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-005', name: '杜拜 沙漠衝沙 + 烤肉之夜 一日遊', location: '杜拜', currentPrice: 2800, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 16789 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-005', name: '沖繩 美麗海潛水體驗 + 古宇利島 一日遊', location: '日本・沖繩', currentPrice: 2980, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 14567, couponInfo: '含設備' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-006', name: '巴塞隆納 高第建築 一日遊（聖家堂+奎爾公園）', location: '西班牙・巴塞隆納', currentPrice: 3500, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 12345 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-006', name: '清邁 烹飪課程 半日 學泰式料理', location: '泰國・清邁', currentPrice: 1280, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 10234, couponInfo: '含食材' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-007', name: '吉隆坡 一日遊：雙子塔 + 黑風洞 + 茨廠街', location: '馬來西亞・吉隆坡', currentPrice: 1480, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 9012 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-007', name: '冰島 北極光追蹤 Super Jeep 夜間之旅', location: '冰島・雷克雅維克', currentPrice: 5800, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 7890 },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-008', name: '紐西蘭 皇后鎮 高空跳傘 15,000ft', location: '紐西蘭・皇后鎮', currentPrice: 8900, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 6789, couponInfo: '含GoPro拍攝' },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-008', name: '希臘 聖托里尼 卡爾德拉 帆船日落之旅', location: '希臘・聖托里尼', currentPrice: 4200, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 5678, couponInfo: '含晚餐' },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-009', name: '越南 下龍灣 2日1夜豪華遊船', location: '越南・下龍灣', currentPrice: 6800, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 4567, couponInfo: '含艙房餐點' },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-009', name: '摩洛哥 撒哈拉沙漠 2日1夜帳篷露營', location: '摩洛哥', currentPrice: 7200, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 3456 },
  { platform: 'klook', category: 'tours', externalId: 'k-tour-010', name: '台灣 日月潭 + 埔里酒廠 一日遊（台中出發）', location: '台灣・南投', currentPrice: 1580, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 2345 },
  { platform: 'kkday', category: 'tours', externalId: 'kk-tour-010', name: '秘魯 馬丘比丘 一日遊（庫斯科出發）', location: '秘魯・馬丘比丘', currentPrice: 5600, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 1890 },

  // ── 交通接駁 ─────────────────────────────────────────────
  { platform: 'klook', category: 'transport', externalId: 'k-tr-001', name: '日本 JR Pass 7日全國通票（新幹線無限搭）', location: '日本全國', currentPrice: 14800, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 67890, couponInfo: '電子兌換' },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-001', name: '韓國 T-Money 交通卡（含$100餘額）', location: '韓國全國', currentPrice: 380, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 54321 },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-002', name: '成田機場 ⇄ 東京市區 利木津巴士 單程', location: '日本・東京', currentPrice: 590, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 43210, couponInfo: '免預約費' },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-002', name: '桃園機場 ⇄ 台北市區 接送服務 24小時', location: '台灣・台北', currentPrice: 680, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 38901, couponInfo: '專車接送' },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-003', name: '香港 機場快線 來回票（含市區預辦登機）', location: '香港', currentPrice: 680, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 32456 },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-003', name: '首爾 仁川機場 ⇄ 市區 KAL 利木津 單程', location: '韓國・首爾', currentPrice: 490, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 28765 },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-004', name: '新加坡 地鐵 EZ-Link 卡（含$15餘額）', location: '新加坡', currentPrice: 450, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 25432 },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-004', name: '曼谷 蘇旺納蓬 ⇄ 市區 機場巴士', location: '泰國・曼谷', currentPrice: 180, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 21098, couponInfo: '即買即用' },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-005', name: '峇里島 包車一日遊（司機+車）8小時', location: '印尼・峇里島', currentPrice: 1280, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 18765, couponInfo: '中文司機' },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-005', name: '日本 東京 Suica 西瓜卡（含$500餘額）', location: '日本・東京', currentPrice: 1200, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 15432 },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-006', name: '台灣 高鐵 3日自由行套票（不限次數）', location: '台灣全線', currentPrice: 3400, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 12345, couponInfo: '外籍旅客限定' },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-006', name: '歐洲 Eurail Pass 15日 36國通票', location: '歐洲全區', currentPrice: 28000, commissionRate: 4.5, cookieDays: 30, cumulativeSold: 9876, couponInfo: '早鳥優惠' },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-007', name: '吉隆坡 KLIA Ekspres 機場快線 來回票', location: '馬來西亞・吉隆坡', currentPrice: 480, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 7654 },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-007', name: '普吉島 機場 ⇄ 巴東海灘 VIP 接送', location: '泰國・普吉', currentPrice: 680, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 6543, couponInfo: '含行李' },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-008', name: '倫敦 地鐵 Oyster 卡（含$£10餘額）', location: '英國・倫敦', currentPrice: 980, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 5432 },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-008', name: '沖繩 OTS 租車 7天（含保險）', location: '日本・沖繩', currentPrice: 4200, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 4321, couponInfo: '免費升等' },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-009', name: '杜拜 Marina 遊艇私人租船 2小時', location: '杜拜', currentPrice: 3800, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 3210 },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-009', name: '澳洲 悉尼 渡輪 Opal 卡（含$AU20餘額）', location: '澳洲・悉尼', currentPrice: 560, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 2345 },
  { platform: 'klook', category: 'transport', externalId: 'k-tr-010', name: '越南 胡志明市 ⇄ 美奈 臥鋪巴士 單程', location: '越南', currentPrice: 380, commissionRate: 9.0, cookieDays: 30, cumulativeSold: 1987, couponInfo: '最後幾席' },
  { platform: 'kkday', category: 'transport', externalId: 'kk-tr-010', name: '希臘 雅典 機場 ⇄ 市區 私人接送', location: '希臘・雅典', currentPrice: 980, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 1543 },

  // ── 美食體驗 ─────────────────────────────────────────────
  { platform: 'klook', category: 'food', externalId: 'k-food-001', name: '東京 黑毛和牛燒肉吃到飽 新宿店', location: '日本・東京', currentPrice: 2200, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 34560, couponInfo: '120分鐘暢飲' },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-001', name: '首爾 韓定食 5道菜 米其林推薦餐廳', location: '韓國・首爾', currentPrice: 1980, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 28901, couponInfo: '免排隊' },
  { platform: 'klook', category: 'food', externalId: 'k-food-002', name: '曼谷 泰式料理烹飪課程（半日）市場採買', location: '泰國・曼谷', currentPrice: 1280, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 23456, couponInfo: '含食材' },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-002', name: '台北 鼎泰豐 信義店 排隊代訂 + 導覽', location: '台灣・台北', currentPrice: 480, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 19870, couponInfo: '免排隊' },
  { platform: 'klook', category: 'food', externalId: 'k-food-003', name: '大阪 道頓堀 街頭美食 導覽之旅', location: '日本・大阪', currentPrice: 1580, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 16789 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-003', name: '峇里島 烹飪課程 + 有機農場參觀 半日', location: '印尼・峇里島', currentPrice: 1480, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 13456, couponInfo: '含接送' },
  { platform: 'klook', category: 'food', externalId: 'k-food-004', name: '新加坡 霍克中心 小吃導覽 3小時', location: '新加坡', currentPrice: 1200, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 11234 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-004', name: '巴黎 法式廚藝課程 半日（含酒窖參觀）', location: '法國・巴黎', currentPrice: 4800, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 8901, couponInfo: '含食材' },
  { platform: 'klook', category: 'food', externalId: 'k-food-005', name: '清邁 夜市美食 + 廟宇 夜間導覽', location: '泰國・清邁', currentPrice: 890, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 7654 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-005', name: '首爾 韓式泡菜製作體驗 + 韓服試穿', location: '韓國・首爾', currentPrice: 980, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 6543, couponInfo: '帶走成品' },
  { platform: 'klook', category: 'food', externalId: 'k-food-006', name: '義大利 佛羅倫斯 手工義大利麵課程', location: '義大利・佛羅倫斯', currentPrice: 3200, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 5432 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-006', name: '東京 築地市場 早晨美食導覽 + 壽司體驗', location: '日本・東京', currentPrice: 2800, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 4321, couponInfo: '早場6點出發' },
  { platform: 'klook', category: 'food', externalId: 'k-food-007', name: '紐約 高端餐廳 Fine Dining 3道菜體驗', location: '美國・紐約', currentPrice: 5800, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 3210 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-007', name: '台南 府城小吃 深度導覽 5個攤位', location: '台灣・台南', currentPrice: 680, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 2890 },
  { platform: 'klook', category: 'food', externalId: 'k-food-008', name: '吉隆坡 夜市 + 茨廠街 美食之旅 中文導覽', location: '馬來西亞・吉隆坡', currentPrice: 890, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 2345 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-008', name: '維也納 傳統奧式餐廳 音樂之夜晚餐', location: '奧地利・維也納', currentPrice: 4200, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 1987 },
  { platform: 'klook', category: 'food', externalId: 'k-food-009', name: '胡志明市 越式法國麵包 街頭小吃體驗', location: '越南・胡志明', currentPrice: 580, commissionRate: 9.0, cookieDays: 30, cumulativeSold: 1654 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-009', name: '香港 米其林一星 午間套餐（避開排隊）', location: '香港', currentPrice: 2800, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 1432, couponInfo: '免等位' },
  { platform: 'klook', category: 'food', externalId: 'k-food-010', name: '摩洛哥 馬拉喀什 香料市場 + 傳統料理課', location: '摩洛哥・馬拉喀什', currentPrice: 2400, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 1234 },
  { platform: 'kkday', category: 'food', externalId: 'kk-food-010', name: '泰國 清萊 白廟 + 農場咖啡廳 一日遊', location: '泰國・清萊', currentPrice: 1480, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 987 },

  // ── 戶外冒險 ─────────────────────────────────────────────
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-001', name: '紐西蘭 皇后鎮 高空跳傘 15,000英尺', location: '紐西蘭・皇后鎮', currentPrice: 8900, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 23450, couponInfo: '含GoPro' },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-001', name: '峇里島 海底漫步 + 珊瑚礁浮潛 套裝', location: '印尼・峇里島', currentPrice: 1980, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 19870, couponInfo: '含設備' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-002', name: '夏威夷 北岸 跳傘 + 海豚灣浮潛 套票', location: '美國・夏威夷', currentPrice: 9800, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 16789 },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-002', name: '台灣 太魯閣 溯溪 + 獨木舟 半日體驗', location: '台灣・花蓮', currentPrice: 1580, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 13456, couponInfo: '含教練' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-003', name: '泰國 皮皮島 潛水 PADI 開放水域課程 3天', location: '泰國・皮皮島', currentPrice: 7800, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 10234, couponInfo: '含證照' },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-003', name: '挪威 峽灣 皮划艇 + 露營 2日1夜', location: '挪威・峽灣', currentPrice: 12000, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 7890 },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-004', name: '冰島 冰川健行 + 冰洞探索 一日遊', location: '冰島', currentPrice: 8500, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 6543, couponInfo: '含裝備' },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-004', name: '沖繩 深潛體驗 + 珊瑚礁 半日', location: '日本・沖繩', currentPrice: 2480, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 5432, couponInfo: '含水下拍攝' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-005', name: '肯亞 馬賽馬拉 熱氣球 + 野生動物 日出之旅', location: '肯亞', currentPrice: 18000, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 4321, couponInfo: '含早餐' },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-005', name: '台灣 墾丁 SUP 立槳衝浪 體驗課', location: '台灣・屏東', currentPrice: 980, commissionRate: 8.5, cookieDays: 30, cumulativeSold: 3456, couponInfo: '初學可報' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-006', name: '菲律賓 薄荷島 巧克力山 + 河螢 一日遊', location: '菲律賓・薄荷島', currentPrice: 2200, commissionRate: 8.0, cookieDays: 30, cumulativeSold: 2987 },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-006', name: '秘魯 的喀喀湖 蘆葦島 半日獨木舟', location: '秘魯', currentPrice: 2800, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 2345 },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-007', name: '澳洲 大堡礁 半日浮潛 + 玻璃船底觀珊瑚', location: '澳洲・凱恩斯', currentPrice: 3200, commissionRate: 6.5, cookieDays: 30, cumulativeSold: 1987 },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-007', name: '日本 富士山 五合目 健行 + 吉田線 一日', location: '日本・富士山', currentPrice: 3500, commissionRate: 7.0, cookieDays: 30, cumulativeSold: 1654 },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-008', name: '坦尚尼亞 吉力馬扎羅山 6日攀登行程', location: '坦尚尼亞', currentPrice: 68000, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 432, couponInfo: '含嚮導' },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-008', name: '台灣 花蓮 泛舟 + 烤肉 一日遊', location: '台灣・花蓮', currentPrice: 1280, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 1234, couponInfo: '含設備午餐' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-009', name: '加拿大 班夫 狗拉雪橇 + 冰川健行 2日', location: '加拿大・班夫', currentPrice: 15000, commissionRate: 5.5, cookieDays: 30, cumulativeSold: 987 },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-009', name: '馬爾地夫 私人泳池別墅 + 浮潛套裝 3日', location: '馬爾地夫', currentPrice: 45000, commissionRate: 5.0, cookieDays: 30, cumulativeSold: 789, couponInfo: '含早晚餐' },
  { platform: 'klook', category: 'outdoor', externalId: 'k-out-010', name: '以色列 死海 泥漿浴 + 漂浮體驗 半日', location: '以色列・死海', currentPrice: 1800, commissionRate: 7.5, cookieDays: 30, cumulativeSold: 654 },
  { platform: 'kkday', category: 'outdoor', externalId: 'kk-out-010', name: '亞馬遜 叢林 野生動物觀察 3日探險', location: '巴西・亞馬遜', currentPrice: 28000, commissionRate: 6.0, cookieDays: 30, cumulativeSold: 321 },
];

const PLATFORM_EMOJI: Record<string, string> = { klook: '🟠', kkday: '🔵' };
const CATEGORY_PATH: Record<TravelCategory, string[]> = {
  attraction: ['旅遊票券', '景點門票'],
  tours:      ['旅遊票券', '一日遊'],
  transport:  ['旅遊票券', '交通接駁'],
  food:       ['旅遊票券', '美食體驗'],
  outdoor:    ['旅遊票券', '戶外冒險'],
};

function toProduct(raw: RawTravel, index: number): Product {
  return {
    id:             `${raw.platform}-${raw.externalId}`,
    platform:       raw.platform,
    externalId:     raw.externalId,
    name:           raw.name,
    imageUrl:       '',
    originalUrl:    '#',
    affiliateUrl:   '#',
    currentPrice:   raw.currentPrice,
    currency:       'TWD',
    shopName:       `${PLATFORM_EMOJI[raw.platform]} ${raw.location}`,
    categoryPath:   CATEGORY_PATH[raw.category],
    commissionRate: raw.commissionRate,
    commissionTier: raw.commissionRate >= 8 ? 'ams_boosted' : raw.commissionRate >= 6.5 ? 'limited_promo' : 'standard',
    cookieDays:     raw.cookieDays,
    estimatedEarn:  calcEstimatedEarn(raw.currentPrice, raw.commissionRate),
    rankPosition:   index + 1,
    cumulativeSold: raw.cumulativeSold,
    score:          raw.cumulativeSold,
    couponInfo:     raw.couponInfo,
    lastSyncedAt:   new Date(Date.now() - 3600000).toISOString(),
  };
}

export function getMockTravelProducts(
  category: string,
  sortBy: 'sales_growth' | 'commission_rate' | 'roi' = 'sales_growth',
  limit = 20
): Product[] {
  const filtered = category === 'all'
    ? RAW
    : RAW.filter((p) => p.category === category);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'commission_rate') return b.commissionRate - a.commissionRate;
    if (sortBy === 'roi') return (b.currentPrice * b.commissionRate) - (a.currentPrice * a.commissionRate);
    return b.cumulativeSold - a.cumulativeSold;
  });

  return sorted.slice(0, limit).map((raw, i) => toProduct(raw, i));
}
