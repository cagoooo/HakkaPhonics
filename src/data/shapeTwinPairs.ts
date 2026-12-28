import type { GradeLevel, HakkaDialect } from '../types';

export interface ShapeTwinSide {
  phrase: string;
  zhuyin: string;
  answer: string;
  meaning: string;
  word: string;
  wordPinyin: string;
  audioId?: string;
  moeSerial: string;
}

export interface ShapeTwinPair {
  id: string;
  dialect: HakkaDialect;
  level: GradeLevel;
  pairLabel: string;
  a: ShapeTwinSide;
  b: ShapeTwinSide;
  choices: string[];
  memoryTip: string;
}

export const SHAPE_TWIN_PAIRS: ShapeTwinPair[] = [
  {
    "id": "STS01",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "桌 ／ 捉",
    "a": {
      "phrase": "（　）仔",
      "zhuyin": "zogˋ",
      "answer": "桌",
      "meaning": "桌子，上為平面，下有柱子支撐，可在桌面工作或放置物品的家具",
      "word": "桌仔",
      "wordPinyin": "zogˋ eˋ",
      "audioId": "hk0000014761-1-1",
      "moeSerial": "15707"
    },
    "b": {
      "phrase": "（　）痧",
      "zhuyin": "zogˋ",
      "answer": "捉",
      "meaning": "替中暑的人推拿、按摩",
      "word": "捉痧",
      "wordPinyin": "zogˋ saˊ",
      "audioId": "hk0000014756-1-1",
      "moeSerial": "15702"
    },
    "choices": [
      "桌",
      "捉",
      "酌",
      "塑"
    ],
    "memoryTip": "兩字在四縣腔都讀 zogˋ：「桌仔」用「桌」（桌子，上為平面，下有柱子支撐，可在桌面…），「捉痧」用「捉」（替中暑的人推拿、按摩）"
  },
  {
    "id": "STS02",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "煞 ／ 設",
    "a": {
      "phrase": "（　）猛",
      "zhuyin": "sadˋ",
      "answer": "煞",
      "meaning": "努力、勤奮",
      "word": "煞猛",
      "wordPinyin": "sadˋ mangˊ",
      "audioId": "hk0000010989-1-1",
      "moeSerial": "12983"
    },
    "b": {
      "phrase": "（　）備",
      "zhuyin": "sadˋ",
      "answer": "設",
      "meaning": "建築或器物的設置或配備",
      "word": "設備",
      "wordPinyin": "sadˋ pi",
      "audioId": "hk0000010979-1-1",
      "moeSerial": "12975"
    },
    "choices": [
      "煞",
      "設",
      "薩",
      "殺"
    ],
    "memoryTip": "兩字在四縣腔都讀 sadˋ：「煞猛」用「煞」（努力、勤奮），「設備」用「設」（建築或器物的設置或配備）"
  },
  {
    "id": "STS03",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "身 ／ 升",
    "a": {
      "phrase": "洗（　）",
      "zhuyin": "siinˊ",
      "answer": "身",
      "meaning": "洗澡",
      "word": "洗身",
      "wordPinyin": "seˋ siinˊ",
      "audioId": "hk0000011263-1-1",
      "moeSerial": "13177"
    },
    "b": {
      "phrase": "高（　）",
      "zhuyin": "siinˊ",
      "answer": "升",
      "meaning": "提高地位、職位或階級",
      "word": "高升",
      "wordPinyin": "goˊ siinˊ",
      "audioId": "hk0000004305-1-1",
      "moeSerial": "8104"
    },
    "choices": [
      "身",
      "升",
      "紳",
      "申"
    ],
    "memoryTip": "兩字在四縣腔都讀 siinˊ：「洗身」用「身」（洗澡），「高升」用「升」（提高地位、職位或階級）"
  },
  {
    "id": "STS04",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "整 ／ 疹",
    "a": {
      "phrase": "（　）齊",
      "zhuyin": "ziinˋ",
      "answer": "整",
      "meaning": "排列的很有條理",
      "word": "整齊",
      "wordPinyin": "ziinˋ ceˇ",
      "audioId": "hk0000014622-1-1",
      "moeSerial": "15607"
    },
    "b": {
      "phrase": "麻（　）",
      "zhuyin": "ziinˋ",
      "answer": "疹",
      "meaning": "病名",
      "word": "麻疹",
      "wordPinyin": "maˇ ziinˋ",
      "audioId": "hk0000008221-1-1",
      "moeSerial": "10976"
    },
    "choices": [
      "整",
      "疹",
      "鎮",
      "振"
    ],
    "memoryTip": "兩字在四縣腔都讀 ziinˋ：「整齊」用「整」（排列的很有條理），「麻疹」用「疹」（病名）"
  },
  {
    "id": "STS05",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "徼 ／ 狗",
    "a": {
      "phrase": "賭（　）",
      "zhuyin": "gieuˋ",
      "answer": "徼",
      "meaning": "賭博",
      "word": "賭徼",
      "wordPinyin": "duˋ gieuˋ",
      "audioId": "hk0000002505-1-1",
      "moeSerial": "6837"
    },
    "b": {
      "phrase": "（　）仔",
      "zhuyin": "gieuˋ",
      "answer": "狗",
      "meaning": "食肉犬科動物的通稱",
      "word": "狗仔",
      "wordPinyin": "gieuˋ eˋ",
      "audioId": "hk0000004029-1-1",
      "moeSerial": "7914"
    },
    "choices": [
      "徼",
      "狗",
      "垢",
      "枸"
    ],
    "memoryTip": "兩字在四縣腔都讀 gieuˋ：「賭徼」用「徼」（賭博），「狗仔」用「狗」（食肉犬科動物的通稱）"
  },
  {
    "id": "STS06",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "枝 ／ 脂",
    "a": {
      "phrase": "荔（　）",
      "zhuyin": "ziiˊ",
      "answer": "枝",
      "meaning": "植物名",
      "word": "荔枝",
      "wordPinyin": "liˋ ziiˊ",
      "audioId": "hk0000007483-1-1",
      "moeSerial": "10442"
    },
    "b": {
      "phrase": "胭（　）",
      "zhuyin": "ziiˊ",
      "answer": "脂",
      "meaning": "紅色系列的化妝用品",
      "word": "胭脂",
      "wordPinyin": "ienˊ ziiˊ",
      "audioId": "hk0000005916-1-1",
      "moeSerial": "9284"
    },
    "choices": [
      "枝",
      "脂",
      "眵",
      "滋"
    ],
    "memoryTip": "兩字在四縣腔都讀 ziiˊ：「荔枝」用「枝」（植物名），「胭脂」用「脂」（紅色系列的化妝用品）"
  },
  {
    "id": "STS07",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "甘 ／ 柑",
    "a": {
      "phrase": "（　）心",
      "zhuyin": "gamˊ",
      "answer": "甘",
      "meaning": "心甘情願",
      "word": "甘心",
      "wordPinyin": "gamˊ ximˊ",
      "audioId": "hk0000003498-1-1",
      "moeSerial": "7527"
    },
    "b": {
      "phrase": "（　）仔",
      "zhuyin": "gamˊ",
      "answer": "柑",
      "meaning": "橘子",
      "word": "柑仔",
      "wordPinyin": "gamˊ eˋ",
      "audioId": "hk0000003502-1-1",
      "moeSerial": "7531"
    },
    "choices": [
      "甘",
      "柑",
      "疳",
      "監"
    ],
    "memoryTip": "兩字在四縣腔都讀 gamˊ：「甘心」用「甘」（心甘情願），「柑仔」用「柑」（橘子）"
  },
  {
    "id": "STS08",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "同 ／ 桐",
    "a": {
      "phrase": "（　）人",
      "zhuyin": "tungˇ",
      "answer": "同",
      "meaning": "替人",
      "word": "同人",
      "wordPinyin": "tungˇ nginˇ",
      "audioId": "hk0000013312-1-1",
      "moeSerial": "14591"
    },
    "b": {
      "phrase": "油（　）花",
      "zhuyin": "tungˇ",
      "answer": "桐",
      "meaning": "植物名",
      "word": "油桐花",
      "wordPinyin": "iuˇ tungˇ faˊ",
      "audioId": "hk0000006288-1-1",
      "moeSerial": "9562"
    },
    "choices": [
      "同",
      "桐",
      "痌",
      "筒"
    ],
    "memoryTip": "兩字在四縣腔都讀 tungˇ：「同人」用「同」（替人），「油桐花」用「桐」（植物名）"
  },
  {
    "id": "STS09",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "肚 ／ 貯",
    "a": {
      "phrase": "（　）屎",
      "zhuyin": "duˋ",
      "answer": "肚",
      "meaning": "肚子",
      "word": "肚屎",
      "wordPinyin": "duˋ siiˋ",
      "audioId": "hk0000002485-1-1",
      "moeSerial": "6822"
    },
    "b": {
      "phrase": "（　）等",
      "zhuyin": "duˋ",
      "answer": "貯",
      "meaning": "儲存著、放置著",
      "word": "貯等",
      "wordPinyin": "duˋ denˋ",
      "audioId": "hk0000002495-1-1",
      "moeSerial": "6830"
    },
    "choices": [
      "肚",
      "貯",
      "賭",
      "堵"
    ],
    "memoryTip": "兩字在四縣腔都讀 duˋ：「肚屎」用「肚」（肚子），「貯等」用「貯」（儲存著、放置著）"
  },
  {
    "id": "STS10",
    "dialect": "sixian",
    "level": "elementary",
    "pairLabel": "右 ／ 柚",
    "a": {
      "phrase": "（　）手",
      "zhuyin": "iu",
      "answer": "右",
      "meaning": "右邊的手",
      "word": "右手",
      "wordPinyin": "iu suˋ",
      "audioId": "hk0000006312-1-1",
      "moeSerial": "9580"
    },
    "b": {
      "phrase": "（　）仔",
      "zhuyin": "iu",
      "answer": "柚",
      "meaning": "植物名",
      "word": "柚仔",
      "wordPinyin": "iu eˋ",
      "audioId": "hk0000006322-1-1",
      "moeSerial": "9586"
    },
    "choices": [
      "右",
      "柚",
      "幼",
      "佑"
    ],
    "memoryTip": "兩字在四縣腔都讀 iu：「右手」用「右」（右邊的手），「柚仔」用「柚」（植物名）"
  },
  {
    "id": "STS11",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "魚 ／ 你",
    "a": {
      "phrase": "（　）仔",
      "zhuyin": "ngˇ",
      "answer": "魚",
      "meaning": "魚",
      "word": "魚仔",
      "wordPinyin": "ngˇ eˋ",
      "audioId": "hk0000009124-1-1",
      "moeSerial": "11656"
    },
    "b": {
      "phrase": "（　）兜",
      "zhuyin": "ngˇ",
      "answer": "你",
      "meaning": "你們",
      "word": "你兜",
      "wordPinyin": "ngˇ deuˊ",
      "audioId": "hk0000009118-1-1",
      "moeSerial": "11652"
    },
    "choices": [
      "魚",
      "你",
      "梧",
      "漁"
    ],
    "memoryTip": "兩字在四縣腔都讀 ngˇ：「魚仔」用「魚」（魚），「你兜」用「你」（你們）"
  },
  {
    "id": "STS12",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "朝 ／ 蕉",
    "a": {
      "phrase": "食（　）",
      "zhuyin": "zeuˊ",
      "answer": "朝",
      "meaning": "吃早飯、吃早餐",
      "word": "食朝",
      "wordPinyin": "siid zeuˊ",
      "audioId": "hk0000011715-1-1",
      "moeSerial": "13494"
    },
    "b": {
      "phrase": "（　）嶺",
      "zhuyin": "zeuˊ",
      "answer": "蕉",
      "meaning": "縣名",
      "word": "蕉嶺",
      "wordPinyin": "zeuˊ liangˊ",
      "audioId": "hk0000014400-1-1",
      "moeSerial": "15425"
    },
    "choices": [
      "朝",
      "蕉",
      "椒",
      "招"
    ],
    "memoryTip": "兩字在四縣腔都讀 zeuˊ：「食朝」用「朝」（吃早飯、吃早餐），「蕉嶺」用「蕉」（縣名）"
  },
  {
    "id": "STS13",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "光 ／ 江",
    "a": {
      "phrase": "月（　）",
      "zhuyin": "gongˊ",
      "answer": "光",
      "meaning": "月亮",
      "word": "月光",
      "wordPinyin": "ngied gongˊ",
      "audioId": "hk0000009435-1-1",
      "moeSerial": "11877"
    },
    "b": {
      "phrase": "（　）山",
      "zhuyin": "gongˊ",
      "answer": "江",
      "meaning": "原指江河與山岳",
      "word": "江山",
      "wordPinyin": "gongˊ sanˊ",
      "audioId": "hk0000004507-1-1",
      "moeSerial": "8250"
    },
    "choices": [
      "光",
      "江",
      "扛",
      "缸"
    ],
    "memoryTip": "兩字在四縣腔都讀 gongˊ：「月光」用「光」（月亮），「江山」用「江」（原指江河與山岳）"
  },
  {
    "id": "STS14",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "誠 ／ 臣",
    "a": {
      "phrase": "（　）懇",
      "zhuyin": "siinˇ",
      "answer": "誠",
      "meaning": "真實而懇切",
      "word": "誠懇",
      "wordPinyin": "siinˇ kienˋ",
      "audioId": "hk0000011844-1-1",
      "moeSerial": "13585"
    },
    "b": {
      "phrase": "君（　）",
      "zhuyin": "siinˇ",
      "answer": "臣",
      "meaning": "指君王和臣子",
      "word": "君臣",
      "wordPinyin": "giunˊ siinˇ",
      "audioId": "hk0000004248-1-1",
      "moeSerial": "8065"
    },
    "choices": [
      "誠",
      "臣",
      "晨",
      "辰"
    ],
    "memoryTip": "兩字在四縣腔都讀 siinˇ：「誠懇」用「誠」（真實而懇切），「君臣」用「臣」（指君王和臣子）"
  },
  {
    "id": "STS15",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "留 ／ 流",
    "a": {
      "phrase": "強（　）",
      "zhuyin": "liuˇ",
      "answer": "留",
      "meaning": "以強力脅迫等方式硬把人或物留置下來",
      "word": "強留",
      "wordPinyin": "kiongˇ liuˇ",
      "audioId": "hk0000006996-1-1",
      "moeSerial": "10082"
    },
    "b": {
      "phrase": "寒（　）",
      "zhuyin": "liuˇ",
      "answer": "流",
      "meaning": "從高緯度地區向低緯度地區流動的冷空氣",
      "word": "寒流",
      "wordPinyin": "honˇ liuˇ",
      "audioId": "hk0000005596-1-1",
      "moeSerial": "9024"
    },
    "choices": [
      "留",
      "流",
      "硫",
      "榴"
    ],
    "memoryTip": "兩字在四縣腔都讀 liuˇ：「強留」用「留」（以強力脅迫等方式硬把人或物留置下來），「寒流」用「流」（從高緯度地區向低緯度地區流動的冷空氣）"
  },
  {
    "id": "STS16",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "細 ／ 婿",
    "a": {
      "phrase": "仔（　）",
      "zhuyin": "se",
      "answer": "細",
      "meaning": "因細心周到而令人感謝，引申為「謝謝」",
      "word": "仔細",
      "wordPinyin": "ziiˋ se",
      "audioId": "hk0000014494-1-1",
      "moeSerial": "15493"
    },
    "b": {
      "phrase": "姪（　）",
      "zhuyin": "se",
      "answer": "婿",
      "meaning": "稱謂",
      "word": "姪婿",
      "wordPinyin": "ciid se",
      "audioId": "hk0000001213-1-1",
      "moeSerial": "5858"
    },
    "choices": [
      "細",
      "婿",
      "世",
      "歲"
    ],
    "memoryTip": "兩字在四縣腔都讀 se：「仔細」用「細」（因細心周到而令人感謝，引申為「謝謝」），「姪婿」用「婿」（稱謂）"
  },
  {
    "id": "STS17",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "佩 ／ 鼻",
    "a": {
      "phrase": "（　）帶",
      "zhuyin": "pi",
      "answer": "佩",
      "meaning": "將物品繫掛在身上",
      "word": "佩帶",
      "wordPinyin": "pi dai",
      "audioId": "hk0000010181-1-1",
      "moeSerial": "12400"
    },
    "b": {
      "phrase": "（　）公",
      "zhuyin": "pi",
      "answer": "鼻",
      "meaning": "鼻子",
      "word": "鼻公",
      "wordPinyin": "pi gungˊ",
      "audioId": "hk0000010194-1-1",
      "moeSerial": "12411"
    },
    "choices": [
      "佩",
      "鼻",
      "配",
      "屁"
    ],
    "memoryTip": "兩字在四縣腔都讀 pi：「佩帶」用「佩」（將物品繫掛在身上），「鼻公」用「鼻」（鼻子）"
  },
  {
    "id": "STS18",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "屎 ／ 使",
    "a": {
      "phrase": "肚（　）",
      "zhuyin": "siiˋ",
      "answer": "屎",
      "meaning": "肚子",
      "word": "肚屎",
      "wordPinyin": "duˋ siiˋ",
      "audioId": "hk0000002485-1-1",
      "moeSerial": "6822"
    },
    "b": {
      "phrase": "（　）人",
      "zhuyin": "siiˋ",
      "answer": "使",
      "meaning": "叫別人去做事",
      "word": "使人",
      "wordPinyin": "siiˋ nginˇ",
      "audioId": "hk0000011555-1-1",
      "moeSerial": "13379"
    },
    "choices": [
      "屎",
      "使",
      "駛",
      "士"
    ],
    "memoryTip": "兩字在四縣腔都讀 siiˋ：「肚屎」用「屎」（肚子），「使人」用「使」（叫別人去做事）"
  },
  {
    "id": "STS19",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "公 ／ 工",
    "a": {
      "phrase": "耳（　）",
      "zhuyin": "gungˊ",
      "answer": "公",
      "meaning": "耳朵，人與動物的聽覺器官",
      "word": "耳公",
      "wordPinyin": "ngiˋ gungˊ",
      "audioId": "hk0000009269-1-1",
      "moeSerial": "11766"
    },
    "b": {
      "phrase": "上（　）",
      "zhuyin": "gungˊ",
      "answer": "工",
      "meaning": "開始工作",
      "word": "上工",
      "wordPinyin": "songˊ gungˊ",
      "audioId": "hk0000011981-1-1",
      "moeSerial": "13694"
    },
    "choices": [
      "公",
      "工",
      "功",
      "攻"
    ],
    "memoryTip": "兩字在四縣腔都讀 gungˊ：「耳公」用「公」（耳朵，人與動物的聽覺器官），「上工」用「工」（開始工作）"
  },
  {
    "id": "STS20",
    "dialect": "sixian",
    "level": "junior",
    "pairLabel": "筷 ／ 檜",
    "a": {
      "phrase": "（　）仔",
      "zhuyin": "kuai",
      "answer": "筷",
      "meaning": "筷子",
      "word": "筷仔",
      "wordPinyin": "kuai eˋ",
      "audioId": "hk0000007231-1-1",
      "moeSerial": "10250"
    },
    "b": {
      "phrase": "（　）木",
      "zhuyin": "kuai",
      "answer": "檜",
      "meaning": "植物名",
      "word": "檜木",
      "wordPinyin": "kuai mugˋ",
      "audioId": "hk0000007234-1-1",
      "moeSerial": "10253"
    },
    "choices": [
      "筷",
      "檜",
      "塊",
      "快"
    ],
    "memoryTip": "兩字在四縣腔都讀 kuai：「筷仔」用「筷」（筷子），「檜木」用「檜」（植物名）"
  },
  {
    "id": "STH01",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "油 ／ 遊",
    "a": {
      "phrase": "（　）桐花",
      "zhuyin": "rhiu",
      "answer": "油",
      "meaning": "植物名",
      "word": "油桐花",
      "wordPinyin": "rhiu tung faˋ",
      "audioId": "hk0000006288-1-2",
      "moeSerial": "9587"
    },
    "b": {
      "phrase": "（　）學",
      "zhuyin": "rhiu",
      "answer": "遊",
      "meaning": "到遠地或國外求學",
      "word": "遊學",
      "wordPinyin": "rhiu hogˋ",
      "audioId": "hk0000006303-1-2",
      "moeSerial": "9599"
    },
    "choices": [
      "油",
      "遊",
      "柔",
      "郵"
    ],
    "memoryTip": "兩字在海陸腔都讀 rhiu：「油桐花」用「油」（植物名），「遊學」用「遊」（到遠地或國外求學）"
  },
  {
    "id": "STH02",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "光 ／ 往",
    "a": {
      "phrase": "月（　）",
      "zhuyin": "gongˋ",
      "answer": "光",
      "meaning": "月亮",
      "word": "月光",
      "wordPinyin": "ngiedˋ gongˋ",
      "audioId": "hk0000009435-1-2",
      "moeSerial": "11903"
    },
    "b": {
      "phrase": "流（　）下",
      "zhuyin": "gongˋ",
      "answer": "往",
      "meaning": "液體往下移動；往，為虛詞，無義",
      "word": "流往下",
      "wordPinyin": "lau gongˋ haˋ",
      "audioId": "hk0000007409-1-2",
      "moeSerial": "10412"
    },
    "choices": [
      "光",
      "往",
      "綱",
      "缸"
    ],
    "memoryTip": "兩字在海陸腔都讀 gongˋ：「月光」用「光」（月亮），「流往下」用「往」（液體往下移動；往，為虛詞，無義）"
  },
  {
    "id": "STH03",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "成 ／ 誠",
    "a": {
      "phrase": "促（　）",
      "zhuyin": "shin",
      "answer": "成",
      "meaning": "讓事情成功",
      "word": "促成",
      "wordPinyin": "cug shin",
      "audioId": "hk0000001717-1-2",
      "moeSerial": "6234"
    },
    "b": {
      "phrase": "（　）懇",
      "zhuyin": "shin",
      "answer": "誠",
      "meaning": "真實而懇切",
      "word": "誠懇",
      "wordPinyin": "shin kienˊ",
      "audioId": "hk0000011844-1-2",
      "moeSerial": "13647"
    },
    "choices": [
      "成",
      "誠",
      "神",
      "臣"
    ],
    "memoryTip": "兩字在海陸腔都讀 shin：「促成」用「成」（讓事情成功），「誠懇」用「誠」（真實而懇切）"
  },
  {
    "id": "STH04",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "公 ／ 攻",
    "a": {
      "phrase": "蝦（　）",
      "zhuyin": "gungˋ",
      "answer": "公",
      "meaning": "蝦子",
      "word": "蝦公",
      "wordPinyin": "ha gungˋ",
      "audioId": "hk0000004845-1-2",
      "moeSerial": "8505"
    },
    "b": {
      "phrase": "（　）打",
      "zhuyin": "gungˋ",
      "answer": "攻",
      "meaning": "以武力攻擊敵方",
      "word": "攻打",
      "wordPinyin": "gungˋ daˊ",
      "audioId": "hk0000004813-1-2",
      "moeSerial": "8482"
    },
    "choices": [
      "公",
      "攻",
      "蚣",
      "功"
    ],
    "memoryTip": "兩字在海陸腔都讀 gungˋ：「蝦公」用「公」（蝦子），「攻打」用「攻」（以武力攻擊敵方）"
  },
  {
    "id": "STH05",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "鎮 ／ 整",
    "a": {
      "phrase": "平（　）",
      "zhuyin": "zhinˊ",
      "answer": "鎮",
      "meaning": "城市名",
      "word": "平鎮",
      "wordPinyin": "pin zhinˊ",
      "audioId": "hk0000010289-1-2",
      "moeSerial": "12513"
    },
    "b": {
      "phrase": "（　）齊",
      "zhuyin": "zhinˊ",
      "answer": "整",
      "meaning": "排列的很有條理",
      "word": "整齊",
      "wordPinyin": "zhinˊ ce",
      "audioId": "hk0000014622-1-2",
      "moeSerial": "15704"
    },
    "choices": [
      "鎮",
      "整",
      "疹",
      "賑"
    ],
    "memoryTip": "兩字在海陸腔都讀 zhinˊ：「平鎮」用「鎮」（城市名），「整齊」用「整」（排列的很有條理）"
  },
  {
    "id": "STH06",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "榴 ／ 流",
    "a": {
      "phrase": "（　）槤",
      "zhuyin": "liu",
      "answer": "榴",
      "meaning": "植物名",
      "word": "榴槤",
      "wordPinyin": "liu lien",
      "audioId": "hk0000007804-1-2",
      "moeSerial": "10708"
    },
    "b": {
      "phrase": "寒（　）",
      "zhuyin": "liu",
      "answer": "流",
      "meaning": "從高緯度地區向低緯度地區流動的冷空氣",
      "word": "寒流",
      "wordPinyin": "hon liu",
      "audioId": "hk0000005596-1-2",
      "moeSerial": "9051"
    },
    "choices": [
      "榴",
      "流",
      "琉",
      "溜"
    ],
    "memoryTip": "兩字在海陸腔都讀 liu：「榴槤」用「榴」（植物名），「寒流」用「流」（從高緯度地區向低緯度地區流動的冷空氣）"
  },
  {
    "id": "STH07",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "申 ／ 身",
    "a": {
      "phrase": "（　）時",
      "zhuyin": "shinˋ",
      "answer": "申",
      "meaning": "時辰名",
      "word": "申時",
      "wordPinyin": "shinˋ shi",
      "audioId": "hk0000011775-1-2",
      "moeSerial": "13602"
    },
    "b": {
      "phrase": "洗（　）",
      "zhuyin": "shinˋ",
      "answer": "身",
      "meaning": "洗澡",
      "word": "洗身",
      "wordPinyin": "seˊ shinˋ",
      "audioId": "hk0000011263-1-2",
      "moeSerial": "13228"
    },
    "choices": [
      "申",
      "身",
      "紳",
      "升"
    ],
    "memoryTip": "兩字在海陸腔都讀 shinˋ：「申時」用「申」（時辰名），「洗身」用「身」（洗澡）"
  },
  {
    "id": "STH08",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "懇 ／ 遣",
    "a": {
      "phrase": "誠（　）",
      "zhuyin": "kienˊ",
      "answer": "懇",
      "meaning": "真實而懇切",
      "word": "誠懇",
      "wordPinyin": "shin kienˊ",
      "audioId": "hk0000011844-1-2",
      "moeSerial": "13647"
    },
    "b": {
      "phrase": "差（　）",
      "zhuyin": "kienˊ",
      "answer": "遣",
      "meaning": "分發、派遣工作",
      "word": "差遣",
      "wordPinyin": "caiˋ kienˊ",
      "audioId": "hk0000000911-1-2",
      "moeSerial": "5625"
    },
    "choices": [
      "懇",
      "遣",
      "肯",
      "墾"
    ],
    "memoryTip": "兩字在海陸腔都讀 kienˊ：「誠懇」用「懇」（真實而懇切），「差遣」用「遣」（分發、派遣工作）"
  },
  {
    "id": "STH09",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "豬 ／ 諸",
    "a": {
      "phrase": "（　）肉",
      "zhuyin": "zhuˋ",
      "answer": "豬",
      "meaning": "豬肉",
      "word": "豬肉",
      "wordPinyin": "zhuˋ ngiug",
      "audioId": "hk0000014936-1-2",
      "moeSerial": "15944"
    },
    "b": {
      "phrase": "（　）君",
      "zhuyin": "zhuˋ",
      "answer": "諸",
      "meaning": "各位、列位、每一位",
      "word": "諸君",
      "wordPinyin": "zhuˋ giunˋ",
      "audioId": "hk0000014917-1-2",
      "moeSerial": "15932"
    },
    "choices": [
      "豬",
      "諸",
      "珠",
      "茱"
    ],
    "memoryTip": "兩字在海陸腔都讀 zhuˋ：「豬肉」用「豬」（豬肉），「諸君」用「諸」（各位、列位、每一位）"
  },
  {
    "id": "STH10",
    "dialect": "hailu",
    "level": "elementary",
    "pairLabel": "蒙 ／ 濛",
    "a": {
      "phrase": "承（　）",
      "zhuyin": "mung",
      "answer": "蒙",
      "meaning": "謝謝",
      "word": "承蒙",
      "wordPinyin": "shin mung",
      "audioId": "hk0000011818-1-2",
      "moeSerial": "13630"
    },
    "b": {
      "phrase": "（　）煙",
      "zhuyin": "mung",
      "answer": "濛",
      "meaning": "霧",
      "word": "濛煙",
      "wordPinyin": "mung rhanˋ",
      "audioId": "hk0000008973-1-2",
      "moeSerial": "11561"
    },
    "choices": [
      "蒙",
      "濛",
      "矇",
      "曚"
    ],
    "memoryTip": "兩字在海陸腔都讀 mung：「承蒙」用「蒙」（謝謝），「濛煙」用「濛」（霧）"
  },
  {
    "id": "STH11",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "柑 ／ 監",
    "a": {
      "phrase": "（　）仔",
      "zhuyin": "gamˋ",
      "answer": "柑",
      "meaning": "橘子",
      "word": "柑仔",
      "wordPinyin": "gamˋ er",
      "audioId": "hk0000003502-1-2",
      "moeSerial": "7529"
    },
    "b": {
      "phrase": "（　）人食",
      "zhuyin": "gamˋ",
      "answer": "監",
      "meaning": "強迫、催促他人吃東西",
      "word": "監人食",
      "wordPinyin": "gamˋ ngin shidˋ",
      "audioId": "hk0000003510-1-2",
      "moeSerial": "7537"
    },
    "choices": [
      "柑",
      "監",
      "甘",
      "尷"
    ],
    "memoryTip": "兩字在海陸腔都讀 gamˋ：「柑仔」用「柑」（橘子），「監人食」用「監」（強迫、催促他人吃東西）"
  },
  {
    "id": "STH12",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "童 ／ 桐",
    "a": {
      "phrase": "兒（　）",
      "zhuyin": "tung",
      "answer": "童",
      "meaning": "指未成年的人",
      "word": "兒童",
      "wordPinyin": "rhi tung",
      "audioId": "hk0000005684-1-2",
      "moeSerial": "9124"
    },
    "b": {
      "phrase": "油（　）花",
      "zhuyin": "tung",
      "answer": "桐",
      "meaning": "植物名",
      "word": "油桐花",
      "wordPinyin": "rhiu tung faˋ",
      "audioId": "hk0000006288-1-2",
      "moeSerial": "9587"
    },
    "choices": [
      "童",
      "桐",
      "同",
      "僮"
    ],
    "memoryTip": "兩字在海陸腔都讀 tung：「兒童」用「童」（指未成年的人），「油桐花」用「桐」（植物名）"
  },
  {
    "id": "STH13",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "缺 ／ 客",
    "a": {
      "phrase": "（　）乏",
      "zhuyin": "kied",
      "answer": "缺",
      "meaning": "短少、不足",
      "word": "缺乏",
      "wordPinyin": "kied fadˋ",
      "audioId": "hk0000006840-1-2",
      "moeSerial": "10001"
    },
    "b": {
      "phrase": "（　）觀",
      "zhuyin": "kied",
      "answer": "客",
      "meaning": "觀察或評斷事物的本來面目而不加入個人的好惡或成見",
      "word": "客觀",
      "wordPinyin": "kied gonˋ",
      "audioId": "hk0000006834-1-2",
      "moeSerial": "9996"
    },
    "choices": [
      "缺",
      "客",
      "克",
      "刻"
    ],
    "memoryTip": "兩字在海陸腔都讀 kied：「缺乏」用「缺」（短少、不足），「客觀」用「客」（觀察或評斷事物的本來面目而不加入個人的…）"
  },
  {
    "id": "STH14",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "活 ／ 閥",
    "a": {
      "phrase": "（　）潑",
      "zhuyin": "fadˋ",
      "answer": "活",
      "meaning": "生動自然而不呆板",
      "word": "活潑",
      "wordPinyin": "fadˋ pad",
      "audioId": "hk0000002750-1-2",
      "moeSerial": "7007"
    },
    "b": {
      "phrase": "財（　）",
      "zhuyin": "fadˋ",
      "answer": "閥",
      "meaning": "（貶）在金融、工商業界具有強大經濟勢力的人物或團體",
      "word": "財閥",
      "wordPinyin": "coi fadˋ",
      "audioId": "hk0000001397-1-2",
      "moeSerial": "5996"
    },
    "choices": [
      "活",
      "閥",
      "乏",
      "罰"
    ],
    "memoryTip": "兩字在海陸腔都讀 fadˋ：「活潑」用「活」（生動自然而不呆板），「財閥」用「閥」（（貶）在金融）"
  },
  {
    "id": "STH15",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "剝 ／ 博",
    "a": {
      "phrase": "（　）殼",
      "zhuyin": "bog",
      "answer": "剝",
      "meaning": "去除外殼",
      "word": "剝殼",
      "wordPinyin": "bog hog",
      "audioId": "hk0000000628-1-2",
      "moeSerial": "5436"
    },
    "b": {
      "phrase": "（　）人惱",
      "zhuyin": "bog",
      "answer": "博",
      "meaning": "惹人厭",
      "word": "博人惱",
      "wordPinyin": "bog ngin nauˋ",
      "audioId": "hk0000000633-1-2",
      "moeSerial": "5439"
    },
    "choices": [
      "剝",
      "博",
      "駁",
      "膊"
    ],
    "memoryTip": "兩字在海陸腔都讀 bog：「剝殼」用「剝」（去除外殼），「博人惱」用「博」（惹人厭）"
  },
  {
    "id": "STH16",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "俠 ／ 嗋",
    "a": {
      "phrase": "（　）義",
      "zhuyin": "hiabˋ",
      "answer": "俠",
      "meaning": "抑強扶弱、捨己助人的胸襟或行為",
      "word": "俠義",
      "wordPinyin": "hiabˋ ngi+",
      "audioId": "hk0000005257-1-2",
      "moeSerial": "8812"
    },
    "b": {
      "phrase": "（　）鋼",
      "zhuyin": "hiabˋ",
      "answer": "嗋",
      "meaning": "磁鐵",
      "word": "嗋鋼",
      "wordPinyin": "hiabˋ gongˇ",
      "audioId": "hk0000005262-1-2",
      "moeSerial": "8815"
    },
    "choices": [
      "俠",
      "嗋",
      "脅",
      "協"
    ],
    "memoryTip": "兩字在海陸腔都讀 hiabˋ：「俠義」用「俠」（抑強扶弱、捨己助人的胸襟或行為），「嗋鋼」用「嗋」（磁鐵）"
  },
  {
    "id": "STH17",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "粥 ／ 竹",
    "a": {
      "phrase": "米（　）水",
      "zhuyin": "zhug",
      "answer": "粥",
      "meaning": "從前人將飯未煮乾前的米湯倒出，可以用來餵豬或漿洗衣服，此即「米粥水」",
      "word": "米粥水",
      "wordPinyin": "miˊ zhug shuiˊ",
      "audioId": "hk0000008485-1-2",
      "moeSerial": "11208"
    },
    "b": {
      "phrase": "嫩（　）仔",
      "zhuyin": "zhug",
      "answer": "竹",
      "meaning": "初生的幼竹",
      "word": "嫩竹仔",
      "wordPinyin": "nun+ zhug er",
      "audioId": "hk0000009843-1-2",
      "moeSerial": "12190"
    },
    "choices": [
      "粥",
      "竹",
      "燭",
      "築"
    ],
    "memoryTip": "兩字在海陸腔都讀 zhug：「米粥水」用「粥」（從前人將飯未煮乾前的米湯倒出），「嫩竹仔」用「竹」（初生的幼竹）"
  },
  {
    "id": "STH18",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "植 ／ 殖",
    "a": {
      "phrase": "（　）樹節",
      "zhuyin": "chidˋ",
      "answer": "植",
      "meaning": "節日名",
      "word": "植樹節",
      "wordPinyin": "chidˋ shu+ zied",
      "audioId": "hk0000001223-1-2",
      "moeSerial": "5862"
    },
    "b": {
      "phrase": "墾（　）",
      "zhuyin": "chidˋ",
      "answer": "殖",
      "meaning": "開墾荒地、種植作物",
      "word": "墾殖",
      "wordPinyin": "kienˊ chidˋ",
      "audioId": "hk0000006898-1-2",
      "moeSerial": "10039"
    },
    "choices": [
      "植",
      "殖",
      "值",
      "姪"
    ],
    "memoryTip": "兩字在海陸腔都讀 chidˋ：「植樹節」用「植」（節日名），「墾殖」用「殖」（開墾荒地、種植作物）"
  },
  {
    "id": "STH19",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "墨 ／ 密",
    "a": {
      "phrase": "擂（　）",
      "zhuyin": "medˋ",
      "answer": "墨",
      "meaning": "將墨條研磨成墨汁",
      "word": "擂墨",
      "wordPinyin": "lui medˋ",
      "audioId": "hk0000008097-1-2",
      "moeSerial": "10906"
    },
    "b": {
      "phrase": "周（　）",
      "zhuyin": "medˋ",
      "answer": "密",
      "meaning": "周全縝密",
      "word": "周密",
      "wordPinyin": "zhiuˋ medˋ",
      "audioId": "hk0000014895-1-2",
      "moeSerial": "15910"
    },
    "choices": [
      "墨",
      "密",
      "衊",
      "篾"
    ],
    "memoryTip": "兩字在海陸腔都讀 medˋ：「擂墨」用「墨」（將墨條研磨成墨汁），「周密」用「密」（周全縝密）"
  },
  {
    "id": "STH20",
    "dialect": "hailu",
    "level": "junior",
    "pairLabel": "蝠 ／ 輻",
    "a": {
      "phrase": "蝙（　）",
      "zhuyin": "fug",
      "answer": "蝠",
      "meaning": "動物名",
      "word": "蝙蝠",
      "wordPinyin": "pienˋ fug",
      "audioId": "hk0000010260-1-2",
      "moeSerial": "12494"
    },
    "b": {
      "phrase": "（　）射",
      "zhuyin": "fug",
      "answer": "輻",
      "meaning": "1.不靠媒介物質而可直接傳播的方式",
      "word": "輻射",
      "wordPinyin": "fug sha+",
      "audioId": "hk0000003221-1-2",
      "moeSerial": "7338"
    },
    "choices": [
      "蝠",
      "輻",
      "幅",
      "福"
    ],
    "memoryTip": "兩字在海陸腔都讀 fug：「蝙蝠」用「蝠」（動物名），「輻射」用「輻」（1.不靠媒介物質而可直接傳播的方式）"
  },
  {
    "id": "STD01",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "乞 ／ 刻",
    "a": {
      "phrase": "（　）食哥",
      "zhuyin": "kiedˆ",
      "answer": "乞",
      "meaning": "男性乞丐",
      "word": "乞食哥",
      "wordPinyin": "kiedˆ shidˋ go+",
      "audioId": "hk0000006825-1-3",
      "moeSerial": "9700"
    },
    "b": {
      "phrase": "（　）苦",
      "zhuyin": "kiedˆ",
      "answer": "刻",
      "meaning": "1.勤奮而努力",
      "word": "刻苦",
      "wordPinyin": "kiedˆ kuˆ",
      "audioId": "hk0000006657-1-3",
      "moeSerial": "9578"
    },
    "choices": [
      "乞",
      "刻",
      "克",
      "缺"
    ],
    "memoryTip": "兩字在大埔腔都讀 kiedˆ：「乞食哥」用「乞」（男性乞丐），「刻苦」用「刻」（1.勤奮而努力）"
  },
  {
    "id": "STD02",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "適 ／ 識",
    "a": {
      "phrase": "真舒（　）",
      "zhuyin": "shidˆ",
      "answer": "適",
      "meaning": "非常舒服安適",
      "word": "真舒適",
      "wordPinyin": "zhin+ su+ shidˆ",
      "audioId": "hk0000014599-1-3",
      "moeSerial": "15046"
    },
    "b": {
      "phrase": "吂（　）",
      "zhuyin": "shidˆ",
      "answer": "識",
      "meaning": "未曾、還沒有過",
      "word": "吂識",
      "wordPinyin": "mangˇ shidˆ",
      "audioId": "hk0000008323-1-3",
      "moeSerial": "10707"
    },
    "choices": [
      "適",
      "識",
      "式",
      "室"
    ],
    "memoryTip": "兩字在大埔腔都讀 shidˆ：「真舒適」用「適」（非常舒服安適），「吂識」用「識」（未曾、還沒有過）"
  },
  {
    "id": "STD03",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "伏 ／ 茯",
    "a": {
      "phrase": "埋（　）",
      "zhuyin": "fugˋ",
      "answer": "伏",
      "meaning": "隱身在暗處，找機會偷襲敵人",
      "word": "埋伏",
      "wordPinyin": "maiˇ fugˋ",
      "audioId": "hk0000008266-1-3",
      "moeSerial": "10659"
    },
    "b": {
      "phrase": "（　）苓",
      "zhuyin": "fugˋ",
      "answer": "茯",
      "meaning": "一種菌類",
      "word": "茯苓",
      "wordPinyin": "fugˋ linˇ",
      "audioId": "hk0000003229-1-3",
      "moeSerial": "7194"
    },
    "choices": [
      "伏",
      "茯",
      "複",
      "復"
    ],
    "memoryTip": "兩字在大埔腔都讀 fugˋ：「埋伏」用「伏」（隱身在暗處，找機會偷襲敵人），「茯苓」用「茯」（一種菌類）"
  },
  {
    "id": "STD04",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "各 ／ 角",
    "a": {
      "phrase": "（　）樣",
      "zhuyin": "gogˆ",
      "answer": "各",
      "meaning": "每一種不同的式樣、種類",
      "word": "各樣",
      "wordPinyin": "gogˆ rhongˋ",
      "audioId": "hk0000004400-1-3",
      "moeSerial": "8000"
    },
    "b": {
      "phrase": "一（　）銀",
      "zhuyin": "gogˆ",
      "answer": "角",
      "meaning": "一毛錢",
      "word": "一角銀",
      "wordPinyin": "rhidˆ gogˆ ngiunˇ",
      "audioId": "hk0000005833-1-3",
      "moeSerial": "8987"
    },
    "choices": [
      "各",
      "角",
      "桷",
      "覺"
    ],
    "memoryTip": "兩字在大埔腔都讀 gogˆ：「各樣」用「各」（每一種不同的式樣、種類），「一角銀」用「角」（一毛錢）"
  },
  {
    "id": "STD05",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "畢 ／ 必",
    "a": {
      "phrase": "（　）業",
      "zhuyin": "bidˆ",
      "answer": "畢",
      "meaning": "在學習上修完規定的課程",
      "word": "畢業",
      "wordPinyin": "bidˆ ngiabˋ",
      "audioId": "hk0000000481-1-3",
      "moeSerial": "5277"
    },
    "b": {
      "phrase": "何（　）",
      "zhuyin": "bidˆ",
      "answer": "必",
      "meaning": "為何一定要",
      "word": "何必",
      "wordPinyin": "hoˇ bidˆ",
      "audioId": "hk0000005453-1-3",
      "moeSerial": "8705"
    },
    "choices": [
      "畢",
      "必",
      "鷝",
      "筆"
    ],
    "memoryTip": "兩字在大埔腔都讀 bidˆ：「畢業」用「畢」（在學習上修完規定的課程），「何必」用「必」（為何一定要）"
  },
  {
    "id": "STD06",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "績 ／ 蹟",
    "a": {
      "phrase": "功（　）",
      "zhuyin": "zidˆ",
      "answer": "績",
      "meaning": "功勞和業績",
      "word": "功績",
      "wordPinyin": "gung+ zidˆ",
      "audioId": "hk0000004806-1-3",
      "moeSerial": "8268"
    },
    "b": {
      "phrase": "聖（　）亭",
      "zhuyin": "zidˆ",
      "answer": "蹟",
      "meaning": "一種專供焚燒字紙的亭子或爐子",
      "word": "聖蹟亭",
      "wordPinyin": "shinˋ zidˆ tinˇ",
      "audioId": "hk0000011860-1-3",
      "moeSerial": "13130"
    },
    "choices": [
      "績",
      "蹟",
      "漬",
      "即"
    ],
    "memoryTip": "兩字在大埔腔都讀 zidˆ：「功績」用「績」（功勞和業績），「聖蹟亭」用「蹟」（一種專供焚燒字紙的亭子或爐子）"
  },
  {
    "id": "STD07",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "甲 ／ 鴿",
    "a": {
      "phrase": "一（　）當",
      "zhuyin": "gabˆ",
      "answer": "甲",
      "meaning": "相當於一甲",
      "word": "一甲當",
      "wordPinyin": "rhidˆ gabˆ dong+",
      "audioId": "hk0000005831-1-3",
      "moeSerial": "8985"
    },
    "b": {
      "phrase": "斑（　）",
      "zhuyin": "gabˆ",
      "answer": "鴿",
      "meaning": "動物名",
      "word": "斑鴿",
      "wordPinyin": "ban+ gabˆ",
      "audioId": "hk0000000250-2-3-1",
      "moeSerial": "15739"
    },
    "choices": [
      "甲",
      "鴿",
      "胛",
      "頰"
    ],
    "memoryTip": "兩字在大埔腔都讀 gabˆ：「一甲當」用「甲」（相當於一甲），「斑鴿」用「鴿」（動物名）"
  },
  {
    "id": "STD08",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "潗 ／ 習",
    "a": {
      "phrase": "（　）出",
      "zhuyin": "sibˋ",
      "answer": "潗",
      "meaning": "泉水流出的樣子",
      "word": "潗出",
      "wordPinyin": "sibˋ chudˆ",
      "audioId": "hk0000013889-1-3",
      "moeSerial": "14501"
    },
    "b": {
      "phrase": "復（　）",
      "zhuyin": "sibˋ",
      "answer": "習",
      "meaning": "溫習已學習的課程",
      "word": "復習",
      "wordPinyin": "fugˋ sibˋ",
      "audioId": "hk0000003234-1-3",
      "moeSerial": "7199"
    },
    "choices": [
      "潗",
      "習",
      "襲",
      "輯"
    ],
    "memoryTip": "兩字在大埔腔都讀 sibˋ：「潗出」用「潗」（泉水流出的樣子），「復習」用「習」（溫習已學習的課程）"
  },
  {
    "id": "STD09",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "頡 ／ 格",
    "a": {
      "phrase": "倉（　）",
      "zhuyin": "giedˆ",
      "answer": "頡",
      "meaning": "人名",
      "word": "倉頡",
      "wordPinyin": "cong+ giedˆ",
      "audioId": "hk0000001489-1-3",
      "moeSerial": "5988"
    },
    "b": {
      "phrase": "（　）言",
      "zhuyin": "giedˆ",
      "answer": "格",
      "meaning": "可以作為法則、砥礪言行的簡短詞語",
      "word": "格言",
      "wordPinyin": "giedˆ ngienˇ",
      "audioId": "hk0000003915-1-3",
      "moeSerial": "7672"
    },
    "choices": [
      "頡",
      "格",
      "潔",
      "譎"
    ],
    "memoryTip": "兩字在大埔腔都讀 giedˆ：「倉頡」用「頡」（人名），「格言」用「格」（可以作為法則、砥礪言行的簡短詞語）"
  },
  {
    "id": "STD10",
    "dialect": "dapu",
    "level": "elementary",
    "pairLabel": "燭 ／ 竹",
    "a": {
      "phrase": "洞房花（　）",
      "zhuyin": "zhugˆ",
      "answer": "燭",
      "meaning": "泛指新婚",
      "word": "洞房花燭",
      "wordPinyin": "tungˋ fongˇ fa+ zhugˆ",
      "audioId": "hk0000013343-1-3",
      "moeSerial": "14091"
    },
    "b": {
      "phrase": "勢如破（　）",
      "zhuyin": "zhugˆ",
      "answer": "竹",
      "meaning": "比喻工作或戰事順利進行，毫無阻礙",
      "word": "勢如破竹",
      "wordPinyin": "shiˋ rhiˇ poˋ zhugˆ",
      "audioId": "hk0000011651-1-3",
      "moeSerial": "12989"
    },
    "choices": [
      "燭",
      "竹",
      "濁",
      "囑"
    ],
    "memoryTip": "兩字在大埔腔都讀 zhugˆ：「洞房花燭」用「燭」（泛指新婚），「勢如破竹」用「竹」（比喻工作或戰事順利進行，毫無阻礙）"
  },
  {
    "id": "STD11",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "塑 ／ 縮",
    "a": {
      "phrase": "（　）像",
      "zhuyin": "sogˆ",
      "answer": "塑",
      "meaning": "以黏土、油土或蠟等材料塑造而成的作品",
      "word": "塑像",
      "wordPinyin": "sogˆ siongˋ",
      "audioId": "hk0000014784-1-3",
      "moeSerial": "15177"
    },
    "b": {
      "phrase": "（　）水",
      "zhuyin": "sogˆ",
      "answer": "縮",
      "meaning": "衣料入水後變小、變短",
      "word": "縮水",
      "wordPinyin": "sogˆ shuiˆ",
      "audioId": "hk0000011905-1-3",
      "moeSerial": "13162"
    },
    "choices": [
      "塑",
      "縮",
      "溯",
      "索"
    ],
    "memoryTip": "兩字在大埔腔都讀 sogˆ：「塑像」用「塑」（以黏土、油土或蠟等材料塑造而成的作品），「縮水」用「縮」（衣料入水後變小、變短）"
  },
  {
    "id": "STD12",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "息 ／ 塞",
    "a": {
      "phrase": "（　）嫲",
      "zhuyin": "sedˆ",
      "answer": "息",
      "meaning": "曾孫",
      "word": "息嫲",
      "wordPinyin": "sedˆ maˇ",
      "audioId": "hk0000011333-1-3",
      "moeSerial": "12782"
    },
    "b": {
      "phrase": "（　）緪",
      "zhuyin": "sedˆ",
      "answer": "塞",
      "meaning": "用力將孔洞堵住，不露出一點縫隙",
      "word": "塞緪",
      "wordPinyin": "sedˆ henˇ",
      "audioId": "hk0000011337-1-3",
      "moeSerial": "12785"
    },
    "choices": [
      "息",
      "塞",
      "虱",
      "色"
    ],
    "memoryTip": "兩字在大埔腔都讀 sedˆ：「息嫲」用「息」（曾孫），「塞緪」用「塞」（用力將孔洞堵住，不露出一點縫隙）"
  },
  {
    "id": "STD13",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "伯 ／ 擘",
    "a": {
      "phrase": "（　）公下",
      "zhuyin": "bagˆ",
      "answer": "伯",
      "meaning": "土地公廟裡外",
      "word": "伯公下",
      "wordPinyin": "bagˆ gung+ ha+",
      "audioId": "hk0000000204-1-3",
      "moeSerial": "5089"
    },
    "b": {
      "phrase": "（　）開",
      "zhuyin": "bagˆ",
      "answer": "擘",
      "meaning": "剝開、剖開，分其物為二",
      "word": "擘開",
      "wordPinyin": "bagˆ koi+",
      "audioId": "hk0000000214-1-3",
      "moeSerial": "5097"
    },
    "choices": [
      "伯",
      "擘",
      "跋",
      "百"
    ],
    "memoryTip": "兩字在大埔腔都讀 bagˆ：「伯公下」用「伯」（土地公廟裡外），「擘開」用「擘」（剝開、剖開，分其物為二）"
  },
  {
    "id": "STD14",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "輻 ／ 福",
    "a": {
      "phrase": "（　）射",
      "zhuyin": "fugˆ",
      "answer": "輻",
      "meaning": "1.不靠媒介物質而可直接傳播的方式",
      "word": "輻射",
      "wordPinyin": "fugˆ shaˋ",
      "audioId": "hk0000003221-1-3",
      "moeSerial": "7187"
    },
    "b": {
      "phrase": "添（　）壽",
      "zhuyin": "fugˆ",
      "answer": "福",
      "meaning": "祝福老人增加福祿與年壽",
      "word": "添福壽",
      "wordPinyin": "tiam+ fugˆ shiuˋ",
      "audioId": "hk0000012799-1-3",
      "moeSerial": "13713"
    },
    "choices": [
      "輻",
      "福",
      "幅",
      "蝠"
    ],
    "memoryTip": "兩字在大埔腔都讀 fugˆ：「輻射」用「輻」（1.不靠媒介物質而可直接傳播的方式），「添福壽」用「福」（祝福老人增加福祿與年壽）"
  },
  {
    "id": "STD15",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "博 ／ 剝",
    "a": {
      "phrase": "（　）人惱",
      "zhuyin": "bogˆ",
      "answer": "博",
      "meaning": "惹人厭",
      "word": "博人惱",
      "wordPinyin": "bogˆ nginˇ nau+",
      "audioId": "hk0000000633-1-3",
      "moeSerial": "5382"
    },
    "b": {
      "phrase": "（　）殼",
      "zhuyin": "bogˆ",
      "answer": "剝",
      "meaning": "去除外殼",
      "word": "剝殼",
      "wordPinyin": "bogˆ kogˆ",
      "audioId": "hk0000000628-1-3",
      "moeSerial": "5379"
    },
    "choices": [
      "博",
      "剝",
      "膊",
      "駁"
    ],
    "memoryTip": "兩字在大埔腔都讀 bogˆ：「博人惱」用「博」（惹人厭），「剝殼」用「剝」（去除外殼）"
  },
  {
    "id": "STD16",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "活 ／ 閥",
    "a": {
      "phrase": "（　）潑",
      "zhuyin": "fadˋ",
      "answer": "活",
      "meaning": "生動自然而不呆板",
      "word": "活潑",
      "wordPinyin": "fadˋ padˆ",
      "audioId": "hk0000002750-1-3",
      "moeSerial": "6875"
    },
    "b": {
      "phrase": "財（　）",
      "zhuyin": "fadˋ",
      "answer": "閥",
      "meaning": "（貶）在金融、工商業界具有強大經濟勢力的人物或團體",
      "word": "財閥",
      "wordPinyin": "caiˇ fadˋ",
      "audioId": "hk0000001397-1-3",
      "moeSerial": "5910"
    },
    "choices": [
      "活",
      "閥",
      "乏",
      "罰"
    ],
    "memoryTip": "兩字在大埔腔都讀 fadˋ：「活潑」用「活」（生動自然而不呆板），「財閥」用「閥」（（貶）在金融）"
  },
  {
    "id": "STD17",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "篤 ／ 涿",
    "a": {
      "phrase": "（　）實",
      "zhuyin": "dugˆ",
      "answer": "篤",
      "meaning": "形容人忠厚老實",
      "word": "篤實",
      "wordPinyin": "dugˆ shidˋ",
      "audioId": "hk0000002533-1-3",
      "moeSerial": "6735"
    },
    "b": {
      "phrase": "（　）潦",
      "zhuyin": "dugˆ",
      "answer": "涿",
      "meaning": "淋溼，被雨水澆灑溼透",
      "word": "涿潦",
      "wordPinyin": "dugˆ lauˇ",
      "audioId": "hk0000002526-1-3",
      "moeSerial": "6730"
    },
    "choices": [
      "篤",
      "涿",
      "啄",
      "督"
    ],
    "memoryTip": "兩字在大埔腔都讀 dugˆ：「篤實」用「篤」（形容人忠厚老實），「涿潦」用「涿」（淋溼，被雨水澆灑溼透）"
  },
  {
    "id": "STD18",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "墨 ／ 篾",
    "a": {
      "phrase": "擂（　）",
      "zhuyin": "medˋ",
      "answer": "墨",
      "meaning": "將墨條研磨成墨汁",
      "word": "擂墨",
      "wordPinyin": "luiˇ medˋ",
      "audioId": "hk0000008097-1-3",
      "moeSerial": "10545"
    },
    "b": {
      "phrase": "竹（　）",
      "zhuyin": "medˋ",
      "answer": "篾",
      "meaning": "薄而狹長的竹片，可用來編製竹簍、竹籃等",
      "word": "竹篾",
      "wordPinyin": "zhugˆ medˋ",
      "audioId": "hk0000015053-2-3-1",
      "moeSerial": "1645"
    },
    "choices": [
      "墨",
      "篾",
      "密",
      "滅"
    ],
    "memoryTip": "兩字在大埔腔都讀 medˋ：「擂墨」用「墨」（將墨條研磨成墨汁），「竹篾」用「篾」（薄而狹長的竹片，可用來編製竹簍、竹籃等）"
  },
  {
    "id": "STD19",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "粕 ／ 拍",
    "a": {
      "phrase": "糟（　）",
      "zhuyin": "pogˆ",
      "answer": "粕",
      "meaning": "物質取出精華或除去水分後所剩的部分",
      "word": "糟粕",
      "wordPinyin": "zo+ pogˆ",
      "audioId": "hk0000014649-1-3",
      "moeSerial": "15083"
    },
    "b": {
      "phrase": "（　）球",
      "zhuyin": "pogˆ",
      "answer": "拍",
      "meaning": "用手掌拍打球",
      "word": "拍球",
      "wordPinyin": "pogˆ kiuˇ",
      "audioId": "hk0000010358-1-3",
      "moeSerial": "12106"
    },
    "choices": [
      "粕",
      "拍",
      "泊",
      "魄"
    ],
    "memoryTip": "兩字在大埔腔都讀 pogˆ：「糟粕」用「粕」（物質取出精華或除去水分後所剩的部分），「拍球」用「拍」（用手掌拍打球）"
  },
  {
    "id": "STD20",
    "dialect": "dapu",
    "level": "junior",
    "pairLabel": "答 ／ 搭",
    "a": {
      "phrase": "（　）識",
      "zhuyin": "dabˆ",
      "answer": "答",
      "meaning": "親朋好友之間禮尚往來，酬答彼此的情誼",
      "word": "答識",
      "wordPinyin": "dabˆ shidˆ",
      "audioId": "hk0000001949-1-3",
      "moeSerial": "6304"
    },
    "b": {
      "phrase": "（　）信",
      "zhuyin": "dabˆ",
      "answer": "搭",
      "meaning": "托人帶信息、帶口信",
      "word": "搭信",
      "wordPinyin": "dabˆ sinˋ",
      "audioId": "hk0000001955-1-3",
      "moeSerial": "6309"
    },
    "choices": [
      "答",
      "搭",
      "貼",
      "褡"
    ],
    "memoryTip": "兩字在大埔腔都讀 dabˆ：「答識」用「答」（親朋好友之間禮尚往來，酬答彼此的情誼），「搭信」用「搭」（托人帶信息、帶口信）"
  },
  {
    "id": "STR01",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "博 ／ 剝",
    "a": {
      "phrase": "（　）人惱",
      "zhuyin": "bogˋ",
      "answer": "博",
      "meaning": "招惹他人不悅或厭惡",
      "word": "博人惱",
      "wordPinyin": "bogˋ ngin nauˇ",
      "audioId": "hk0000000633-1-4",
      "moeSerial": "5443"
    },
    "b": {
      "phrase": "（　）殼",
      "zhuyin": "bogˋ",
      "answer": "剝",
      "meaning": "去除外殼",
      "word": "剝殼",
      "wordPinyin": "bogˋ kogˋ",
      "audioId": "hk0000000628-1-4",
      "moeSerial": "5440"
    },
    "choices": [
      "博",
      "剝",
      "膊",
      "駁"
    ],
    "memoryTip": "兩字在饒平腔都讀 bogˋ：「博人惱」用「博」（招惹他人不悅或厭惡），「剝殼」用「剝」（去除外殼）"
  },
  {
    "id": "STR02",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "蝕 ／ 實",
    "a": {
      "phrase": "侵（　）",
      "zhuyin": "shid",
      "answer": "蝕",
      "meaning": "一種自然現象",
      "word": "侵蝕",
      "wordPinyin": "cimˇ shid",
      "audioId": "hk0000010729-1-4",
      "moeSerial": "12698"
    },
    "b": {
      "phrase": "（　）情",
      "zhuyin": "shid",
      "answer": "實",
      "meaning": "事物的真實情形",
      "word": "實情",
      "wordPinyin": "shid cin",
      "audioId": "hk0000011755-1-4",
      "moeSerial": "13424"
    },
    "choices": [
      "蝕",
      "實",
      "食",
      "適"
    ],
    "memoryTip": "兩字在饒平腔都讀 shid：「侵蝕」用「蝕」（一種自然現象），「實情」用「實」（事物的真實情形）"
  },
  {
    "id": "STR03",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "竹 ／ 燭",
    "a": {
      "phrase": "勢如破（　）",
      "zhuyin": "zhugˋ",
      "answer": "竹",
      "meaning": "比喻工作或戰事順利進行，毫無阻礙",
      "word": "勢如破竹",
      "wordPinyin": "sheˋ rhi poˋ zhugˋ",
      "audioId": "hk0000011651-1-4",
      "moeSerial": "13352"
    },
    "b": {
      "phrase": "洞房花（　）",
      "zhuyin": "zhugˋ",
      "answer": "燭",
      "meaning": "泛指新婚",
      "word": "洞房花燭",
      "wordPinyin": "tungˊ fong faˇ zhugˋ",
      "audioId": "hk0000013343-1-4",
      "moeSerial": "14517"
    },
    "choices": [
      "竹",
      "燭",
      "囑",
      "築"
    ],
    "memoryTip": "兩字在饒平腔都讀 zhugˋ：「勢如破竹」用「竹」（比喻工作或戰事順利進行，毫無阻礙），「洞房花燭」用「燭」（泛指新婚）"
  },
  {
    "id": "STR04",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "即 ／ 蹟",
    "a": {
      "phrase": "（　）時",
      "zhuyin": "zidˋ",
      "answer": "即",
      "meaning": "立刻、馬上",
      "word": "即時",
      "wordPinyin": "zidˋ shi",
      "audioId": "hk0000006511-1-4",
      "moeSerial": "9701"
    },
    "b": {
      "phrase": "聖（　）亭",
      "zhuyin": "zidˋ",
      "answer": "蹟",
      "meaning": "專供焚燒字紙的亭子或爐子",
      "word": "聖蹟亭",
      "wordPinyin": "shinˋ zidˋ tin",
      "audioId": "hk0000011860-1-4",
      "moeSerial": "13499"
    },
    "choices": [
      "即",
      "蹟",
      "責",
      "積"
    ],
    "memoryTip": "兩字在饒平腔都讀 zidˋ：「即時」用「即」（立刻、馬上），「聖蹟亭」用「蹟」（專供焚燒字紙的亭子或爐子）"
  },
  {
    "id": "STR05",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "北 ／ 迫",
    "a": {
      "phrase": "（　）片",
      "zhuyin": "bedˋ",
      "answer": "北",
      "meaning": "北邊",
      "word": "北片",
      "wordPinyin": "bedˋ pienˋ",
      "audioId": "hk0000000357-1-4",
      "moeSerial": "5236"
    },
    "b": {
      "phrase": "強（　）",
      "zhuyin": "bedˋ",
      "answer": "迫",
      "meaning": "用強力逼迫，使人服從",
      "word": "強迫",
      "wordPinyin": "kiong bedˋ",
      "audioId": "hk0000006991-1-4",
      "moeSerial": "10038"
    },
    "choices": [
      "北",
      "迫",
      "煏",
      "逼"
    ],
    "memoryTip": "兩字在饒平腔都讀 bedˋ：「北片」用「北」（北邊），「強迫」用「迫」（用強力逼迫，使人服從）"
  },
  {
    "id": "STR06",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "決 ／ 譎",
    "a": {
      "phrase": "判（　）",
      "zhuyin": "giedˋ",
      "answer": "決",
      "meaning": "法院依據法律對訴訟案件所做的裁判斷定",
      "word": "判決",
      "wordPinyin": "panˊ giedˋ",
      "audioId": "hk0000010027-1-4",
      "moeSerial": "12193"
    },
    "b": {
      "phrase": "詭（　）",
      "zhuyin": "giedˋ",
      "answer": "譎",
      "meaning": "變化無窮的樣子",
      "word": "詭譎",
      "wordPinyin": "guiˋ giedˋ",
      "audioId": "hk0000004752-1-4",
      "moeSerial": "8411"
    },
    "choices": [
      "決",
      "譎",
      "潔",
      "結"
    ],
    "memoryTip": "兩字在饒平腔都讀 giedˋ：「判決」用「決」（法院依據法律對訴訟案件所做的裁判斷定），「詭譎」用「譎」（變化無窮的樣子）"
  },
  {
    "id": "STR07",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "易 ／ 翼",
    "a": {
      "phrase": "移風（　）俗",
      "zhuyin": "rhid",
      "answer": "易",
      "meaning": "逐漸使社會的風氣或習俗改善",
      "word": "移風易俗",
      "wordPinyin": "rhi fungˇ rhid siug",
      "audioId": "hk0000005701-1-4",
      "moeSerial": "9085"
    },
    "b": {
      "phrase": "（　）翍翍",
      "zhuyin": "rhid",
      "answer": "翼",
      "meaning": "禽類雙翅向下張開的樣子",
      "word": "翼翍翍",
      "wordPinyin": "rhid piaˇ piaˇ",
      "audioId": "hk0000005883-1-4",
      "moeSerial": "9233"
    },
    "choices": [
      "易",
      "翼",
      "疫",
      "亦"
    ],
    "memoryTip": "兩字在饒平腔都讀 rhid：「移風易俗」用「易」（逐漸使社會的風氣或習俗改善），「翼翍翍」用「翼」（禽類雙翅向下張開的樣子）"
  },
  {
    "id": "STR08",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "涿 ／ 啄",
    "a": {
      "phrase": "（　）潦",
      "zhuyin": "dugˋ",
      "answer": "涿",
      "meaning": "淋溼，被雨水澆灑溼透",
      "word": "涿潦",
      "wordPinyin": "dugˋ lau",
      "audioId": "hk0000002526-1-4",
      "moeSerial": "6841"
    },
    "b": {
      "phrase": "（　）目睡",
      "zhuyin": "dugˋ",
      "answer": "啄",
      "meaning": "打瞌睡",
      "word": "啄目睡",
      "wordPinyin": "dugˋ mugˋ feˊ",
      "audioId": "hk0000002529-1-4",
      "moeSerial": "6843"
    },
    "choices": [
      "涿",
      "啄",
      "督",
      "篤"
    ],
    "memoryTip": "兩字在饒平腔都讀 dugˋ：「涿潦」用「涿」（淋溼，被雨水澆灑溼透），「啄目睡」用「啄」（打瞌睡）"
  },
  {
    "id": "STR09",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "集 ／ 潗",
    "a": {
      "phrase": "募（　）",
      "zhuyin": "sib",
      "answer": "集",
      "meaning": "召募聚集",
      "word": "募集",
      "wordPinyin": "mogˋ sib",
      "audioId": "hk0000008793-1-4",
      "moeSerial": "11309"
    },
    "b": {
      "phrase": "（　）出",
      "zhuyin": "sib",
      "answer": "潗",
      "meaning": "泉水流出的樣子",
      "word": "潗出",
      "wordPinyin": "sib chudˋ",
      "audioId": "hk0000013889-1-4",
      "moeSerial": "14936"
    },
    "choices": [
      "集",
      "潗",
      "習",
      "輯"
    ],
    "memoryTip": "兩字在饒平腔都讀 sib：「募集」用「集」（召募聚集），「潗出」用「潗」（泉水流出的樣子）"
  },
  {
    "id": "STR10",
    "dialect": "raoping",
    "level": "elementary",
    "pairLabel": "百 ／ 伯",
    "a": {
      "phrase": "成（　）",
      "zhuyin": "bagˋ",
      "answer": "百",
      "meaning": "數量在一百左右",
      "word": "成百",
      "wordPinyin": "shang bagˋ",
      "audioId": "hk0000011229-1-4",
      "moeSerial": "13049"
    },
    "b": {
      "phrase": "（　）公生鬚",
      "zhuyin": "bagˋ",
      "answer": "伯",
      "meaning": "形容不慌不忙、從容不迫，老到的樣子",
      "word": "伯公生鬚",
      "wordPinyin": "bagˋ gungˇ sangˇ siˇ",
      "audioId": "hk0000000206-1-4",
      "moeSerial": "5139"
    },
    "choices": [
      "百",
      "伯",
      "跋",
      "柏"
    ],
    "memoryTip": "兩字在饒平腔都讀 bagˋ：「成百」用「百」（數量在一百左右），「伯公生鬚」用「伯」（形容不慌不忙、從容不迫，老到的樣子）"
  },
  {
    "id": "STR11",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "必 ／ 碧",
    "a": {
      "phrase": "何（　）",
      "zhuyin": "bidˋ",
      "answer": "必",
      "meaning": "為何一定要",
      "word": "何必",
      "wordPinyin": "ho bidˋ",
      "audioId": "hk0000005453-1-4",
      "moeSerial": "8908"
    },
    "b": {
      "phrase": "（　）玉",
      "zhuyin": "bidˋ",
      "answer": "碧",
      "meaning": "含鐵的石英石類礦物",
      "word": "碧玉",
      "wordPinyin": "bidˋ ngiug",
      "audioId": "hk0000000491-1-4",
      "moeSerial": "5341"
    },
    "choices": [
      "必",
      "碧",
      "鷝",
      "筆"
    ],
    "memoryTip": "兩字在饒平腔都讀 bidˋ：「何必」用「必」（為何一定要），「碧玉」用「碧」（含鐵的石英石類礦物）"
  },
  {
    "id": "STR12",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "肅 ／ 索",
    "a": {
      "phrase": "（　）恬",
      "zhuyin": "sogˋ",
      "answer": "肅",
      "meaning": "形容安靜無聲的樣子",
      "word": "肅恬",
      "wordPinyin": "sogˋ diamˇ",
      "audioId": "hk0000011901-1-4",
      "moeSerial": "13530"
    },
    "b": {
      "phrase": "一條（　）仔",
      "zhuyin": "sogˋ",
      "answer": "索",
      "meaning": "一條繩子",
      "word": "一條索仔",
      "wordPinyin": "rhidˋ tiau sogˋ erˋ",
      "audioId": "hk0000005849-1-4",
      "moeSerial": "9203"
    },
    "choices": [
      "肅",
      "索",
      "塑",
      "朔"
    ],
    "memoryTip": "兩字在饒平腔都讀 sogˋ：「肅恬」用「肅」（形容安靜無聲的樣子），「一條索仔」用「索」（一條繩子）"
  },
  {
    "id": "STR13",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "識 ／ 式",
    "a": {
      "phrase": "吂（　）",
      "zhuyin": "shidˋ",
      "answer": "識",
      "meaning": "未曾、還沒有過",
      "word": "吂識",
      "wordPinyin": "mangˇ shidˋ",
      "audioId": "hk0000008323-1-4",
      "moeSerial": "10966"
    },
    "b": {
      "phrase": "儀（　）",
      "zhuyin": "shidˋ",
      "answer": "式",
      "meaning": "典禮的程序、形式等",
      "word": "儀式",
      "wordPinyin": "ngi shidˋ",
      "audioId": "hk0000009265-1-4",
      "moeSerial": "11665"
    },
    "choices": [
      "識",
      "式",
      "失",
      "適"
    ],
    "memoryTip": "兩字在饒平腔都讀 shidˋ：「吂識」用「識」（未曾、還沒有過），「儀式」用「式」（典禮的程序、形式等）"
  },
  {
    "id": "STR14",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "吉 ／ 激",
    "a": {
      "phrase": "（　）凶",
      "zhuyin": "gidˋ",
      "answer": "吉",
      "meaning": "吉利或凶險",
      "word": "吉凶",
      "wordPinyin": "gidˋ hiungˇ",
      "audioId": "hk0000003842-1-4",
      "moeSerial": "7758"
    },
    "b": {
      "phrase": "博氣博（　）",
      "zhuyin": "gidˋ",
      "answer": "激",
      "meaning": "形容受到刺激，一直生悶氣且內心煩躁，久久不能平復",
      "word": "博氣博激",
      "wordPinyin": "bogˋ hiˋ bogˋ gidˋ",
      "audioId": "hk0000000634-1-4",
      "moeSerial": "5444"
    },
    "choices": [
      "吉",
      "激",
      "擊",
      "棘"
    ],
    "memoryTip": "兩字在饒平腔都讀 gidˋ：「吉凶」用「吉」（吉利或凶險），「博氣博激」用「激」（形容受到刺激）"
  },
  {
    "id": "STR15",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "夕 ／ 席",
    "a": {
      "phrase": "（　）照",
      "zhuyin": "sid",
      "answer": "夕",
      "meaning": "傍晚、黃昏時的陽光",
      "word": "夕照",
      "wordPinyin": "sid zhauˋ",
      "audioId": "hk0000013905-1-4",
      "moeSerial": "14952"
    },
    "b": {
      "phrase": "退（　）",
      "zhuyin": "sid",
      "answer": "席",
      "meaning": "1.離開坐席",
      "word": "退席",
      "wordPinyin": "tuiˋ sid",
      "audioId": "hk0000013259-1-4",
      "moeSerial": "14460"
    },
    "choices": [
      "夕",
      "席",
      "籍",
      "息"
    ],
    "memoryTip": "兩字在饒平腔都讀 sid：「夕照」用「夕」（傍晚、黃昏時的陽光），「退席」用「席」（1.離開坐席）"
  },
  {
    "id": "STR16",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "夙 ／ 宿",
    "a": {
      "phrase": "（　）願",
      "zhuyin": "siugˋ",
      "answer": "夙",
      "meaning": "平日所懷的願望",
      "word": "夙願",
      "wordPinyin": "siugˋ ngienˊ",
      "audioId": "hk0000014151-1-4",
      "moeSerial": "15128"
    },
    "b": {
      "phrase": "住（　）",
      "zhuyin": "siugˋ",
      "answer": "宿",
      "meaning": "在外歇宿過夜",
      "word": "住宿",
      "wordPinyin": "chuˊ siugˋ",
      "audioId": "hk0000001633-1-4",
      "moeSerial": "6192"
    },
    "choices": [
      "夙",
      "宿",
      "粟",
      "熟"
    ],
    "memoryTip": "兩字在饒平腔都讀 siugˋ：「夙願」用「夙」（平日所懷的願望），「住宿」用「宿」（在外歇宿過夜）"
  },
  {
    "id": "STR17",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "避 ／ 僻",
    "a": {
      "phrase": "（　）免",
      "zhuyin": "pidˋ",
      "answer": "避",
      "meaning": "使其不發生",
      "word": "避免",
      "wordPinyin": "pidˋ mienˇ",
      "audioId": "hk0000010242-1-4",
      "moeSerial": "12344"
    },
    "b": {
      "phrase": "偏（　）",
      "zhuyin": "pidˋ",
      "answer": "僻",
      "meaning": "形容一地離核心地帶較遠，交通不便、人煙稀少",
      "word": "偏僻",
      "wordPinyin": "pienˇ pidˋ",
      "audioId": "hk0000010255-1-4",
      "moeSerial": "12352"
    },
    "choices": [
      "避",
      "僻",
      "疋",
      "癖"
    ],
    "memoryTip": "兩字在饒平腔都讀 pidˋ：「避免」用「避」（使其不發生），「偏僻」用「僻」（形容一地離核心地帶較遠）"
  },
  {
    "id": "STR18",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "嗋 ／ 俠",
    "a": {
      "phrase": "（　）石",
      "zhuyin": "hiab",
      "answer": "嗋",
      "meaning": "磁鐵",
      "word": "嗋石",
      "wordPinyin": "hiab shag",
      "audioId": "hk0000005263-1-4",
      "moeSerial": "8773"
    },
    "b": {
      "phrase": "（　）義",
      "zhuyin": "hiab",
      "answer": "俠",
      "meaning": "抑強扶弱、捨己助人的胸襟或行為",
      "word": "俠義",
      "wordPinyin": "hiab ngiˊ",
      "audioId": "hk0000005257-1-4",
      "moeSerial": "8769"
    },
    "choices": [
      "嗋",
      "俠",
      "協",
      "挾"
    ],
    "memoryTip": "兩字在饒平腔都讀 hiab：「嗋石」用「嗋」（磁鐵），「俠義」用「俠」（抑強扶弱、捨己助人的胸襟或行為）"
  },
  {
    "id": "STR19",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "值 ／ 姪",
    "a": {
      "phrase": "（　）夜",
      "zhuyin": "chid",
      "answer": "值",
      "meaning": "於夜晚執行勤務或工作",
      "word": "值夜",
      "wordPinyin": "chid rhiaˊ",
      "audioId": "hk0000001219-1-4",
      "moeSerial": "5863"
    },
    "b": {
      "phrase": "（　）仔",
      "zhuyin": "chid",
      "answer": "姪",
      "meaning": "稱謂",
      "word": "姪仔",
      "wordPinyin": "chid erˋ",
      "audioId": "hk0000001212-1-4",
      "moeSerial": "5858"
    },
    "choices": [
      "值",
      "姪",
      "蟄",
      "殖"
    ],
    "memoryTip": "兩字在饒平腔都讀 chid：「值夜」用「值」（於夜晚執行勤務或工作），「姪仔」用「姪」（稱謂）"
  },
  {
    "id": "STR20",
    "dialect": "raoping",
    "level": "junior",
    "pairLabel": "覆 ／ 輻",
    "a": {
      "phrase": "反（　）",
      "zhuyin": "fugˋ",
      "answer": "覆",
      "meaning": "再三重複、一次又一次",
      "word": "反覆",
      "wordPinyin": "fanˋ fugˋ",
      "audioId": "hk0000002813-1-4",
      "moeSerial": "7025"
    },
    "b": {
      "phrase": "（　）射",
      "zhuyin": "fugˋ",
      "answer": "輻",
      "meaning": "1.不靠媒介物質而可直接傳播的方式",
      "word": "輻射",
      "wordPinyin": "fugˋ shaˊ",
      "audioId": "hk0000003221-1-4",
      "moeSerial": "7315"
    },
    "choices": [
      "覆",
      "輻",
      "福",
      "幅"
    ],
    "memoryTip": "兩字在饒平腔都讀 fugˋ：「反覆」用「覆」（再三重複、一次又一次），「輻射」用「輻」（1.不靠媒介物質而可直接傳播的方式）"
  },
  {
    "id": "STZ01",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "籍 ／ 蹟",
    "a": {
      "phrase": "書（　）",
      "zhuyin": "zidˊ",
      "answer": "籍",
      "meaning": "書本冊籍的總稱",
      "word": "書籍",
      "wordPinyin": "shiˇ zidˊ",
      "audioId": "hk0000012103-1-5",
      "moeSerial": "11580"
    },
    "b": {
      "phrase": "聖（　）亭",
      "zhuyin": "zidˊ",
      "answer": "蹟",
      "meaning": "聖蹟亭也就是焚燒字紙的焚化爐",
      "word": "聖蹟亭",
      "wordPinyin": "shinˆ zidˊ tenˋ",
      "audioId": "hk0000011860-1-5",
      "moeSerial": "11442"
    },
    "choices": [
      "籍",
      "蹟",
      "脊",
      "鯽"
    ],
    "memoryTip": "兩字在詔安腔都讀 zidˊ：「書籍」用「籍」（書本冊籍的總稱），「聖蹟亭」用「蹟」（聖蹟亭也就是焚燒字紙的焚化爐）"
  },
  {
    "id": "STZ02",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "吉 ／ 棘",
    "a": {
      "phrase": "（　）凶",
      "zhuyin": "gidˊ",
      "answer": "吉",
      "meaning": "吉利或凶險",
      "word": "吉凶",
      "wordPinyin": "gidˊ hiungˇ",
      "audioId": "hk0000003842-1-5",
      "moeSerial": "7006"
    },
    "b": {
      "phrase": "荊（　）",
      "zhuyin": "gidˊ",
      "answer": "棘",
      "meaning": "1.叢生而多刺的一種灌木",
      "word": "荊棘",
      "wordPinyin": "ginˇ gidˊ",
      "audioId": "hk0000004106-1-5",
      "moeSerial": "7159"
    },
    "choices": [
      "吉",
      "棘",
      "擊",
      "桔"
    ],
    "memoryTip": "兩字在詔安腔都讀 gidˊ：「吉凶」用「吉」（吉利或凶險），「荊棘」用「棘」（1.叢生而多刺的一種灌木）"
  },
  {
    "id": "STZ03",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "筆 ／ 碧",
    "a": {
      "phrase": "代（　）",
      "zhuyin": "bidˊ",
      "answer": "筆",
      "meaning": "代人書寫或寫作",
      "word": "代筆",
      "wordPinyin": "toi bidˊ",
      "audioId": "hk0000013120-1-5",
      "moeSerial": "12106"
    },
    "b": {
      "phrase": "（　）玉",
      "zhuyin": "bidˊ",
      "answer": "碧",
      "meaning": "含鐵的石英石類礦物",
      "word": "碧玉",
      "wordPinyin": "bidˊ ngiu",
      "audioId": "hk0000000491-1-5",
      "moeSerial": "5234"
    },
    "choices": [
      "筆",
      "碧",
      "鷝",
      "必"
    ],
    "memoryTip": "兩字在詔安腔都讀 bidˊ：「代筆」用「筆」（代人書寫或寫作），「碧玉」用「碧」（含鐵的石英石類礦物）"
  },
  {
    "id": "STZ04",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "粒 ／ 掠",
    "a": {
      "phrase": "石（　）",
      "zhuyin": "liabˋ",
      "answer": "粒",
      "meaning": "比較細小的石頭",
      "word": "石粒",
      "wordPinyin": "sha liabˋ",
      "audioId": "hk0000011016-2-5-1",
      "moeSerial": "10986"
    },
    "b": {
      "phrase": "直直（　）",
      "zhuyin": "liabˋ",
      "answer": "掠",
      "meaning": "一直追趕",
      "word": "直直掠",
      "wordPinyin": "chidˋ chidˋ liabˋ",
      "audioId": "hk0000004133-2-5-1",
      "moeSerial": "14254"
    },
    "choices": [
      "粒",
      "掠",
      "邋",
      "躐"
    ],
    "memoryTip": "兩字在詔安腔都讀 liabˋ：「石粒」用「粒」（比較細小的石頭），「直直掠」用「掠」（一直追趕）"
  },
  {
    "id": "STZ05",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "宅 ／ 策",
    "a": {
      "phrase": "住（　）區",
      "zhuyin": "cedˊ",
      "answer": "宅",
      "meaning": "供作住宅及其相關使用的地區",
      "word": "住宅區",
      "wordPinyin": "chi cedˊ kiˇ",
      "audioId": "hk0000001635-1-5",
      "moeSerial": "5873"
    },
    "b": {
      "phrase": "對（　）",
      "zhuyin": "cedˊ",
      "answer": "策",
      "meaning": "對付或解決問題的策略方案",
      "word": "對策",
      "wordPinyin": "doiˆ cedˊ",
      "audioId": "hk0000002543-1-5",
      "moeSerial": "6284"
    },
    "choices": [
      "宅",
      "策",
      "塞",
      "測"
    ],
    "memoryTip": "兩字在詔安腔都讀 cedˊ：「住宅區」用「宅」（供作住宅及其相關使用的地區），「對策」用「策」（對付或解決問題的策略方案）"
  },
  {
    "id": "STZ06",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "搭 ／ 答",
    "a": {
      "phrase": "（　）棚",
      "zhuyin": "dabˊ",
      "answer": "搭",
      "meaning": "搭蓋棚子",
      "word": "搭棚",
      "wordPinyin": "dabˊ pangˋ",
      "audioId": "hk0000001954-1-5",
      "moeSerial": "6032"
    },
    "b": {
      "phrase": "（　）嘴鼓",
      "zhuyin": "dabˊ",
      "answer": "答",
      "meaning": "閒聊",
      "word": "答嘴鼓",
      "wordPinyin": "dabˊ zheˆ guˆ",
      "audioId": "hk0000001931-2-5-1",
      "moeSerial": "13890"
    },
    "choices": [
      "搭",
      "答",
      "褡",
      "貼"
    ],
    "memoryTip": "兩字在詔安腔都讀 dabˊ：「搭棚」用「搭」（搭蓋棚子），「答嘴鼓」用「答」（閒聊）"
  },
  {
    "id": "STZ07",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "席 ／ 息",
    "a": {
      "phrase": "退（　）",
      "zhuyin": "sidˊ",
      "answer": "席",
      "meaning": "1.離開坐席",
      "word": "退席",
      "wordPinyin": "toiˆ sidˊ",
      "audioId": "hk0000013259-1-5",
      "moeSerial": "12187"
    },
    "b": {
      "phrase": "信（　）",
      "zhuyin": "sidˊ",
      "answer": "息",
      "meaning": "音訊、消息",
      "word": "信息",
      "wordPinyin": "sinˆ sidˊ",
      "audioId": "hk0000014045-1-5",
      "moeSerial": "12664"
    },
    "choices": [
      "席",
      "息",
      "惜",
      "穡"
    ],
    "memoryTip": "兩字在詔安腔都讀 sidˊ：「退席」用「席」（1.離開坐席），「信息」用「息」（音訊、消息）"
  },
  {
    "id": "STZ08",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "烈 ／ 列",
    "a": {
      "phrase": "激（　）",
      "zhuyin": "liedˋ",
      "answer": "烈",
      "meaning": "強烈、劇烈",
      "word": "激烈",
      "wordPinyin": "gidˊ liedˋ",
      "audioId": "hk0000003848-1-5",
      "moeSerial": "7011"
    },
    "b": {
      "phrase": "行（　）",
      "zhuyin": "liedˋ",
      "answer": "列",
      "meaning": "排列的隊伍中，直者為行，橫者為列",
      "word": "行列",
      "wordPinyin": "hongˋ liedˋ",
      "audioId": "hk0000005627-1-5",
      "moeSerial": "7961"
    },
    "choices": [
      "烈",
      "列",
      "裂",
      "劣"
    ],
    "memoryTip": "兩字在詔安腔都讀 liedˋ：「激烈」用「烈」（強烈、劇烈），「行列」用「列」（排列的隊伍中，直者為行，橫者為列）"
  },
  {
    "id": "STZ09",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "篾 ／ 滅",
    "a": {
      "phrase": "竹（　）",
      "zhuyin": "medˋ",
      "answer": "篾",
      "meaning": "薄而狹長的竹片，可用來編製竹簍、竹籃等",
      "word": "竹篾",
      "wordPinyin": "zhuˊ medˋ",
      "audioId": "hk0000015053-2-5-1",
      "moeSerial": "1618"
    },
    "b": {
      "phrase": "泯（　）",
      "zhuyin": "medˋ",
      "answer": "滅",
      "meaning": "消滅、滅絕",
      "word": "泯滅",
      "wordPinyin": "minˆ medˋ",
      "audioId": "hk0000008616-1-5",
      "moeSerial": "9666"
    },
    "choices": [
      "篾",
      "滅",
      "墨",
      "密"
    ],
    "memoryTip": "兩字在詔安腔都讀 medˋ：「竹篾」用「篾」（薄而狹長的竹片，可用來編製竹簍、竹籃等），「泯滅」用「滅」（消滅、滅絕）"
  },
  {
    "id": "STZ10",
    "dialect": "zhaoan",
    "level": "elementary",
    "pairLabel": "殖 ／ 姪",
    "a": {
      "phrase": "墾（　）",
      "zhuyin": "chidˋ",
      "answer": "殖",
      "meaning": "開墾荒地、種植作物",
      "word": "墾殖",
      "wordPinyin": "kunˆ chidˋ",
      "audioId": "hk0000006898-1-5",
      "moeSerial": "8727"
    },
    "b": {
      "phrase": "你（　）子",
      "zhuyin": "chidˋ",
      "answer": "姪",
      "meaning": "你的姪子",
      "word": "你姪子",
      "wordPinyin": "henˋ chidˋ zuˆ",
      "audioId": "hk0000009310-2-5-1",
      "moeSerial": "15012"
    },
    "choices": [
      "殖",
      "姪",
      "蟄",
      "植"
    ],
    "memoryTip": "兩字在詔安腔都讀 chidˋ：「墾殖」用「殖」（開墾荒地、種植作物），「你姪子」用「姪」（你的姪子）"
  },
  {
    "id": "STZ11",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "脅 ／ 挾",
    "a": {
      "phrase": "威（　）",
      "zhuyin": "hiabˋ",
      "answer": "脅",
      "meaning": "1.以力量加以脅迫",
      "word": "威脅",
      "wordPinyin": "bbuiˇ hiabˋ",
      "audioId": "hk0000013465-1-5",
      "moeSerial": "12310"
    },
    "b": {
      "phrase": "（　）持",
      "zhuyin": "hiabˋ",
      "answer": "挾",
      "meaning": "用威力控制，迫使對方屈服",
      "word": "挾持",
      "wordPinyin": "hiabˋ chiˋ",
      "audioId": "hk0000005251-1-5",
      "moeSerial": "7755"
    },
    "choices": [
      "脅",
      "挾",
      "嗋",
      "洽"
    ],
    "memoryTip": "兩字在詔安腔都讀 hiabˋ：「威脅」用「脅」（1.以力量加以脅迫），「挾持」用「挾」（用威力控制，迫使對方屈服）"
  },
  {
    "id": "STZ12",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "室 ／ 適",
    "a": {
      "phrase": "（　）內",
      "zhuyin": "shidˊ",
      "answer": "室",
      "meaning": "房子的裡面",
      "word": "室內",
      "wordPinyin": "shidˊ nui",
      "audioId": "hk0000011686-1-5",
      "moeSerial": "11343"
    },
    "b": {
      "phrase": "（　）用",
      "zhuyin": "shidˊ",
      "answer": "適",
      "meaning": "合於使用、應用",
      "word": "適用",
      "wordPinyin": "shidˊ rhung",
      "audioId": "hk0000011691-1-5",
      "moeSerial": "11348"
    },
    "choices": [
      "室",
      "適",
      "失",
      "識"
    ],
    "memoryTip": "兩字在詔安腔都讀 shidˊ：「室內」用「室」（房子的裡面），「適用」用「適」（合於使用、應用）"
  },
  {
    "id": "STZ13",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "逼 ／ 迫",
    "a": {
      "phrase": "威（　）",
      "zhuyin": "bedˊ",
      "answer": "逼",
      "meaning": "以威勢脅迫",
      "word": "威逼",
      "wordPinyin": "bbuiˇ bedˊ",
      "audioId": "hk0000013463-1-5",
      "moeSerial": "12308"
    },
    "b": {
      "phrase": "強（　）",
      "zhuyin": "bedˊ",
      "answer": "迫",
      "meaning": "用強力逼迫，使人服從",
      "word": "強迫",
      "wordPinyin": "kiongˋ bedˊ",
      "audioId": "hk0000006991-1-5",
      "moeSerial": "8776"
    },
    "choices": [
      "逼",
      "迫",
      "煏",
      "北"
    ],
    "memoryTip": "兩字在詔安腔都讀 bedˊ：「威逼」用「逼」（以威勢脅迫），「強迫」用「迫」（用強力逼迫，使人服從）"
  },
  {
    "id": "STZ14",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "結 ／ 頡",
    "a": {
      "phrase": "凍（　）",
      "zhuyin": "giedˊ",
      "answer": "結",
      "meaning": "1.液體因冷而凝結",
      "word": "凍結",
      "wordPinyin": "dungˆ giedˊ",
      "audioId": "hk0000002611-1-5",
      "moeSerial": "6323"
    },
    "b": {
      "phrase": "倉（　）",
      "zhuyin": "giedˊ",
      "answer": "頡",
      "meaning": "人名",
      "word": "倉頡",
      "wordPinyin": "congˇ giedˊ",
      "audioId": "hk0000001489-1-5",
      "moeSerial": "5781"
    },
    "choices": [
      "結",
      "頡",
      "潔",
      "蕨"
    ],
    "memoryTip": "兩字在詔安腔都讀 giedˊ：「凍結」用「結」（1.液體因冷而凝結），「倉頡」用「頡」（人名）"
  },
  {
    "id": "STZ15",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "色 ／ 塞",
    "a": {
      "phrase": "五（　）",
      "zhuyin": "sedˊ",
      "answer": "色",
      "meaning": "1.指白、青、黑、赤、黃五種顏色",
      "word": "五色",
      "wordPinyin": "mˆ sedˊ",
      "audioId": "hk0000009149-1-5",
      "moeSerial": "9956"
    },
    "b": {
      "phrase": "（　）鼻",
      "zhuyin": "sedˊ",
      "answer": "塞",
      "meaning": "身體不適的症狀",
      "word": "塞鼻",
      "wordPinyin": "sedˊ pinn",
      "audioId": "hk0000010197-2-5-1",
      "moeSerial": "15138"
    },
    "choices": [
      "色",
      "塞",
      "蝨",
      "虱"
    ],
    "memoryTip": "兩字在詔安腔都讀 sedˊ：「五色」用「色」（1.指白、青、黑、赤、黃五種顏色），「塞鼻」用「塞」（身體不適的症狀）"
  },
  {
    "id": "STZ16",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "合 ／ 袷",
    "a": {
      "phrase": "（　）界",
      "zhuyin": "gabˊ",
      "answer": "合",
      "meaning": "交界",
      "word": "合界",
      "wordPinyin": "gabˊ goiˆ",
      "audioId": "hk0000003466-1-5",
      "moeSerial": "6797"
    },
    "b": {
      "phrase": "（　）子",
      "zhuyin": "gabˊ",
      "answer": "袷",
      "meaning": "一種無袖無領但蔽護胸背的上衣",
      "word": "袷子",
      "wordPinyin": "gabˊ zuˆ",
      "audioId": "hk0000000649-2-5-1",
      "moeSerial": "13667"
    },
    "choices": [
      "合",
      "袷",
      "胛",
      "裌"
    ],
    "memoryTip": "兩字在詔安腔都讀 gabˊ：「合界」用「合」（交界），「袷子」用「袷」（一種無袖無領但蔽護胸背的上衣）"
  },
  {
    "id": "STZ17",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "決 ／ 刮",
    "a": {
      "phrase": "判（　）",
      "zhuyin": "guadˊ",
      "answer": "決",
      "meaning": "法院依據法律對訴訟案件所做的裁判斷定",
      "word": "判決",
      "wordPinyin": "panˆ guadˊ",
      "audioId": "hk0000010027-1-5",
      "moeSerial": "10414"
    },
    "b": {
      "phrase": "（　）痧",
      "zhuyin": "guadˊ",
      "answer": "刮",
      "meaning": "一種民俗療法",
      "word": "刮痧",
      "wordPinyin": "guadˊ saˇ",
      "audioId": "hk0000004667-1-5",
      "moeSerial": "7449"
    },
    "choices": [
      "決",
      "刮",
      "訣",
      "括"
    ],
    "memoryTip": "兩字在詔安腔都讀 guadˊ：「判決」用「決」（法院依據法律對訴訟案件所做的裁判斷定），「刮痧」用「刮」（一種民俗療法）"
  },
  {
    "id": "STZ18",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "庭 ／ 跈",
    "a": {
      "phrase": "大（　）廣眾",
      "zhuyin": "tenˋ",
      "answer": "庭",
      "meaning": "形容人多而公開的場合",
      "word": "大庭廣眾",
      "wordPinyin": "tai tenˋ gongˆ zhungˆ",
      "audioId": "hk0000012537-1-5",
      "moeSerial": "11786"
    },
    "b": {
      "phrase": "（　）契兄",
      "zhuyin": "tenˋ",
      "answer": "跈",
      "meaning": "形容已婚女子外遇",
      "word": "跈契兄",
      "wordPinyin": "tenˋ keˆ hiannˇ",
      "audioId": "hk0000013319-2-5-1",
      "moeSerial": "15554"
    },
    "choices": [
      "庭",
      "跈",
      "渟",
      "停"
    ],
    "memoryTip": "兩字在詔安腔都讀 tenˋ：「大庭廣眾」用「庭」（形容人多而公開的場合），「跈契兄」用「跈」（形容已婚女子外遇）"
  },
  {
    "id": "STZ19",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "兔 ／ 土",
    "a": {
      "phrase": "（　）子",
      "zhuyin": "tuˆ",
      "answer": "兔",
      "meaning": "動物名",
      "word": "兔子",
      "wordPinyin": "tuˆ zuˆ",
      "audioId": "hk0000013202-2-5-1",
      "moeSerial": "15544"
    },
    "b": {
      "phrase": "后（　）",
      "zhuyin": "tuˆ",
      "answer": "土",
      "meaning": "墳墓旁邊的土地神",
      "word": "后土",
      "wordPinyin": "heu tuˆ",
      "audioId": "hk0000005123-1-5",
      "moeSerial": "7679"
    },
    "choices": [
      "兔",
      "土",
      "渡",
      "吐"
    ],
    "memoryTip": "兩字在詔安腔都讀 tuˆ：「兔子」用「兔」（動物名），「后土」用「土」（墳墓旁邊的土地神）"
  },
  {
    "id": "STZ20",
    "dialect": "zhaoan",
    "level": "junior",
    "pairLabel": "殊 ／ 書",
    "a": {
      "phrase": "（　）途同歸",
      "zhuyin": "shiˇ",
      "answer": "殊",
      "meaning": "走不同的道路，卻能到達同一目的",
      "word": "殊途同歸",
      "wordPinyin": "shiˇ tuˋ tungˋ guiˇ",
      "audioId": "hk0000012107-1-5",
      "moeSerial": "11583"
    },
    "b": {
      "phrase": "休（　）",
      "zhuyin": "shiˇ",
      "answer": "書",
      "meaning": "古時候丈夫主動與妻子離婚的退婚書",
      "word": "休書",
      "wordPinyin": "hiuˇ shiˇ",
      "audioId": "hk0000005407-1-5",
      "moeSerial": "7844"
    },
    "choices": [
      "殊",
      "書",
      "詩",
      "尸"
    ],
    "memoryTip": "兩字在詔安腔都讀 shiˇ：「殊途同歸」用「殊」（走不同的道路，卻能到達同一目的），「休書」用「書」（古時候丈夫主動與妻子離婚的退婚書）"
  }
];
