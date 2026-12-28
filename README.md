# 🏮 臺灣客語字音字形訓練平台（國小・國中語文競賽）

> 專為全國語文競賽「臺灣客語字音字形」國小・國中選手與指導老師打造的免費培訓道場｜四縣腔 400 題＋海陸腔 400 題（共 800 題）教育部《臺灣客語辭典》審訂題庫・官典真人發音・雙腔動態客語拼音鍵盤・九宮格盲寫自評・80 組雙胞胎對決・15 分鐘 200 題模擬考與直書紙本卷

🌐 **線上正式版（四縣腔）**：[https://cagoooo.github.io/HakkaPhonics/?dialect=sixian](https://cagoooo.github.io/HakkaPhonics/?dialect=sixian)
🌊 **海陸腔直達入口**：[https://cagoooo.github.io/HakkaPhonics/?dialect=hailu](https://cagoooo.github.io/HakkaPhonics/?dialect=hailu)
🎓 **國中組（四縣腔）直達**：[https://cagoooo.github.io/HakkaPhonics/?dialect=sixian&level=junior](https://cagoooo.github.io/HakkaPhonics/?dialect=sixian&level=junior)

---

## ✨ 核心特色

- **🗣️ 四縣腔・海陸腔雙腔即時切換（架構預留大埔・饒平・詔安擴充）**
  - 四縣腔 6 調（陰平 `ˊ` / 陽平 `ˇ` / 上聲 `ˋ` / 去聲無調 / 陰入 `ˋ` / 陽入無調）與海陸腔 7 調（陰平 `ˋ` / 陽平無調 / 上聲 `ˊ` / 陰去 `ˇ` / 陽去 `+` / 陰入無調 / 陽入 `ˋ`）完全分流
  - 每腔含國小組 200 題＋國中組 200 題，每腔每組皆能獨立抽出不重複的 200 題正式模擬考卷
- **🔊 串接教育部《臺灣客語辭典》官方真人發音**
  - 直接播放教育部原始 MP3 網址（不轉檔不改作）；字音題作答前隱藏播放鈕防止破題，揭曉解析、字形題、錯字本與閃卡皆可點播跟讀
- **⌨️ 客語拼音＋調型動態拼組特訓**
  - 依四縣／海陸腔自動切換合法聲母（海陸含 `zh/ch/sh/rh`）、韻母分組（開尾／鼻尾 `-m/-n/-ng`／入聲 `-b/-d/-g`）與本腔調型符號，也支援鍵盤直接輸入
- **✍️ 客語本字・九宮格盲寫自評**
  - 預設隱藏四選一選項，只看客語拼音（可聽詞音）手寫本字，寫完直接疊加紅字標準標楷體比對不清空筆跡，再自評收錄錯字本
- **🎵 聲調與入聲韻尾對決（40 組）＋ 🧩 客語本字形近對決（40 組）**
  - 同字異讀與同音本字成對並列 PK，附官典發音、九宮格練寫與結算錯組一鍵重練
- **🖨️ 15 分鐘 200 題全國賽紙本模擬卷中心**
  - 原生 `@media print` 標楷體排版，支援橫書四欄／直書右至左、教師紅字解答卷、純標音／純漢字 100 題衝刺卷、個人錯字加強卷與外校自訂抬頭校名

---

## 📖 資料來源與授權聲明

本站內建客語詞目、音讀、原始釋義與線上串流發音皆取材自中華民國教育部《臺灣客語辭典》（[https://hakkadict.moe.edu.tw/](https://hakkadict.moe.edu.tw/)），官方資料依創用 CC「姓名標示－禁止改作 3.0 臺灣」（CC BY-ND 3.0 TW）授權釋出。本站保留官典原始釋義文字與原始 MP3 網址，不轉碼、不改作。

---

## 🛠️ 本機開發與驗證

```bash
npm install
npm test          # Vitest 單元測試與 960 筆教育部客語官典查驗
npm run check     # TypeScript 嚴格型別檢查
npm run gen:assets # 產生 Favicon / PWA / 1200x630 OG 預覽圖
npm run build     # 產出 dist/（含 SW 版本蓋章與 version.json）
```

---

## 🏫 製作團隊

桃園市龍潭區石門國民小學

Made with ❤️ by [阿凱老師](https://cagoooo.github.io/Akai/)
