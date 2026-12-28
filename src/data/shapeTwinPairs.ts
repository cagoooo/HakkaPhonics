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
  }
];
