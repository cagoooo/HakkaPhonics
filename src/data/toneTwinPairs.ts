import type { GradeLevel, HakkaDialect } from '../types';

export interface ToneTwinSide {
  phrase: string;
  targetIndex: number;
  answer: string;
  meaning: string;
  wordPinyin: string;
  audioId?: string;
  moeSerial: string;
}

export interface ToneTwinPair {
  id: string;
  dialect: HakkaDialect;
  level: GradeLevel;
  char: string;
  a: ToneTwinSide;
  b: ToneTwinSide;
  choices: string[];
  memoryTip: string;
}

export const TONE_TWIN_PAIRS: ToneTwinPair[] = [
  {
    "id": "TTS01",
    "dialect": "sixian",
    "level": "elementary",
    "char": "老",
    "a": {
      "phrase": "老妹",
      "targetIndex": 0,
      "answer": "loˋ",
      "meaning": "稱謂",
      "wordPinyin": "loˋ moi",
      "audioId": "hk0000007883-1-1",
      "moeSerial": "10747"
    },
    "b": {
      "phrase": "老虎哥",
      "targetIndex": 0,
      "answer": "lo",
      "meaning": "螳螂",
      "wordPinyin": "lo fuˋ goˊ",
      "audioId": "hk0000007937-1-1",
      "moeSerial": "10784"
    },
    "choices": [
      "loˋ",
      "lo",
      "loˊ",
      "loˇ"
    ],
    "memoryTip": "「老」在「老妹」讀 loˋ（上聲 31・調號 ˋ），在「老虎哥」讀 lo（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS02",
    "dialect": "sixian",
    "level": "elementary",
    "char": "屎",
    "a": {
      "phrase": "肚屎",
      "targetIndex": 1,
      "answer": "siiˋ",
      "meaning": "肚子",
      "wordPinyin": "duˋ siiˋ",
      "audioId": "hk0000002485-1-1",
      "moeSerial": "6822"
    },
    "b": {
      "phrase": "菸屎胐",
      "targetIndex": 1,
      "answer": "sii",
      "meaning": "抽菸抽到最後所剩下來的一截",
      "wordPinyin": "ienˊ sii vudˋ",
      "audioId": "hk0000005920-1-1",
      "moeSerial": "9288"
    },
    "choices": [
      "siiˋ",
      "sii",
      "siiˇ",
      "siiˊ"
    ],
    "memoryTip": "「屎」在「肚屎」讀 siiˋ（上聲 31・調號 ˋ），在「菸屎胐」讀 sii（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS03",
    "dialect": "sixian",
    "level": "elementary",
    "char": "煞",
    "a": {
      "phrase": "煞猛",
      "targetIndex": 0,
      "answer": "sadˋ",
      "meaning": "努力、勤奮",
      "wordPinyin": "sadˋ mangˊ",
      "audioId": "hk0000010989-1-1",
      "moeSerial": "12983"
    },
    "b": {
      "phrase": "放人煞",
      "targetIndex": 2,
      "answer": "sod",
      "meaning": "饒恕他人，多用於否定句",
      "wordPinyin": "biong nginˇ sod",
      "audioId": "hk0000000551-1-1",
      "moeSerial": "5387"
    },
    "choices": [
      "sadˋ",
      "sod",
      "sad",
      "sabˋ"
    ],
    "memoryTip": "「煞」在「煞猛」讀 sadˋ（陰入 2・入聲調號 ˋ），在「放人煞」讀 sod（陽入 5・入聲無調號），留意語境與調型差別"
  },
  {
    "id": "TTS04",
    "dialect": "sixian",
    "level": "elementary",
    "char": "漂",
    "a": {
      "phrase": "漂泊",
      "targetIndex": 0,
      "answer": "peuˊ",
      "meaning": "比喻生活不固定，居無定所",
      "wordPinyin": "peuˊ pogˋ",
      "audioId": "hk0000010105-1-1",
      "moeSerial": "12348"
    },
    "b": {
      "phrase": "漂白",
      "targetIndex": 0,
      "answer": "peuˋ",
      "meaning": "以藥劑浸洗布、紙等纖維品，使其變白或去漬",
      "wordPinyin": "peuˋ pag",
      "audioId": "hk0000010117-1-1",
      "moeSerial": "12358"
    },
    "choices": [
      "peuˊ",
      "peuˋ",
      "peuˇ",
      "peu"
    ],
    "memoryTip": "「漂」在「漂泊」讀 peuˊ（陰平 24・調號 ˊ），在「漂白」讀 peuˋ（上聲 31・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTS05",
    "dialect": "sixian",
    "level": "elementary",
    "char": "具",
    "a": {
      "phrase": "具備",
      "targetIndex": 0,
      "answer": "kiˊ",
      "meaning": "具有",
      "wordPinyin": "kiˊ pi",
      "audioId": "hk0000006717-1-1",
      "moeSerial": "9885"
    },
    "b": {
      "phrase": "具體",
      "targetIndex": 0,
      "answer": "ki",
      "meaning": "不抽象、不籠統，有實體存在的",
      "wordPinyin": "ki tiˋ",
      "audioId": "hk0000006759-1-1",
      "moeSerial": "9918"
    },
    "choices": [
      "kiˊ",
      "ki",
      "kiˋ",
      "kiˇ"
    ],
    "memoryTip": "「具」在「具備」讀 kiˊ（陰平 24・調號 ˊ），在「具體」讀 ki（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS06",
    "dialect": "sixian",
    "level": "elementary",
    "char": "膏",
    "a": {
      "phrase": "蝓膏汁帶",
      "targetIndex": 1,
      "answer": "goˊ",
      "meaning": "形容汁液甚多，黏黏滑滑的樣子",
      "wordPinyin": "ieˇ goˊ ziibˋ dai",
      "audioId": "hk0000015477-1-1",
      "moeSerial": "16277"
    },
    "b": {
      "phrase": "膏油",
      "targetIndex": 0,
      "answer": "goˇ",
      "meaning": "上油保養",
      "wordPinyin": "goˇ iuˇ",
      "audioId": "hk0000004329-1-1",
      "moeSerial": "8119"
    },
    "choices": [
      "goˊ",
      "goˇ",
      "go",
      "goˋ"
    ],
    "memoryTip": "「膏」在「蝓膏汁帶」讀 goˊ（陰平 24・調號 ˊ），在「膏油」讀 goˇ（陽平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTS07",
    "dialect": "sixian",
    "level": "elementary",
    "char": "壞",
    "a": {
      "phrase": "好壞",
      "targetIndex": 1,
      "answer": "faiˋ",
      "meaning": "1.好與壞",
      "wordPinyin": "hoˋ faiˋ",
      "audioId": "hk0000005486-1-1",
      "moeSerial": "8951"
    },
    "b": {
      "phrase": "急壞",
      "targetIndex": 1,
      "answer": "fai",
      "meaning": "急得不得了而沒有法子",
      "wordPinyin": "gibˋ fai",
      "audioId": "hk0000003830-1-1",
      "moeSerial": "7763"
    },
    "choices": [
      "faiˋ",
      "fai",
      "faiˊ",
      "faiˇ"
    ],
    "memoryTip": "「壞」在「好壞」讀 faiˋ（上聲 31・調號 ˋ），在「急壞」讀 fai（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS08",
    "dialect": "sixian",
    "level": "elementary",
    "char": "票",
    "a": {
      "phrase": "投票",
      "targetIndex": 1,
      "answer": "peuˊ",
      "meaning": "選舉或表決時將個人意見表達在選票上，再投進票箱",
      "wordPinyin": "teuˇ peuˊ",
      "audioId": "hk0000012642-1-1",
      "moeSerial": "14135"
    },
    "b": {
      "phrase": "紙票",
      "targetIndex": 1,
      "answer": "peu",
      "meaning": "紙幣、鈔票",
      "wordPinyin": "ziiˋ peu",
      "audioId": "hk0000014513-1-1",
      "moeSerial": "15508"
    },
    "choices": [
      "peuˊ",
      "peu",
      "peuˋ",
      "peuˇ"
    ],
    "memoryTip": "「票」在「投票」讀 peuˊ（陰平 24・調號 ˊ），在「紙票」讀 peu（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS09",
    "dialect": "sixian",
    "level": "elementary",
    "char": "更",
    "a": {
      "phrase": "更加",
      "targetIndex": 0,
      "answer": "gien",
      "meaning": "越發、越甚，用來加強程度、數量的說法",
      "wordPinyin": "gien gaˊ",
      "audioId": "hk0000003988-1-1",
      "moeSerial": "7882"
    },
    "b": {
      "phrase": "萬象更新",
      "targetIndex": 2,
      "answer": "gienˊ",
      "meaning": "形容一切景象都變換成新貌了",
      "wordPinyin": "van xiong gienˊ xinˊ",
      "audioId": "hk0000013441-1-1",
      "moeSerial": "14692"
    },
    "choices": [
      "gien",
      "gienˊ",
      "gienˇ",
      "gienˋ"
    ],
    "memoryTip": "「更」在「更加」讀 gien（去聲 55・無調號），在「萬象更新」讀 gienˊ（陰平 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTS10",
    "dialect": "sixian",
    "level": "elementary",
    "char": "載",
    "a": {
      "phrase": "千年萬載",
      "targetIndex": 3,
      "answer": "zaiˋ",
      "meaning": "形容時間悠長、久遠",
      "wordPinyin": "qienˊ ngienˇ van zaiˋ",
      "audioId": "hk0000010675-1-1",
      "moeSerial": "12755"
    },
    "b": {
      "phrase": "記載",
      "targetIndex": 1,
      "answer": "zai",
      "meaning": "1.記錄刊載",
      "wordPinyin": "gi zai",
      "audioId": "hk0000003749-1-1",
      "moeSerial": "7708"
    },
    "choices": [
      "zaiˋ",
      "zai",
      "zaiˊ",
      "zaiˇ"
    ],
    "memoryTip": "「載」在「千年萬載」讀 zaiˋ（上聲 31・調號 ˋ），在「記載」讀 zai（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS11",
    "dialect": "sixian",
    "level": "junior",
    "char": "分",
    "a": {
      "phrase": "分割",
      "targetIndex": 0,
      "answer": "funˊ",
      "meaning": "把整體分開、割裂",
      "wordPinyin": "funˊ godˋ",
      "audioId": "hk0000003245-1-1",
      "moeSerial": "7359"
    },
    "b": {
      "phrase": "福分",
      "targetIndex": 1,
      "answer": "fun",
      "meaning": "人生命中註定應享有的福氣",
      "wordPinyin": "fugˋ fun",
      "audioId": "hk0000003211-1-1",
      "moeSerial": "7333"
    },
    "choices": [
      "funˊ",
      "fun",
      "funˋ",
      "funˇ"
    ],
    "memoryTip": "「分」在「分割」讀 funˊ（陰平 24・調號 ˊ），在「福分」讀 fun（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS12",
    "dialect": "sixian",
    "level": "junior",
    "char": "縱",
    "a": {
      "phrase": "縱壞忒",
      "targetIndex": 0,
      "answer": "jiungˋ",
      "meaning": "寵壞了",
      "wordPinyin": "jiungˋ fai tedˋ",
      "audioId": "hk0000006640-1-1",
      "moeSerial": "9821"
    },
    "b": {
      "phrase": "縱貫",
      "targetIndex": 0,
      "answer": "jiungˊ",
      "meaning": "南北直通",
      "wordPinyin": "jiungˊ gon",
      "audioId": "hk0000006637-1-1",
      "moeSerial": "9818"
    },
    "choices": [
      "jiungˋ",
      "jiungˊ",
      "jiung",
      "jiungˇ"
    ],
    "memoryTip": "「縱」在「縱壞忒」讀 jiungˋ（上聲 31・調號 ˋ），在「縱貫」讀 jiungˊ（陰平 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTS13",
    "dialect": "sixian",
    "level": "junior",
    "char": "丈",
    "a": {
      "phrase": "姑丈公",
      "targetIndex": 1,
      "answer": "congˊ",
      "meaning": "1.稱呼姑丈的父親",
      "wordPinyin": "guˊ congˊ gungˊ",
      "audioId": "hk0000004602-1-1",
      "moeSerial": "8322"
    },
    "b": {
      "phrase": "大丈夫",
      "targetIndex": 1,
      "answer": "cong",
      "meaning": "勇敢剛毅、有志氣的男子",
      "wordPinyin": "tai cong fuˊ",
      "audioId": "hk0000012487-1-1",
      "moeSerial": "14023"
    },
    "choices": [
      "congˊ",
      "cong",
      "congˋ",
      "congˇ"
    ],
    "memoryTip": "「丈」在「姑丈公」讀 congˊ（陰平 24・調號 ˊ），在「大丈夫」讀 cong（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS14",
    "dialect": "sixian",
    "level": "junior",
    "char": "啾",
    "a": {
      "phrase": "啾啾滾",
      "targetIndex": 0,
      "answer": "jiu",
      "meaning": "狀聲詞",
      "wordPinyin": "jiu jiu gunˋ",
      "audioId": "hk0000006621-1-1",
      "moeSerial": "9806"
    },
    "b": {
      "phrase": "啾紅",
      "targetIndex": 0,
      "answer": "jiuˊ",
      "meaning": "很紅",
      "wordPinyin": "jiuˊ fungˇ",
      "audioId": "hk0000006598-1-1",
      "moeSerial": "9797"
    },
    "choices": [
      "jiu",
      "jiuˊ",
      "jiuˋ",
      "jiuˇ"
    ],
    "memoryTip": "「啾」在「啾啾滾」讀 jiu（去聲 55・無調號），在「啾紅」讀 jiuˊ（陰平 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTS15",
    "dialect": "sixian",
    "level": "junior",
    "char": "目",
    "a": {
      "phrase": "出目汁",
      "targetIndex": 1,
      "answer": "mugˋ",
      "meaning": "流眼淚",
      "wordPinyin": "cudˋ mugˋ ziibˋ",
      "audioId": "hk0000001707-1-1",
      "moeSerial": "6222"
    },
    "b": {
      "phrase": "目錄",
      "targetIndex": 0,
      "answer": "mug",
      "meaning": "1.書前所載，供檢閱正文章節的目次",
      "wordPinyin": "mug liug",
      "audioId": "hk0000008927-1-1",
      "moeSerial": "11508"
    },
    "choices": [
      "mugˋ",
      "mug",
      "mudˋ",
      "mud"
    ],
    "memoryTip": "「目」在「出目汁」讀 mugˋ（陰入 2・入聲調號 ˋ），在「目錄」讀 mug（陽入 5・入聲無調號），留意語境與調型差別"
  },
  {
    "id": "TTS16",
    "dialect": "sixian",
    "level": "junior",
    "char": "士",
    "a": {
      "phrase": "信士",
      "targetIndex": 1,
      "answer": "sii",
      "meaning": "1.誠實不欺的人",
      "wordPinyin": "xin sii",
      "audioId": "hk0000014042-1-1",
      "moeSerial": "15141"
    },
    "b": {
      "phrase": "巴士",
      "targetIndex": 1,
      "answer": "siiˋ",
      "meaning": "公車",
      "wordPinyin": "ba siiˋ",
      "audioId": "hk0000000137-1-1",
      "moeSerial": "5089"
    },
    "choices": [
      "sii",
      "siiˋ",
      "siiˇ",
      "siiˊ"
    ],
    "memoryTip": "「士」在「信士」讀 sii（去聲 55・無調號），在「巴士」讀 siiˋ（上聲 31・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTS17",
    "dialect": "sixian",
    "level": "junior",
    "char": "種",
    "a": {
      "phrase": "哪種",
      "targetIndex": 1,
      "answer": "zungˋ",
      "meaning": "哪一種",
      "wordPinyin": "nai zungˋ",
      "audioId": "hk0000009030-1-1",
      "moeSerial": "11582"
    },
    "b": {
      "phrase": "種崩崗",
      "targetIndex": 0,
      "answer": "zung",
      "meaning": "跳崖自殺",
      "wordPinyin": "zung benˊ gongˊ",
      "audioId": "hk0000015178-1-1",
      "moeSerial": "16009"
    },
    "choices": [
      "zungˋ",
      "zung",
      "zungˇ",
      "zungˊ"
    ],
    "memoryTip": "「種」在「哪種」讀 zungˋ（上聲 31・調號 ˋ），在「種崩崗」讀 zung（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS18",
    "dialect": "sixian",
    "level": "junior",
    "char": "唸",
    "a": {
      "phrase": "唸唸唸唸",
      "targetIndex": 0,
      "answer": "ngiamˇ",
      "meaning": "嘮叨、叨唸",
      "wordPinyin": "ngiamˇ ngiamˇ ngiam ngiam",
      "audioId": "hk0000009351-1-1",
      "moeSerial": "11827"
    },
    "b": {
      "phrase": "唸經",
      "targetIndex": 0,
      "answer": "ngiam",
      "meaning": "1.誦讀宗教經典的文句",
      "wordPinyin": "ngiam ginˊ",
      "audioId": "hk0000009361-1-1",
      "moeSerial": "11834"
    },
    "choices": [
      "ngiamˇ",
      "ngiam",
      "ngiamˋ",
      "ngiamˊ"
    ],
    "memoryTip": "「唸」在「唸唸唸唸」讀 ngiamˇ（陽平 11・調號 ˇ），在「唸經」讀 ngiam（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS19",
    "dialect": "sixian",
    "level": "junior",
    "char": "難",
    "a": {
      "phrase": "為難",
      "targetIndex": 1,
      "answer": "nanˇ",
      "meaning": "1.難以下決定",
      "wordPinyin": "viˇ nanˇ",
      "audioId": "hk0000013484-1-1",
      "moeSerial": "14730"
    },
    "b": {
      "phrase": "劫難",
      "targetIndex": 1,
      "answer": "nan",
      "meaning": "命中註定的災難",
      "wordPinyin": "giabˋ nan",
      "audioId": "hk0000003787-1-1",
      "moeSerial": "7734"
    },
    "choices": [
      "nanˇ",
      "nan",
      "nanˋ",
      "nanˊ"
    ],
    "memoryTip": "「難」在「為難」讀 nanˇ（陽平 11・調號 ˇ），在「劫難」讀 nan（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTS20",
    "dialect": "sixian",
    "level": "junior",
    "char": "兩",
    "a": {
      "phrase": "兩儕",
      "targetIndex": 0,
      "answer": "liongˋ",
      "meaning": "兩個人",
      "wordPinyin": "liongˋ saˇ",
      "audioId": "hk0000007743-1-1",
      "moeSerial": "10642"
    },
    "b": {
      "phrase": "斤兩",
      "targetIndex": 1,
      "answer": "liongˊ",
      "meaning": "1.指重量",
      "wordPinyin": "ginˊ liongˊ",
      "audioId": "hk0000004100-1-1",
      "moeSerial": "7965"
    },
    "choices": [
      "liongˋ",
      "liongˊ",
      "liongˇ",
      "liong"
    ],
    "memoryTip": "「兩」在「兩儕」讀 liongˋ（上聲 31・調號 ˋ），在「斤兩」讀 liongˊ（陰平 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTH01",
    "dialect": "hailu",
    "level": "elementary",
    "char": "流",
    "a": {
      "phrase": "寒流",
      "targetIndex": 1,
      "answer": "liu",
      "meaning": "從高緯度地區向低緯度地區流動的冷空氣",
      "wordPinyin": "hon liu",
      "audioId": "hk0000005596-1-2",
      "moeSerial": "9051"
    },
    "b": {
      "phrase": "流流流流",
      "targetIndex": 2,
      "answer": "liuˇ",
      "meaning": "形容水在地上或牆上、身上不停的流淌",
      "wordPinyin": "liu liu liuˇ liuˇ",
      "audioId": "hk0000007794-1-2",
      "moeSerial": "10701"
    },
    "choices": [
      "liu",
      "liuˇ",
      "liuˊ",
      "liuˋ"
    ],
    "memoryTip": "「流」在「寒流」讀 liu（陽平 55・無調號），在「流流流流」讀 liuˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH02",
    "dialect": "hailu",
    "level": "elementary",
    "char": "落",
    "a": {
      "phrase": "落水",
      "targetIndex": 0,
      "answer": "logˋ",
      "meaning": "下雨",
      "wordPinyin": "logˋ shuiˊ",
      "audioId": "hk0000007973-1-2",
      "moeSerial": "10825"
    },
    "b": {
      "phrase": "落下",
      "targetIndex": 0,
      "answer": "lauˇ",
      "meaning": "掉下、脫落",
      "wordPinyin": "lauˇ haˋ",
      "audioId": "hk0000007416-1-2",
      "moeSerial": "10418"
    },
    "choices": [
      "logˋ",
      "lauˇ",
      "log",
      "lodˋ"
    ],
    "memoryTip": "「落」在「落水」讀 logˋ（陽入 2・入聲調號 ˋ），在「落下」讀 lauˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH03",
    "dialect": "hailu",
    "level": "elementary",
    "char": "釘",
    "a": {
      "phrase": "圖釘",
      "targetIndex": 1,
      "answer": "dangˋ",
      "meaning": "固定紙張用的小釘子",
      "wordPinyin": "tu dangˋ",
      "audioId": "hk0000013180-1-2",
      "moeSerial": "14582"
    },
    "b": {
      "phrase": "釘書",
      "targetIndex": 0,
      "answer": "dangˇ",
      "meaning": "用釘、針將紙張裝訂成冊",
      "wordPinyin": "dangˇ shuˋ",
      "audioId": "hk0000002057-1-2",
      "moeSerial": "6486"
    },
    "choices": [
      "dangˋ",
      "dangˇ",
      "dangˊ",
      "dang+"
    ],
    "memoryTip": "「釘」在「圖釘」讀 dangˋ（陰平 53・調號 ˋ），在「釘書」讀 dangˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH04",
    "dialect": "hailu",
    "level": "elementary",
    "char": "抗",
    "a": {
      "phrase": "對抗",
      "targetIndex": 1,
      "answer": "kongˇ",
      "meaning": "對立、抵抗",
      "wordPinyin": "duiˇ kongˇ",
      "audioId": "hk0000002551-1-2",
      "moeSerial": "6875"
    },
    "b": {
      "phrase": "抵抗",
      "targetIndex": 1,
      "answer": "kongˊ",
      "meaning": "抵擋、抗拒",
      "wordPinyin": "diˊ kongˊ",
      "audioId": "hk0000002178-1-2",
      "moeSerial": "6577"
    },
    "choices": [
      "kongˇ",
      "kongˊ",
      "kongˋ",
      "kong+"
    ],
    "memoryTip": "「抗」在「對抗」讀 kongˇ（陰去 11・調號 ˇ），在「抵抗」讀 kongˊ（上聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTH05",
    "dialect": "hailu",
    "level": "elementary",
    "char": "唸",
    "a": {
      "phrase": "唸唸唸唸",
      "targetIndex": 2,
      "answer": "ngiamˇ",
      "meaning": "嘮叨、叨唸",
      "wordPinyin": "ngiam ngiam ngiamˇ ngiamˇ",
      "audioId": "hk0000009351-1-2",
      "moeSerial": "11856"
    },
    "b": {
      "phrase": "唸經",
      "targetIndex": 0,
      "answer": "ngiam+",
      "meaning": "1.誦讀宗教經典的文句",
      "wordPinyin": "ngiam+ ginˋ",
      "audioId": "hk0000009361-1-2",
      "moeSerial": "11863"
    },
    "choices": [
      "ngiamˇ",
      "ngiam+",
      "ngiamˊ",
      "ngiamˋ"
    ],
    "memoryTip": "「唸」在「唸唸唸唸」讀 ngiamˇ（陰去 11・調號 ˇ），在「唸經」讀 ngiam+（陽去 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTH06",
    "dialect": "hailu",
    "level": "elementary",
    "char": "旦",
    "a": {
      "phrase": "原旦",
      "targetIndex": 1,
      "answer": "danˊ",
      "meaning": "1.從前",
      "wordPinyin": "ngien danˊ",
      "audioId": "hk0000009503-1-2",
      "moeSerial": "11946"
    },
    "b": {
      "phrase": "花旦",
      "targetIndex": 1,
      "answer": "danˇ",
      "meaning": "原指傳統戲曲中旦角的一種，主要扮演性格活潑或輕浮潑辣的女子",
      "wordPinyin": "faˋ danˇ",
      "audioId": "hk0000002650-1-2",
      "moeSerial": "6947"
    },
    "choices": [
      "danˊ",
      "danˇ",
      "danˋ",
      "dan+"
    ],
    "memoryTip": "「旦」在「原旦」讀 danˊ（上聲 24・調號 ˊ），在「花旦」讀 danˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH07",
    "dialect": "hailu",
    "level": "elementary",
    "char": "載",
    "a": {
      "phrase": "千年萬載",
      "targetIndex": 3,
      "answer": "zaiˊ",
      "meaning": "形容時間悠長、久遠",
      "wordPinyin": "cienˋ ngien van+ zaiˊ",
      "audioId": "hk0000010675-1-2",
      "moeSerial": "12801"
    },
    "b": {
      "phrase": "記載",
      "targetIndex": 1,
      "answer": "zaiˇ",
      "meaning": "1.記錄刊載",
      "wordPinyin": "giˇ zaiˇ",
      "audioId": "hk0000003749-1-2",
      "moeSerial": "7709"
    },
    "choices": [
      "zaiˊ",
      "zaiˇ",
      "zai",
      "zaiˋ"
    ],
    "memoryTip": "「載」在「千年萬載」讀 zaiˊ（上聲 24・調號 ˊ），在「記載」讀 zaiˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH08",
    "dialect": "hailu",
    "level": "elementary",
    "char": "渡",
    "a": {
      "phrase": "普渡",
      "targetIndex": 1,
      "answer": "tu+",
      "meaning": "備辦祭品、舉行儀式來濟渡無主亡魂或好兄弟",
      "wordPinyin": "puˋ tu+",
      "audioId": "hk0000010417-1-2",
      "moeSerial": "12605"
    },
    "b": {
      "phrase": "渡細人",
      "targetIndex": 0,
      "answer": "tuˇ",
      "meaning": "照顧小孩",
      "wordPinyin": "tuˇ seˇ ngin",
      "audioId": "hk0000013214-1-2",
      "moeSerial": "14606"
    },
    "choices": [
      "tu+",
      "tuˇ",
      "tuˊ",
      "tuˋ"
    ],
    "memoryTip": "「渡」在「普渡」讀 tu+（陽去 33・調號 +），在「渡細人」讀 tuˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH09",
    "dialect": "hailu",
    "level": "elementary",
    "char": "聽",
    "a": {
      "phrase": "愛聽",
      "targetIndex": 1,
      "answer": "tangˋ",
      "meaning": "喜歡聽",
      "wordPinyin": "oiˇ tangˋ",
      "audioId": "hk0000009897-1-2",
      "moeSerial": "12231"
    },
    "b": {
      "phrase": "聽多聽少",
      "targetIndex": 0,
      "answer": "tangˇ",
      "meaning": "採信、接收的多寡",
      "wordPinyin": "tangˇ doˋ tangˇ shauˊ",
      "audioId": "hk0000012617-1-2",
      "moeSerial": "14185"
    },
    "choices": [
      "tangˋ",
      "tangˇ",
      "tang",
      "tang+"
    ],
    "memoryTip": "「聽」在「愛聽」讀 tangˋ（陰平 53・調號 ˋ），在「聽多聽少」讀 tangˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH10",
    "dialect": "hailu",
    "level": "elementary",
    "char": "疏",
    "a": {
      "phrase": "生疏",
      "targetIndex": 1,
      "answer": "soˋ",
      "meaning": "陌生、不熟悉的",
      "wordPinyin": "sangˋ soˋ",
      "audioId": "hk0000011206-1-2",
      "moeSerial": "13178"
    },
    "b": {
      "phrase": "疏散",
      "targetIndex": 0,
      "answer": "soˇ",
      "meaning": "把密集的人員、物質、裝備搬移分散開來",
      "wordPinyin": "soˇ sanˇ",
      "audioId": "hk0000011887-1-2",
      "moeSerial": "13680"
    },
    "choices": [
      "soˋ",
      "soˇ",
      "so",
      "soˊ"
    ],
    "memoryTip": "「疏」在「生疏」讀 soˋ（陰平 53・調號 ˋ），在「疏散」讀 soˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH11",
    "dialect": "hailu",
    "level": "junior",
    "char": "溜",
    "a": {
      "phrase": "生溜苔",
      "targetIndex": 1,
      "answer": "liuˋ",
      "meaning": "長出青苔來",
      "wordPinyin": "sangˋ liuˋ toi",
      "audioId": "hk0000011212-1-2",
      "moeSerial": "13183"
    },
    "b": {
      "phrase": "溜上溜下",
      "targetIndex": 0,
      "answer": "liuˇ",
      "meaning": "1.滑來滑去",
      "wordPinyin": "liuˇ shongˋ liuˇ haˋ",
      "audioId": "hk0000007812-1-2",
      "moeSerial": "10713"
    },
    "choices": [
      "liuˋ",
      "liuˇ",
      "liu",
      "liu+"
    ],
    "memoryTip": "「溜」在「生溜苔」讀 liuˋ（陰平 53・調號 ˋ），在「溜上溜下」讀 liuˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTH12",
    "dialect": "hailu",
    "level": "junior",
    "char": "動",
    "a": {
      "phrase": "動機",
      "targetIndex": 0,
      "answer": "tung+",
      "meaning": "一開始引發人從事某種行為的力量和念頭",
      "wordPinyin": "tung+ giˋ",
      "audioId": "hk0000013345-1-2",
      "moeSerial": "14695"
    },
    "b": {
      "phrase": "動啊著",
      "targetIndex": 0,
      "answer": "tungˋ",
      "meaning": "動輒、動不動",
      "wordPinyin": "tungˋ a+ doˊ",
      "audioId": "hk0000013302-1-2",
      "moeSerial": "14668"
    },
    "choices": [
      "tung+",
      "tungˋ",
      "tungˊ",
      "tung"
    ],
    "memoryTip": "「動」在「動機」讀 tung+（陽去 33・調號 +），在「動啊著」讀 tungˋ（陰平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTH13",
    "dialect": "hailu",
    "level": "junior",
    "char": "啾",
    "a": {
      "phrase": "啾啾滾",
      "targetIndex": 0,
      "answer": "ziuˇ",
      "meaning": "狀聲詞",
      "wordPinyin": "ziuˇ ziuˇ gunˊ",
      "audioId": "hk0000006621-1-2",
      "moeSerial": "9828"
    },
    "b": {
      "phrase": "啾紅",
      "targetIndex": 0,
      "answer": "ziuˋ",
      "meaning": "很紅",
      "wordPinyin": "ziuˋ fung",
      "audioId": "hk0000006598-1-2",
      "moeSerial": "9819"
    },
    "choices": [
      "ziuˇ",
      "ziuˋ",
      "ziuˊ",
      "ziu+"
    ],
    "memoryTip": "「啾」在「啾啾滾」讀 ziuˇ（陰去 11・調號 ˇ），在「啾紅」讀 ziuˋ（陰平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTH14",
    "dialect": "hailu",
    "level": "junior",
    "char": "跳",
    "a": {
      "phrase": "仙人跳",
      "targetIndex": 2,
      "answer": "tiauˇ",
      "meaning": "一種利用女色來引誘男人，以詐取錢財的圈套",
      "wordPinyin": "sienˋ ngin tiauˇ",
      "audioId": "hk0000013923-1-2",
      "moeSerial": "15148"
    },
    "b": {
      "phrase": "跳童",
      "targetIndex": 0,
      "answer": "tiau",
      "meaning": "起乩作法",
      "wordPinyin": "tiau tung",
      "audioId": "hk0000012820-1-2",
      "moeSerial": "14307"
    },
    "choices": [
      "tiauˇ",
      "tiau",
      "tiau+",
      "tiauˋ"
    ],
    "memoryTip": "「跳」在「仙人跳」讀 tiauˇ（陰去 11・調號 ˇ），在「跳童」讀 tiau（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTH15",
    "dialect": "hailu",
    "level": "junior",
    "char": "掣",
    "a": {
      "phrase": "來毋掣",
      "targetIndex": 2,
      "answer": "chad",
      "meaning": "來不及",
      "wordPinyin": "loi m chad",
      "audioId": "hk0000008004-1-2",
      "moeSerial": "10843"
    },
    "b": {
      "phrase": "無閒直掣",
      "targetIndex": 3,
      "answer": "chadˋ",
      "meaning": "形容忙得不可開交",
      "wordPinyin": "mo han chidˋ chadˋ",
      "audioId": "hk0000008746-1-2",
      "moeSerial": "11397"
    },
    "choices": [
      "chad",
      "chadˋ",
      "chag",
      "chagˋ"
    ],
    "memoryTip": "「掣」在「來毋掣」讀 chad（陰入 5・入聲無調號），在「無閒直掣」讀 chadˋ（陽入 2・入聲調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTH16",
    "dialect": "hailu",
    "level": "junior",
    "char": "難",
    "a": {
      "phrase": "為難",
      "targetIndex": 1,
      "answer": "nan",
      "meaning": "1.難以下決定",
      "wordPinyin": "vui nan",
      "audioId": "hk0000013484-1-2",
      "moeSerial": "14811"
    },
    "b": {
      "phrase": "劫難",
      "targetIndex": 1,
      "answer": "nan+",
      "meaning": "命中註定的災難",
      "wordPinyin": "giab nan+",
      "audioId": "hk0000003787-1-2",
      "moeSerial": "7740"
    },
    "choices": [
      "nan",
      "nan+",
      "nanˇ",
      "nanˋ"
    ],
    "memoryTip": "「難」在「為難」讀 nan（陽平 55・無調號），在「劫難」讀 nan+（陽去 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTH17",
    "dialect": "hailu",
    "level": "junior",
    "char": "分",
    "a": {
      "phrase": "分割",
      "targetIndex": 0,
      "answer": "funˋ",
      "meaning": "把整體分開、割裂",
      "wordPinyin": "funˋ god",
      "audioId": "hk0000003245-1-2",
      "moeSerial": "7355"
    },
    "b": {
      "phrase": "福分",
      "targetIndex": 1,
      "answer": "fun+",
      "meaning": "人生命中註定應享有的福氣",
      "wordPinyin": "fug fun+",
      "audioId": "hk0000003211-1-2",
      "moeSerial": "7329"
    },
    "choices": [
      "funˋ",
      "fun+",
      "funˇ",
      "funˊ"
    ],
    "memoryTip": "「分」在「分割」讀 funˋ（陰平 53・調號 ˋ），在「福分」讀 fun+（陽去 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTH18",
    "dialect": "hailu",
    "level": "junior",
    "char": "象",
    "a": {
      "phrase": "氣象臺",
      "targetIndex": 1,
      "answer": "siongˇ",
      "meaning": "觀測天候的機構",
      "wordPinyin": "hiˇ siongˇ toi",
      "audioId": "hk0000005233-1-2",
      "moeSerial": "8795"
    },
    "b": {
      "phrase": "象牙",
      "targetIndex": 0,
      "answer": "siong+",
      "meaning": "象上顎的二根巨大門牙",
      "wordPinyin": "siong+ nga",
      "audioId": "hk0000014127-1-2",
      "moeSerial": "15297"
    },
    "choices": [
      "siongˇ",
      "siong+",
      "siongˋ",
      "siong"
    ],
    "memoryTip": "「象」在「氣象臺」讀 siongˇ（陰去 11・調號 ˇ），在「象牙」讀 siong+（陽去 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTH19",
    "dialect": "hailu",
    "level": "junior",
    "char": "浪",
    "a": {
      "phrase": "波浪",
      "targetIndex": 1,
      "answer": "long+",
      "meaning": "水面因各種力量所形成的週期性起伏運動",
      "wordPinyin": "boˋ long+",
      "audioId": "hk0000000558-1-2",
      "moeSerial": "5387"
    },
    "b": {
      "phrase": "浪浪散",
      "targetIndex": 0,
      "answer": "longˊ",
      "meaning": "散落各處",
      "wordPinyin": "longˊ longˊ sanˇ",
      "audioId": "hk0000008036-1-2",
      "moeSerial": "10865"
    },
    "choices": [
      "long+",
      "longˊ",
      "longˋ",
      "longˇ"
    ],
    "memoryTip": "「浪」在「波浪」讀 long+（陽去 33・調號 +），在「浪浪散」讀 longˊ（上聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTH20",
    "dialect": "hailu",
    "level": "junior",
    "char": "監",
    "a": {
      "phrase": "監人食",
      "targetIndex": 0,
      "answer": "gamˋ",
      "meaning": "強迫、催促他人吃東西",
      "wordPinyin": "gamˋ ngin shidˋ",
      "audioId": "hk0000003510-1-2",
      "moeSerial": "7537"
    },
    "b": {
      "phrase": "監察",
      "targetIndex": 0,
      "answer": "gamˇ",
      "meaning": "監視考察",
      "wordPinyin": "gamˇ cad",
      "audioId": "hk0000003544-1-2",
      "moeSerial": "7559"
    },
    "choices": [
      "gamˋ",
      "gamˇ",
      "gam",
      "gamˊ"
    ],
    "memoryTip": "「監」在「監人食」讀 gamˋ（陰平 53・調號 ˋ），在「監察」讀 gamˇ（陰去 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTD01",
    "dialect": "dapu",
    "level": "elementary",
    "char": "種",
    "a": {
      "phrase": "哪種",
      "targetIndex": 1,
      "answer": "zhungˆ",
      "meaning": "哪一種",
      "wordPinyin": "neˋ zhungˆ",
      "audioId": "hk0000009030-1-3",
      "moeSerial": "11206"
    },
    "b": {
      "phrase": "種崩崗",
      "targetIndex": 0,
      "answer": "zhungˋ",
      "meaning": "跳崖自殺",
      "wordPinyin": "zhungˋ ben+ gong+",
      "audioId": "hk0000015178-1-3",
      "moeSerial": "15441"
    },
    "choices": [
      "zhungˆ",
      "zhungˋ",
      "zhung+",
      "zhungˇ"
    ],
    "memoryTip": "「種」在「哪種」讀 zhungˆ（上聲 31・調號 ˆ），在「種崩崗」讀 zhungˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD02",
    "dialect": "dapu",
    "level": "elementary",
    "char": "溜",
    "a": {
      "phrase": "生溜苔",
      "targetIndex": 1,
      "answer": "liu+",
      "meaning": "長出青苔來",
      "wordPinyin": "sang+ liu+ toiˇ",
      "audioId": "hk0000011212-1-3",
      "moeSerial": "12688"
    },
    "b": {
      "phrase": "流流溜溜",
      "targetIndex": 2,
      "answer": "liuˋ",
      "meaning": "形容人遊手好閒，到處閒晃的樣子",
      "wordPinyin": "liuˇ liuˇ liuˋ liuˋ",
      "audioId": "hk0000007795-1-3",
      "moeSerial": "10347"
    },
    "choices": [
      "liu+",
      "liuˋ",
      "liuˇ",
      "liuˆ"
    ],
    "memoryTip": "「溜」在「生溜苔」讀 liu+（陰平 33・調號 +），在「流流溜溜」讀 liuˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD03",
    "dialect": "dapu",
    "level": "elementary",
    "char": "當",
    "a": {
      "phrase": "一甲當",
      "targetIndex": 2,
      "answer": "dong+",
      "meaning": "相當於一甲",
      "wordPinyin": "rhidˆ gabˆ dong+",
      "audioId": "hk0000005831-1-3",
      "moeSerial": "8985"
    },
    "b": {
      "phrase": "上當",
      "targetIndex": 1,
      "answer": "dongˋ",
      "meaning": "吃虧、被人欺騙",
      "wordPinyin": "shongˋ dongˋ",
      "audioId": "hk0000012041-1-3",
      "moeSerial": "13261"
    },
    "choices": [
      "dong+",
      "dongˋ",
      "dongˊ",
      "dongˇ"
    ],
    "memoryTip": "「當」在「一甲當」讀 dong+（陰平 33・調號 +），在「上當」讀 dongˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD04",
    "dialect": "dapu",
    "level": "elementary",
    "char": "陷",
    "a": {
      "phrase": "淪陷",
      "targetIndex": 1,
      "answer": "hamˆ",
      "meaning": "國土落入敵手",
      "wordPinyin": "lunˇ hamˆ",
      "audioId": "hk0000008113-1-3",
      "moeSerial": "10559"
    },
    "b": {
      "phrase": "陷害",
      "targetIndex": 0,
      "answer": "hamˋ",
      "meaning": "算計他人，使其受害",
      "wordPinyin": "hamˋ hoiˋ",
      "audioId": "hk0000004948-1-3",
      "moeSerial": "8351"
    },
    "choices": [
      "hamˆ",
      "hamˋ",
      "hamˇ",
      "hamˊ"
    ],
    "memoryTip": "「陷」在「淪陷」讀 hamˆ（上聲 31・調號 ˆ），在「陷害」讀 hamˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD05",
    "dialect": "dapu",
    "level": "elementary",
    "char": "擂",
    "a": {
      "phrase": "擂墨",
      "targetIndex": 0,
      "answer": "luiˇ",
      "meaning": "將墨條研磨成墨汁",
      "wordPinyin": "luiˇ medˋ",
      "audioId": "hk0000008097-1-3",
      "moeSerial": "10545"
    },
    "b": {
      "phrase": "頭擂擂",
      "targetIndex": 1,
      "answer": "luiˆ",
      "meaning": "低頭著",
      "wordPinyin": "teuˇ luiˆ luiˆ",
      "audioId": "hk0000012681-1-3",
      "moeSerial": "13647"
    },
    "choices": [
      "luiˇ",
      "luiˆ",
      "luiˋ",
      "lui+"
    ],
    "memoryTip": "「擂」在「擂墨」讀 luiˇ（陽平 113・調號 ˇ），在「頭擂擂」讀 luiˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTD06",
    "dialect": "dapu",
    "level": "elementary",
    "char": "掣",
    "a": {
      "phrase": "走毋掣",
      "targetIndex": 2,
      "answer": "chedˆ",
      "meaning": "1.走避不及",
      "wordPinyin": "zeuˆ mˇ chedˆ",
      "audioId": "hk0000014420-1-3",
      "moeSerial": "14904"
    },
    "b": {
      "phrase": "掣市",
      "targetIndex": 0,
      "answer": "chedˋ",
      "meaning": "暢銷",
      "wordPinyin": "chedˋ shiˋ",
      "audioId": "hk0000000878-1-3",
      "moeSerial": "5536"
    },
    "choices": [
      "chedˆ",
      "chedˋ",
      "cedˆ",
      "cedˋ"
    ],
    "memoryTip": "「掣」在「走毋掣」讀 chedˆ（陰入 21・入聲調號 ˆ），在「掣市」讀 chedˋ（陽入 54・入聲調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD07",
    "dialect": "dapu",
    "level": "elementary",
    "char": "漂",
    "a": {
      "phrase": "漂泊",
      "targetIndex": 0,
      "answer": "piau+",
      "meaning": "比喻生活不固定，居無定所",
      "wordPinyin": "piau+ pogˆ",
      "audioId": "hk0000010105-1-3",
      "moeSerial": "11939"
    },
    "b": {
      "phrase": "漂白",
      "targetIndex": 0,
      "answer": "piauˋ",
      "meaning": "以藥劑浸洗布、紙等纖維品，使其變白或去漬",
      "wordPinyin": "piauˋ pagˋ",
      "audioId": "hk0000010117-1-3",
      "moeSerial": "11948"
    },
    "choices": [
      "piau+",
      "piauˋ",
      "piauˊ",
      "piauˇ"
    ],
    "memoryTip": "「漂」在「漂泊」讀 piau+（陰平 33・調號 +），在「漂白」讀 piauˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD08",
    "dialect": "dapu",
    "level": "elementary",
    "char": "橫",
    "a": {
      "phrase": "丟籬橫壁",
      "targetIndex": 2,
      "answer": "vangˋ",
      "meaning": "形容物品胡亂放置，沒有收拾",
      "wordPinyin": "diu+ liˇ vangˋ biagˆ",
      "audioId": "hk0000002306-1-3",
      "moeSerial": "6552"
    },
    "b": {
      "phrase": "坐上橫桌",
      "targetIndex": 2,
      "answer": "vangˇ",
      "meaning": "坐大位",
      "wordPinyin": "co+ shong+ vangˇ zogˆ",
      "audioId": "hk0000001296-1-3",
      "moeSerial": "5843"
    },
    "choices": [
      "vangˋ",
      "vangˇ",
      "vangˆ",
      "vangˊ"
    ],
    "memoryTip": "「橫」在「丟籬橫壁」讀 vangˋ（去聲 53・調號 ˋ），在「坐上橫桌」讀 vangˇ（陽平 113・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTD09",
    "dialect": "dapu",
    "level": "elementary",
    "char": "筍",
    "a": {
      "phrase": "必筍",
      "targetIndex": 1,
      "answer": "sunˆ",
      "meaning": "發芽、長出芽筍",
      "wordPinyin": "bidˆ sunˆ",
      "audioId": "hk0000000479-1-3",
      "moeSerial": "5275"
    },
    "b": {
      "phrase": "茭白筍",
      "targetIndex": 2,
      "answer": "sunˋ",
      "meaning": "即「茭白筍」",
      "wordPinyin": "ka+ beˋ sunˋ",
      "audioId": "hk0000003587-2-3-1",
      "moeSerial": "15940"
    },
    "choices": [
      "sunˆ",
      "sunˋ",
      "sunˊ",
      "sunˇ"
    ],
    "memoryTip": "「筍」在「必筍」讀 sunˆ（上聲 31・調號 ˆ），在「茭白筍」讀 sunˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD10",
    "dialect": "dapu",
    "level": "elementary",
    "char": "重",
    "a": {
      "phrase": "抬重",
      "targetIndex": 1,
      "answer": "chung+",
      "meaning": "合眾人之力，把棺柩抬起來",
      "wordPinyin": "toiˇ chung+",
      "audioId": "hk0000013107-1-3",
      "moeSerial": "13930"
    },
    "b": {
      "phrase": "重新",
      "targetIndex": 0,
      "answer": "chungˇ",
      "meaning": "從頭開始，再一次",
      "wordPinyin": "chungˇ sin+",
      "audioId": "hk0000001280-1-3",
      "moeSerial": "5835"
    },
    "choices": [
      "chung+",
      "chungˇ",
      "chungˆ",
      "chungˊ"
    ],
    "memoryTip": "「重」在「抬重」讀 chung+（陰平 33・調號 +），在「重新」讀 chungˇ（陽平 113・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTD11",
    "dialect": "dapu",
    "level": "junior",
    "char": "相",
    "a": {
      "phrase": "樣相",
      "targetIndex": 1,
      "answer": "siongˋ",
      "meaning": "（貶）樣子、嘴臉",
      "wordPinyin": "rhongˋ siongˋ",
      "audioId": "hk0000006193-1-3",
      "moeSerial": "9246"
    },
    "b": {
      "phrase": "供求相應",
      "targetIndex": 2,
      "answer": "siong+",
      "meaning": "供應和需求相互符合",
      "wordPinyin": "giung+ kiuˇ siong+ rhinˋ",
      "audioId": "hk0000004269-1-3",
      "moeSerial": "7917"
    },
    "choices": [
      "siongˋ",
      "siong+",
      "siongˇ",
      "siongˊ"
    ],
    "memoryTip": "「相」在「樣相」讀 siongˋ（去聲 53・調號 ˋ），在「供求相應」讀 siong+（陰平 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTD12",
    "dialect": "dapu",
    "level": "junior",
    "char": "項",
    "a": {
      "phrase": "事項",
      "targetIndex": 1,
      "answer": "hongˋ",
      "meaning": "事情的項目",
      "wordPinyin": "siiˋ hongˋ",
      "audioId": "hk0000011621-1-3",
      "moeSerial": "12965"
    },
    "b": {
      "phrase": "嘴項",
      "targetIndex": 1,
      "answer": "hong+",
      "meaning": "嘴巴裡",
      "wordPinyin": "zhoiˋ hong+",
      "audioId": "hk0000014790-1-3",
      "moeSerial": "15180"
    },
    "choices": [
      "hongˋ",
      "hong+",
      "hongˆ",
      "hongˊ"
    ],
    "memoryTip": "「項」在「事項」讀 hongˋ（去聲 53・調號 ˋ），在「嘴項」讀 hong+（陰平 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTD13",
    "dialect": "dapu",
    "level": "junior",
    "char": "待",
    "a": {
      "phrase": "優待",
      "targetIndex": 1,
      "answer": "taiˋ",
      "meaning": "給予豐厚的對待",
      "wordPinyin": "rhiuˇ taiˋ",
      "audioId": "hk0000006265-1-3",
      "moeSerial": "9301"
    },
    "b": {
      "phrase": "待人接物",
      "targetIndex": 0,
      "answer": "taiˆ",
      "meaning": "處理人際關係與事務",
      "wordPinyin": "taiˆ nginˇ ziabˆ vudˋ",
      "audioId": "hk0000012556-1-3",
      "moeSerial": "13564"
    },
    "choices": [
      "taiˋ",
      "taiˆ",
      "taiˇ",
      "taiˊ"
    ],
    "memoryTip": "「待」在「優待」讀 taiˋ（去聲 53・調號 ˋ），在「待人接物」讀 taiˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTD14",
    "dialect": "dapu",
    "level": "junior",
    "char": "壞",
    "a": {
      "phrase": "壞手壞腳",
      "targetIndex": 0,
      "answer": "faiˆ",
      "meaning": "1.手腳有殘疾",
      "wordPinyin": "faiˆ shiuˆ faiˆ giogˆ",
      "audioId": "hk0000002764-1-3",
      "moeSerial": "6884"
    },
    "b": {
      "phrase": "帶壞帶樣",
      "targetIndex": 1,
      "answer": "faiˋ",
      "meaning": "帶頭做壞事、壞榜樣",
      "wordPinyin": "daiˋ faiˋ daiˋ rhongˋ",
      "audioId": "hk0000001988-1-3",
      "moeSerial": "6331"
    },
    "choices": [
      "faiˆ",
      "faiˋ",
      "faiˊ",
      "faiˇ"
    ],
    "memoryTip": "「壞」在「壞手壞腳」讀 faiˆ（上聲 31・調號 ˆ），在「帶壞帶樣」讀 faiˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD15",
    "dialect": "dapu",
    "level": "junior",
    "char": "兩",
    "a": {
      "phrase": "三番兩次",
      "targetIndex": 2,
      "answer": "liongˆ",
      "meaning": "再三、一次又一次",
      "wordPinyin": "sam+ fan+ liongˆ ciiˋ",
      "audioId": "hk0000011056-1-3",
      "moeSerial": "12594"
    },
    "b": {
      "phrase": "斤兩",
      "targetIndex": 1,
      "answer": "liong+",
      "meaning": "1.指重量",
      "wordPinyin": "gin+ liong+",
      "audioId": "hk0000004100-1-3",
      "moeSerial": "7803"
    },
    "choices": [
      "liongˆ",
      "liong+",
      "liongˇ",
      "liongˊ"
    ],
    "memoryTip": "「兩」在「三番兩次」讀 liongˆ（上聲 31・調號 ˆ），在「斤兩」讀 liong+（陰平 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTD16",
    "dialect": "dapu",
    "level": "junior",
    "char": "動",
    "a": {
      "phrase": "動機",
      "targetIndex": 0,
      "answer": "tungˋ",
      "meaning": "一開始引發人從事某種行為的力量和念頭",
      "wordPinyin": "tungˋ gi+",
      "audioId": "hk0000013345-1-3",
      "moeSerial": "14093"
    },
    "b": {
      "phrase": "動啊著",
      "targetIndex": 0,
      "answer": "tung+",
      "meaning": "動輒、動不動",
      "wordPinyin": "tung+ a+ doˆ",
      "audioId": "hk0000013302-1-3",
      "moeSerial": "14066"
    },
    "choices": [
      "tungˋ",
      "tung+",
      "tungˆ",
      "tungˇ"
    ],
    "memoryTip": "「動」在「動機」讀 tungˋ（去聲 53・調號 ˋ），在「動啊著」讀 tung+（陰平 33・調號 +），留意語境與調型差別"
  },
  {
    "id": "TTD17",
    "dialect": "dapu",
    "level": "junior",
    "char": "難",
    "a": {
      "phrase": "好人難做",
      "targetIndex": 2,
      "answer": "nanˇ",
      "meaning": "好意幫助他人而受牽累時感嘆的話",
      "wordPinyin": "hoˆ nginˇ nanˇ zoˋ",
      "audioId": "hk0000005509-1-3",
      "moeSerial": "8740"
    },
    "b": {
      "phrase": "劫難",
      "targetIndex": 1,
      "answer": "nanˋ",
      "meaning": "命中註定的災難",
      "wordPinyin": "giabˆ nanˋ",
      "audioId": "hk0000003787-1-3",
      "moeSerial": "7578"
    },
    "choices": [
      "nanˇ",
      "nanˋ",
      "nan+",
      "nanˊ"
    ],
    "memoryTip": "「難」在「好人難做」讀 nanˇ（陽平 113・調號 ˇ），在「劫難」讀 nanˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD18",
    "dialect": "dapu",
    "level": "junior",
    "char": "糾",
    "a": {
      "phrase": "糾正",
      "targetIndex": 0,
      "answer": "giuˋ",
      "meaning": "改正、矯正",
      "wordPinyin": "giuˋ zhinˋ",
      "audioId": "hk0000004216-1-3",
      "moeSerial": "7880"
    },
    "b": {
      "phrase": "酸糾糾",
      "targetIndex": 1,
      "answer": "giuˇ",
      "meaning": "很酸的樣子",
      "wordPinyin": "son+ giuˇ giuˇ",
      "audioId": "hk0000011952-2-3-1",
      "moeSerial": "16482"
    },
    "choices": [
      "giuˋ",
      "giuˇ",
      "giuˊ",
      "giuˆ"
    ],
    "memoryTip": "「糾」在「糾正」讀 giuˋ（去聲 53・調號 ˋ），在「酸糾糾」讀 giuˇ（陽平 113・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTD19",
    "dialect": "dapu",
    "level": "junior",
    "char": "沉",
    "a": {
      "phrase": "沉撇",
      "targetIndex": 0,
      "answer": "chimˇ",
      "meaning": "沉沒",
      "wordPinyin": "chimˇ pedˆ",
      "audioId": "hk0000001241-2-3-1",
      "moeSerial": "15796"
    },
    "b": {
      "phrase": "頭沉沉",
      "targetIndex": 1,
      "answer": "chimˋ",
      "meaning": "低著頭若有所思或專注於某事的樣子",
      "wordPinyin": "teuˇ chimˋ chimˋ",
      "audioId": "hk0000012674-1-3",
      "moeSerial": "13643"
    },
    "choices": [
      "chimˇ",
      "chimˋ",
      "chim+",
      "chimˆ"
    ],
    "memoryTip": "「沉」在「沉撇」讀 chimˇ（陽平 113・調號 ˇ），在「頭沉沉」讀 chimˋ（去聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTD20",
    "dialect": "dapu",
    "level": "junior",
    "char": "昏",
    "a": {
      "phrase": "昏迷",
      "targetIndex": 0,
      "answer": "fun+",
      "meaning": "喪失知覺、意識",
      "wordPinyin": "fun+ miˇ",
      "audioId": "hk0000003270-1-3",
      "moeSerial": "7214"
    },
    "b": {
      "phrase": "頭昏",
      "targetIndex": 1,
      "answer": "funˇ",
      "meaning": "頭腦昏眩",
      "wordPinyin": "teuˇ funˇ",
      "audioId": "hk0000012653-1-3",
      "moeSerial": "13637"
    },
    "choices": [
      "fun+",
      "funˇ",
      "funˋ",
      "funˆ"
    ],
    "memoryTip": "「昏」在「昏迷」讀 fun+（陰平 33・調號 +），在「頭昏」讀 funˇ（陽平 113・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTR01",
    "dialect": "raoping",
    "level": "elementary",
    "char": "量",
    "a": {
      "phrase": "商量",
      "targetIndex": 1,
      "answer": "liong",
      "meaning": "互相討論，交換意見",
      "wordPinyin": "shongˇ liong",
      "audioId": "hk0000012006-1-4",
      "moeSerial": "13614"
    },
    "b": {
      "phrase": "估量",
      "targetIndex": 1,
      "answer": "liongˊ",
      "meaning": "估計、推算",
      "wordPinyin": "guˇ liongˊ",
      "audioId": "hk0000004586-1-4",
      "moeSerial": "8292"
    },
    "choices": [
      "liong",
      "liongˊ",
      "liongˋ",
      "liongˇ"
    ],
    "memoryTip": "「量」在「商量」讀 liong（陽平 55・無調號），在「估量」讀 liongˊ（去聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTR02",
    "dialect": "raoping",
    "level": "elementary",
    "char": "姪",
    "a": {
      "phrase": "姪仔",
      "targetIndex": 0,
      "answer": "chid",
      "meaning": "稱謂",
      "wordPinyin": "chid erˋ",
      "audioId": "hk0000001212-1-4",
      "moeSerial": "5858"
    },
    "b": {
      "phrase": "若姪仔",
      "targetIndex": 1,
      "answer": "chidˋ",
      "meaning": "你的姪子",
      "wordPinyin": "ngia chidˋ erˋ",
      "audioId": "hk0000009310-1-4",
      "moeSerial": "11699"
    },
    "choices": [
      "chid",
      "chidˋ",
      "cid",
      "cidˋ"
    ],
    "memoryTip": "「姪」在「姪仔」讀 chid（陽入 5・入聲無調號），在「若姪仔」讀 chidˋ（陰入 2・入聲調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR03",
    "dialect": "raoping",
    "level": "elementary",
    "char": "償",
    "a": {
      "phrase": "償還",
      "targetIndex": 0,
      "answer": "shong",
      "meaning": "清償、歸還",
      "wordPinyin": "shong van",
      "audioId": "hk0000012036-1-4",
      "moeSerial": "13638"
    },
    "b": {
      "phrase": "補償",
      "targetIndex": 1,
      "answer": "shongˋ",
      "meaning": "彌補、償還損失或不足數",
      "wordPinyin": "buˋ shongˋ",
      "audioId": "hk0000000694-1-4",
      "moeSerial": "5488"
    },
    "choices": [
      "shong",
      "shongˋ",
      "shongˇ",
      "shongˊ"
    ],
    "memoryTip": "「償」在「償還」讀 shong（陽平 55・無調號），在「補償」讀 shongˋ（上聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR04",
    "dialect": "raoping",
    "level": "elementary",
    "char": "丈",
    "a": {
      "phrase": "姑丈公",
      "targetIndex": 1,
      "answer": "chongˇ",
      "meaning": "1.稱呼姑丈的父親",
      "wordPinyin": "guˇ chongˇ gungˇ",
      "audioId": "hk0000004602-1-4",
      "moeSerial": "8305"
    },
    "b": {
      "phrase": "大丈夫",
      "targetIndex": 1,
      "answer": "chongˊ",
      "meaning": "勇敢剛毅、有志氣的男子",
      "wordPinyin": "taiˊ chongˊ fuˇ",
      "audioId": "hk0000012487-1-4",
      "moeSerial": "13921"
    },
    "choices": [
      "chongˇ",
      "chongˊ",
      "chongˋ",
      "chong"
    ],
    "memoryTip": "「丈」在「姑丈公」讀 chongˇ（陰平 11・調號 ˇ），在「大丈夫」讀 chongˊ（去聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTR05",
    "dialect": "raoping",
    "level": "elementary",
    "char": "出",
    "a": {
      "phrase": "出出入入",
      "targetIndex": 0,
      "answer": "chudˋ",
      "meaning": "1.人或物進出頻繁的樣子",
      "wordPinyin": "chudˋ chudˋ ngib ngib",
      "audioId": "hk0000001711-1-4",
      "moeSerial": "6228"
    },
    "b": {
      "phrase": "走出來",
      "targetIndex": 1,
      "answer": "chud",
      "meaning": "1.東西跑出來",
      "wordPinyin": "zeuˋ chud loi",
      "audioId": "hk0000014415-1-4",
      "moeSerial": "15338"
    },
    "choices": [
      "chudˋ",
      "chud",
      "chugˋ",
      "chug"
    ],
    "memoryTip": "「出」在「出出入入」讀 chudˋ（陰入 2・入聲調號 ˋ），在「走出來」讀 chud（陽入 5・入聲無調號），留意語境與調型差別"
  },
  {
    "id": "TTR06",
    "dialect": "raoping",
    "level": "elementary",
    "char": "韶",
    "a": {
      "phrase": "韶早",
      "targetIndex": 0,
      "answer": "shau",
      "meaning": "明天",
      "wordPinyin": "shau zoˋ",
      "audioId": "hk0000011426-1-4",
      "moeSerial": "13194"
    },
    "b": {
      "phrase": "韶清早",
      "targetIndex": 0,
      "answer": "shauˊ",
      "meaning": "明天",
      "wordPinyin": "shauˊ cinˇ zoˋ",
      "audioId": "hk0000011426-2-4-1",
      "moeSerial": "16581"
    },
    "choices": [
      "shau",
      "shauˊ",
      "shauˋ",
      "shauˇ"
    ],
    "memoryTip": "「韶」在「韶早」讀 shau（陽平 55・無調號），在「韶清早」讀 shauˊ（去聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTR07",
    "dialect": "raoping",
    "level": "elementary",
    "char": "葵",
    "a": {
      "phrase": "向日葵",
      "targetIndex": 2,
      "answer": "kuiˊ",
      "meaning": "植物名",
      "wordPinyin": "hiongˋ ngidˋ kuiˊ",
      "audioId": "hk0000005402-1-4",
      "moeSerial": "8867"
    },
    "b": {
      "phrase": "蒲葵",
      "targetIndex": 1,
      "answer": "kui",
      "meaning": "植物名",
      "wordPinyin": "pu kui",
      "audioId": "hk0000010442-1-4",
      "moeSerial": "12483"
    },
    "choices": [
      "kuiˊ",
      "kui",
      "kuiˋ",
      "kuiˇ"
    ],
    "memoryTip": "「葵」在「向日葵」讀 kuiˊ（去聲 24・調號 ˊ），在「蒲葵」讀 kui（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTR08",
    "dialect": "raoping",
    "level": "elementary",
    "char": "杞",
    "a": {
      "phrase": "杞人憂天",
      "targetIndex": 0,
      "answer": "kiˋ",
      "meaning": "比喻不必要的憂慮",
      "wordPinyin": "kiˋ ngin rhiuˇ tienˇ",
      "audioId": "hk0000003706-1-4",
      "moeSerial": "7653"
    },
    "b": {
      "phrase": "樹杞林",
      "targetIndex": 1,
      "answer": "ki",
      "meaning": "地名",
      "wordPinyin": "shuˊ ki na",
      "audioId": "hk0000012231-1-4",
      "moeSerial": "13758"
    },
    "choices": [
      "kiˋ",
      "ki",
      "kiˇ",
      "kiˊ"
    ],
    "memoryTip": "「杞」在「杞人憂天」讀 kiˋ（上聲 53・調號 ˋ），在「樹杞林」讀 ki（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTR09",
    "dialect": "raoping",
    "level": "elementary",
    "char": "父",
    "a": {
      "phrase": "岳父",
      "targetIndex": 1,
      "answer": "fuˊ",
      "meaning": "稱謂",
      "wordPinyin": "ngog fuˊ",
      "audioId": "hk0000009721-1-4",
      "moeSerial": "11969"
    },
    "b": {
      "phrase": "義父爺",
      "targetIndex": 1,
      "answer": "fuˋ",
      "meaning": "稱謂",
      "wordPinyin": "ngiˊ fuˋ rhia",
      "audioId": "hk0000009299-1-4",
      "moeSerial": "11690"
    },
    "choices": [
      "fuˊ",
      "fuˋ",
      "fuˇ",
      "fu"
    ],
    "memoryTip": "「父」在「岳父」讀 fuˊ（去聲 24・調號 ˊ），在「義父爺」讀 fuˋ（上聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR10",
    "dialect": "raoping",
    "level": "elementary",
    "char": "椒",
    "a": {
      "phrase": "番椒",
      "targetIndex": 1,
      "answer": "ziauˇ",
      "meaning": "植物名",
      "wordPinyin": "fanˇ ziauˇ",
      "audioId": "hk0000002793-1-4",
      "moeSerial": "7009"
    },
    "b": {
      "phrase": "辣椒仔",
      "targetIndex": 1,
      "answer": "ziauˋ",
      "meaning": "植物名",
      "wordPinyin": "lad ziauˋ erˋ",
      "audioId": "hk0000007332-1-4",
      "moeSerial": "10253"
    },
    "choices": [
      "ziauˇ",
      "ziauˋ",
      "ziau",
      "ziauˊ"
    ],
    "memoryTip": "「椒」在「番椒」讀 ziauˇ（陰平 11・調號 ˇ），在「辣椒仔」讀 ziauˋ（上聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR11",
    "dialect": "raoping",
    "level": "junior",
    "char": "聚",
    "a": {
      "phrase": "團聚",
      "targetIndex": 1,
      "answer": "ciˊ",
      "meaning": "團圓聚集在一起",
      "wordPinyin": "ton ciˊ",
      "audioId": "hk0000013138-1-4",
      "moeSerial": "14369"
    },
    "b": {
      "phrase": "目聚聚",
      "targetIndex": 1,
      "answer": "ciˋ",
      "meaning": "形容用力瞇眼的樣子",
      "wordPinyin": "mugˋ ciˋ ciˋ",
      "audioId": "hk0000008906-1-4",
      "moeSerial": "11400"
    },
    "choices": [
      "ciˊ",
      "ciˋ",
      "ci",
      "ciˇ"
    ],
    "memoryTip": "「聚」在「團聚」讀 ciˊ（去聲 24・調號 ˊ），在「目聚聚」讀 ciˋ（上聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR12",
    "dialect": "raoping",
    "level": "junior",
    "char": "難",
    "a": {
      "phrase": "好人難做",
      "targetIndex": 2,
      "answer": "nan",
      "meaning": "好意幫助他人而受牽累時感嘆的話",
      "wordPinyin": "hoˋ ngin nan zoˋ",
      "audioId": "hk0000005509-1-4",
      "moeSerial": "8937"
    },
    "b": {
      "phrase": "劫難",
      "targetIndex": 1,
      "answer": "nanˊ",
      "meaning": "命中註定的災難",
      "wordPinyin": "giabˋ nanˊ",
      "audioId": "hk0000003787-1-4",
      "moeSerial": "7715"
    },
    "choices": [
      "nan",
      "nanˊ",
      "nanˋ",
      "nanˇ"
    ],
    "memoryTip": "「難」在「好人難做」讀 nan（陽平 55・無調號），在「劫難」讀 nanˊ（去聲 24・調號 ˊ），留意語境與調型差別"
  },
  {
    "id": "TTR13",
    "dialect": "raoping",
    "level": "junior",
    "char": "啾",
    "a": {
      "phrase": "啾啾滾",
      "targetIndex": 0,
      "answer": "ziuˋ",
      "meaning": "狀聲詞",
      "wordPinyin": "ziuˋ ziuˋ gunˋ",
      "audioId": "hk0000006621-1-4",
      "moeSerial": "9769"
    },
    "b": {
      "phrase": "啾紅",
      "targetIndex": 0,
      "answer": "ziuˇ",
      "meaning": "很紅",
      "wordPinyin": "ziuˇ fung",
      "audioId": "hk0000006598-1-4",
      "moeSerial": "9760"
    },
    "choices": [
      "ziuˋ",
      "ziuˇ",
      "ziu",
      "ziuˊ"
    ],
    "memoryTip": "「啾」在「啾啾滾」讀 ziuˋ（上聲 53・調號 ˋ），在「啾紅」讀 ziuˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTR14",
    "dialect": "raoping",
    "level": "junior",
    "char": "異",
    "a": {
      "phrase": "異鄉",
      "targetIndex": 0,
      "answer": "rhiˊ",
      "meaning": "故鄉以外的地方",
      "wordPinyin": "rhiˊ hiongˇ",
      "audioId": "hk0000005735-1-4",
      "moeSerial": "9112"
    },
    "b": {
      "phrase": "詭異",
      "targetIndex": 1,
      "answer": "rhiˋ",
      "meaning": "奇特怪異",
      "wordPinyin": "guiˋ rhiˋ",
      "audioId": "hk0000004753-1-4",
      "moeSerial": "8412"
    },
    "choices": [
      "rhiˊ",
      "rhiˋ",
      "rhi",
      "rhiˇ"
    ],
    "memoryTip": "「異」在「異鄉」讀 rhiˊ（去聲 24・調號 ˊ），在「詭異」讀 rhiˋ（上聲 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR15",
    "dialect": "raoping",
    "level": "junior",
    "char": "相",
    "a": {
      "phrase": "樣相",
      "targetIndex": 1,
      "answer": "siongˋ",
      "meaning": "（貶）樣子、嘴臉",
      "wordPinyin": "rhiongˊ siongˋ",
      "audioId": "hk0000006193-1-4",
      "moeSerial": "9458"
    },
    "b": {
      "phrase": "供求相應",
      "targetIndex": 2,
      "answer": "siongˇ",
      "meaning": "供應和需求相互符合",
      "wordPinyin": "giungˇ kiu siongˇ rhinˋ",
      "audioId": "hk0000004269-1-4",
      "moeSerial": "8060"
    },
    "choices": [
      "siongˋ",
      "siongˇ",
      "siongˊ",
      "siong"
    ],
    "memoryTip": "「相」在「樣相」讀 siongˋ（上聲 53・調號 ˋ），在「供求相應」讀 siongˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTR16",
    "dialect": "raoping",
    "level": "junior",
    "char": "茉",
    "a": {
      "phrase": "茉莉",
      "targetIndex": 0,
      "answer": "mad",
      "meaning": "植物名",
      "wordPinyin": "mad liˊ",
      "audioId": "hk0000008244-1-4",
      "moeSerial": "10900"
    },
    "b": {
      "phrase": "茉莉花",
      "targetIndex": 0,
      "answer": "madˋ",
      "meaning": "茉莉所開的花朵",
      "wordPinyin": "madˋ liˊ faˇ",
      "audioId": "hk0000008245-1-4",
      "moeSerial": "10901"
    },
    "choices": [
      "mad",
      "madˋ",
      "mag",
      "magˋ"
    ],
    "memoryTip": "「茉」在「茉莉」讀 mad（陽入 5・入聲無調號），在「茉莉花」讀 madˋ（陰入 2・入聲調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTR17",
    "dialect": "raoping",
    "level": "junior",
    "char": "調",
    "a": {
      "phrase": "南腔北調",
      "targetIndex": 3,
      "answer": "tiauˊ",
      "meaning": "兼具各地的腔調",
      "wordPinyin": "nam kiongˇ bedˋ tiauˊ",
      "audioId": "hk0000009055-1-4",
      "moeSerial": "11503"
    },
    "b": {
      "phrase": "調劑",
      "targetIndex": 0,
      "answer": "tiau",
      "meaning": "1.中和生活上的苦樂情緒",
      "wordPinyin": "tiau ziˋ",
      "audioId": "hk0000012836-1-4",
      "moeSerial": "14148"
    },
    "choices": [
      "tiauˊ",
      "tiau",
      "tiauˋ",
      "tiauˇ"
    ],
    "memoryTip": "「調」在「南腔北調」讀 tiauˊ（去聲 24・調號 ˊ），在「調劑」讀 tiau（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTR18",
    "dialect": "raoping",
    "level": "junior",
    "char": "濫",
    "a": {
      "phrase": "淡濫淡濫",
      "targetIndex": 1,
      "answer": "lamˊ",
      "meaning": "指食物淡而無味",
      "wordPinyin": "tamˇ lamˊ tamˇ lamˊ",
      "audioId": "hk0000012566-1-4",
      "moeSerial": "13974"
    },
    "b": {
      "phrase": "目汁濫泔",
      "targetIndex": 2,
      "answer": "lam",
      "meaning": "淚流滿面的樣子",
      "wordPinyin": "mugˋ zhibˋ lam gamˇ",
      "audioId": "hk0000008919-1-4",
      "moeSerial": "11410"
    },
    "choices": [
      "lamˊ",
      "lam",
      "lamˋ",
      "lamˇ"
    ],
    "memoryTip": "「濫」在「淡濫淡濫」讀 lamˊ（去聲 24・調號 ˊ），在「目汁濫泔」讀 lam（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTR19",
    "dialect": "raoping",
    "level": "junior",
    "char": "信",
    "a": {
      "phrase": "信仃仃",
      "targetIndex": 0,
      "answer": "sinˋ",
      "meaning": "深信不疑",
      "wordPinyin": "sinˋ dangˇ dangˇ",
      "audioId": "hk0000014048-1-4",
      "moeSerial": "15054"
    },
    "b": {
      "phrase": "送信仔",
      "targetIndex": 1,
      "answer": "sinˇ",
      "meaning": "傳遞消息或書信",
      "wordPinyin": "sungˋ sinˇ erˋ",
      "audioId": "hk0000012396-1-4",
      "moeSerial": "13862"
    },
    "choices": [
      "sinˋ",
      "sinˇ",
      "sinˊ",
      "sin"
    ],
    "memoryTip": "「信」在「信仃仃」讀 sinˋ（上聲 53・調號 ˋ），在「送信仔」讀 sinˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTR20",
    "dialect": "raoping",
    "level": "junior",
    "char": "漕",
    "a": {
      "phrase": "漕垃圾",
      "targetIndex": 0,
      "answer": "coˋ",
      "meaning": "把垃圾傾倒出來",
      "wordPinyin": "coˋ lebˋ sebˋ",
      "audioId": "hk0000002341-2-4-1",
      "moeSerial": "16276"
    },
    "b": {
      "phrase": "漕忒",
      "targetIndex": 0,
      "answer": "co",
      "meaning": "1.倒光",
      "wordPinyin": "co tedˋ",
      "audioId": "hk0000002339-2-4-1",
      "moeSerial": "16274"
    },
    "choices": [
      "coˋ",
      "co",
      "coˇ",
      "coˊ"
    ],
    "memoryTip": "「漕」在「漕垃圾」讀 coˋ（上聲 53・調號 ˋ），在「漕忒」讀 co（陽平 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ01",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "謂",
    "a": {
      "phrase": "毋謂",
      "targetIndex": 1,
      "answer": "bbuiˆ",
      "meaning": "不要緊、沒關係，不怕",
      "wordPinyin": "mˇ bbuiˆ",
      "audioId": "hk0000008151-2-5-1",
      "moeSerial": "14808"
    },
    "b": {
      "phrase": "稱謂",
      "targetIndex": 1,
      "answer": "bbui",
      "meaning": "對人或物所附加的名稱、稱呼",
      "wordPinyin": "chinˇ bbui",
      "audioId": "hk0000001246-1-5",
      "moeSerial": "5642"
    },
    "choices": [
      "bbuiˆ",
      "bbui",
      "bbuiˋ",
      "bbuiˊ"
    ],
    "memoryTip": "「謂」在「毋謂」讀 bbuiˆ（上聲 31・調號 ˆ），在「稱謂」讀 bbui（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ02",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "媽",
    "a": {
      "phrase": "公媽",
      "targetIndex": 1,
      "answer": "maˆ",
      "meaning": "祖先",
      "wordPinyin": "gungˇ maˆ",
      "audioId": "hk0000000020-2-5-3",
      "moeSerial": "13546"
    },
    "b": {
      "phrase": "阿媽",
      "targetIndex": 1,
      "answer": "maˋ",
      "meaning": "1.稱謂",
      "wordPinyin": "aˇ maˋ",
      "audioId": "hk0000000014-2-5-1",
      "moeSerial": "13544"
    },
    "choices": [
      "maˆ",
      "maˋ",
      "maˇ",
      "maˊ"
    ],
    "memoryTip": "「媽」在「公媽」讀 maˆ（上聲 31・調號 ˆ），在「阿媽」讀 maˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTZ03",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "量",
    "a": {
      "phrase": "量穀",
      "targetIndex": 0,
      "answer": "liongˋ",
      "meaning": "用秤來量秤穀子的重量",
      "wordPinyin": "liongˋ guˊ",
      "audioId": "hk0000007736-1-5",
      "moeSerial": "9172"
    },
    "b": {
      "phrase": "估量",
      "targetIndex": 1,
      "answer": "liong",
      "meaning": "估計、推算",
      "wordPinyin": "guˆ liong",
      "audioId": "hk0000004586-1-5",
      "moeSerial": "7404"
    },
    "choices": [
      "liongˋ",
      "liong",
      "liongˊ",
      "liongˆ"
    ],
    "memoryTip": "「量」在「量穀」讀 liongˋ（陽平 53・調號 ˋ），在「估量」讀 liong（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ04",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "盎",
    "a": {
      "phrase": "盎肚",
      "targetIndex": 0,
      "answer": "angˆ",
      "meaning": "言人器量狹小或吝嗇",
      "wordPinyin": "angˆ duˆ",
      "audioId": "hk0000011430-2-5-1",
      "moeSerial": "15334"
    },
    "b": {
      "phrase": "酒盎",
      "targetIndex": 1,
      "answer": "angˇ",
      "meaning": "一種口小腹大，用來盛酒的容器",
      "wordPinyin": "ziuˆ angˇ",
      "audioId": "hk0000006611-2-5-1",
      "moeSerial": "14608"
    },
    "choices": [
      "angˆ",
      "angˇ",
      "angˊ",
      "angˋ"
    ],
    "memoryTip": "「盎」在「盎肚」讀 angˆ（上聲 31・調號 ˆ），在「酒盎」讀 angˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTZ05",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "提",
    "a": {
      "phrase": "提倡",
      "targetIndex": 0,
      "answer": "teˋ",
      "meaning": "鼓勵、倡導某種事物或風氣",
      "wordPinyin": "teˋ chongˆ",
      "audioId": "hk0000012734-1-5",
      "moeSerial": "11884"
    },
    "b": {
      "phrase": "提蹛",
      "targetIndex": 0,
      "answer": "te",
      "meaning": "拿著",
      "wordPinyin": "te daiˆ",
      "audioId": "hk0000008983-2-5-1",
      "moeSerial": "14946"
    },
    "choices": [
      "teˋ",
      "te",
      "teˇ",
      "teˊ"
    ],
    "memoryTip": "「提」在「提倡」讀 teˋ（陽平 53・調號 ˋ），在「提蹛」讀 te（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ06",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "伸",
    "a": {
      "phrase": "伸一兜",
      "targetIndex": 0,
      "answer": "chin",
      "meaning": "剩下一點點",
      "wordPinyin": "chin rhidˊ deuˇ",
      "audioId": "hk0000001776-2-5-1",
      "moeSerial": "13857"
    },
    "b": {
      "phrase": "伸冤",
      "targetIndex": 0,
      "answer": "chinˇ",
      "meaning": "讓冤情得以解決",
      "wordPinyin": "chinˇ bbienˇ",
      "audioId": "hk0000001759-1-5",
      "moeSerial": "5933"
    },
    "choices": [
      "chin",
      "chinˇ",
      "chinˋ",
      "chinˊ"
    ],
    "memoryTip": "「伸」在「伸一兜」讀 chin（去聲 55・無調號），在「伸冤」讀 chinˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTZ07",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "滿",
    "a": {
      "phrase": "期滿",
      "targetIndex": 1,
      "answer": "manˆ",
      "meaning": "到達約定的期限",
      "wordPinyin": "kiˋ manˆ",
      "audioId": "hk0000006741-1-5",
      "moeSerial": "8645"
    },
    "b": {
      "phrase": "滿叔",
      "targetIndex": 0,
      "answer": "manˇ",
      "meaning": "排行最小的叔父",
      "wordPinyin": "manˇ shuˊ",
      "audioId": "hk0000008278-1-5",
      "moeSerial": "9462"
    },
    "choices": [
      "manˆ",
      "manˇ",
      "manˋ",
      "manˊ"
    ],
    "memoryTip": "「滿」在「期滿」讀 manˆ（上聲 31・調號 ˆ），在「滿叔」讀 manˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTZ08",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "興",
    "a": {
      "phrase": "復興",
      "targetIndex": 1,
      "answer": "hinˇ",
      "meaning": "衰微後使其再度興盛起來，以恢復衰微前的情況",
      "wordPinyin": "fu hinˇ",
      "audioId": "hk0000003232-1-5",
      "moeSerial": "6669"
    },
    "b": {
      "phrase": "興事",
      "targetIndex": 0,
      "answer": "hinˆ",
      "meaning": "好管閒事",
      "wordPinyin": "hinˆ su",
      "audioId": "hk0000005068-2-5-1",
      "moeSerial": "14427"
    },
    "choices": [
      "hinˇ",
      "hinˆ",
      "hin",
      "hinˊ"
    ],
    "memoryTip": "「興」在「復興」讀 hinˇ（陰平 11・調號 ˇ），在「興事」讀 hinˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTZ09",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "教",
    "a": {
      "phrase": "教壞人",
      "targetIndex": 0,
      "answer": "gauˇ",
      "meaning": "把人給教壞，使其行為偏差",
      "wordPinyin": "gauˇ fai nginˋ",
      "audioId": "hk0000003591-1-5",
      "moeSerial": "6861"
    },
    "b": {
      "phrase": "傳教",
      "targetIndex": 1,
      "answer": "gauˆ",
      "meaning": "傳布宗教教義",
      "wordPinyin": "chenˋ gauˆ",
      "audioId": "hk0000001448-1-5",
      "moeSerial": "5756"
    },
    "choices": [
      "gauˇ",
      "gauˆ",
      "gau",
      "gauˊ"
    ],
    "memoryTip": "「教」在「教壞人」讀 gauˇ（陰平 11・調號 ˇ），在「傳教」讀 gauˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTZ10",
    "dialect": "zhaoan",
    "level": "elementary",
    "char": "耗",
    "a": {
      "phrase": "消耗",
      "targetIndex": 1,
      "answer": "hooˇ",
      "meaning": "消遣、戲弄",
      "wordPinyin": "siooˇ hooˇ",
      "audioId": "hk0000011380-1-5",
      "moeSerial": "11173"
    },
    "b": {
      "phrase": "耗損",
      "targetIndex": 0,
      "answer": "hooˆ",
      "meaning": "因使用而漸漸減損",
      "wordPinyin": "hooˆ sunˆ",
      "audioId": "hk0000005450-1-5",
      "moeSerial": "7868"
    },
    "choices": [
      "hooˇ",
      "hooˆ",
      "hooˋ",
      "hoo"
    ],
    "memoryTip": "「耗」在「消耗」讀 hooˇ（陰平 11・調號 ˇ），在「耗損」讀 hooˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTZ11",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "丈",
    "a": {
      "phrase": "你丈夫",
      "targetIndex": 1,
      "answer": "chong",
      "meaning": "你的先生、你的老公",
      "wordPinyin": "henˋ chong buˇ",
      "audioId": "hk0000009312-2-5-1",
      "moeSerial": "15014"
    },
    "b": {
      "phrase": "姑丈",
      "targetIndex": 1,
      "answer": "chongˇ",
      "meaning": "姑姑的丈夫",
      "wordPinyin": "guˇ chongˇ",
      "audioId": "hk0000007907-2-5-1",
      "moeSerial": "168"
    },
    "choices": [
      "chong",
      "chongˇ",
      "chongˆ",
      "chongˋ"
    ],
    "memoryTip": "「丈」在「你丈夫」讀 chong（去聲 55・無調號），在「姑丈」讀 chongˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTZ12",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "係",
    "a": {
      "phrase": "係仰子",
      "targetIndex": 0,
      "answer": "he",
      "meaning": "是怎樣",
      "wordPinyin": "he ngiong zuˆ",
      "audioId": "hk0000005082-2-5-1",
      "moeSerial": "14432"
    },
    "b": {
      "phrase": "裙帶關係",
      "targetIndex": 3,
      "answer": "heˇ",
      "meaning": "譏諷人憑藉著妻子的關係而獲得某些利益",
      "wordPinyin": "kunˋ daiˆ guanˇ heˇ",
      "audioId": "hk0000007046-1-5",
      "moeSerial": "8814"
    },
    "choices": [
      "he",
      "heˇ",
      "heˋ",
      "heˆ"
    ],
    "memoryTip": "「係」在「係仰子」讀 he（去聲 55・無調號），在「裙帶關係」讀 heˇ（陰平 11・調號 ˇ），留意語境與調型差別"
  },
  {
    "id": "TTZ13",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "像",
    "a": {
      "phrase": "塑像",
      "targetIndex": 1,
      "answer": "siong",
      "meaning": "以黏土、油土或蠟等材料塑造而成的作品",
      "wordPinyin": "sooˊ siong",
      "audioId": "hk0000014784-1-5",
      "moeSerial": "13102"
    },
    "b": {
      "phrase": "影像",
      "targetIndex": 1,
      "answer": "siongˆ",
      "meaning": "實物經由攝、錄影而存留在膠片、影碟等載體上的畫面",
      "wordPinyin": "rhiangˆ siongˆ",
      "audioId": "hk0000005818-1-5",
      "moeSerial": "8095"
    },
    "choices": [
      "siong",
      "siongˆ",
      "siongˊ",
      "siongˇ"
    ],
    "memoryTip": "「像」在「塑像」讀 siong（去聲 55・無調號），在「影像」讀 siongˆ（上聲 31・調號 ˆ），留意語境與調型差別"
  },
  {
    "id": "TTZ14",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "綿",
    "a": {
      "phrase": "剁綿",
      "targetIndex": 1,
      "answer": "mien",
      "meaning": "用刀持續向下砍，直至非常細密",
      "wordPinyin": "dogˋ mien",
      "audioId": "hk0000002375-1-5",
      "moeSerial": "6218"
    },
    "b": {
      "phrase": "綿延",
      "targetIndex": 0,
      "answer": "mienˋ",
      "meaning": "連續不斷",
      "wordPinyin": "mienˋ rhenˋ",
      "audioId": "hk0000008549-1-5",
      "moeSerial": "9636"
    },
    "choices": [
      "mien",
      "mienˋ",
      "mienˊ",
      "mienˆ"
    ],
    "memoryTip": "「綿」在「剁綿」讀 mien（去聲 55・無調號），在「綿延」讀 mienˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTZ15",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "調",
    "a": {
      "phrase": "南腔北調",
      "targetIndex": 3,
      "answer": "teeu",
      "meaning": "兼具各地的語言與腔調",
      "wordPinyin": "namˋ kiongˇ bedˊ teeu",
      "audioId": "hk0000009055-1-5",
      "moeSerial": "9900"
    },
    "b": {
      "phrase": "調劑",
      "targetIndex": 0,
      "answer": "teeuˋ",
      "meaning": "1.中和生活上的苦樂情緒",
      "wordPinyin": "teeuˋ zeˆ",
      "audioId": "hk0000012836-1-5",
      "moeSerial": "11944"
    },
    "choices": [
      "teeu",
      "teeuˋ",
      "teeuˊ",
      "teeuˆ"
    ],
    "memoryTip": "「調」在「南腔北調」讀 teeu（去聲 55・無調號），在「調劑」讀 teeuˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTZ16",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "重",
    "a": {
      "phrase": "隆重",
      "targetIndex": 1,
      "answer": "chung",
      "meaning": "盛大而鄭重",
      "wordPinyin": "lungˋ chung",
      "audioId": "hk0000008127-1-5",
      "moeSerial": "9387"
    },
    "b": {
      "phrase": "重疊",
      "targetIndex": 0,
      "answer": "chungˋ",
      "meaning": "層層相疊",
      "wordPinyin": "chungˋ teebˋ",
      "audioId": "hk0000001279-1-5",
      "moeSerial": "5665"
    },
    "choices": [
      "chung",
      "chungˋ",
      "chungˆ",
      "chungˊ"
    ],
    "memoryTip": "「重」在「隆重」讀 chung（去聲 55・無調號），在「重疊」讀 chungˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTZ17",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "剾",
    "a": {
      "phrase": "倒頭剾",
      "targetIndex": 2,
      "answer": "kauˇ",
      "meaning": "指著牛罵馬，意為間接罵人",
      "wordPinyin": "dooˆ teuˋ kauˇ",
      "audioId": "hk0000014508-2-5-1",
      "moeSerial": "15698"
    },
    "b": {
      "phrase": "剾子",
      "targetIndex": 0,
      "answer": "kauˋ",
      "meaning": "裝有利刃，刮平木材所用的工具",
      "wordPinyin": "kauˋ zuˆ",
      "audioId": "hk0000010062-2-5-1",
      "moeSerial": "15131"
    },
    "choices": [
      "kauˇ",
      "kauˋ",
      "kauˆ",
      "kau"
    ],
    "memoryTip": "「剾」在「倒頭剾」讀 kauˇ（陰平 11・調號 ˇ），在「剾子」讀 kauˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  },
  {
    "id": "TTZ18",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "問",
    "a": {
      "phrase": "入莊問俗",
      "targetIndex": 2,
      "answer": "munˆ",
      "meaning": "到了新環境要明瞭當地習俗，以適應那裡的環境",
      "wordPinyin": "ngibˋ zongˇ munˆ siu",
      "audioId": "hk0000009399-1-5",
      "moeSerial": "10082"
    },
    "b": {
      "phrase": "無問題",
      "targetIndex": 1,
      "answer": "mun",
      "meaning": "沒問題",
      "wordPinyin": "moˋ mun teˋ",
      "audioId": "hk0000008718-1-5",
      "moeSerial": "9724"
    },
    "choices": [
      "munˆ",
      "mun",
      "munˇ",
      "munˊ"
    ],
    "memoryTip": "「問」在「入莊問俗」讀 munˆ（上聲 31・調號 ˆ），在「無問題」讀 mun（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ19",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "動",
    "a": {
      "phrase": "動筆",
      "targetIndex": 0,
      "answer": "tungˇ",
      "meaning": "著手拿筆去書寫或作畫",
      "wordPinyin": "tungˇ bidˊ",
      "audioId": "hk0000013300-1-5",
      "moeSerial": "12215"
    },
    "b": {
      "phrase": "動機",
      "targetIndex": 0,
      "answer": "tung",
      "meaning": "一開始引發人從事某種行為的力量和念頭",
      "wordPinyin": "tung giˇ",
      "audioId": "hk0000013345-1-5",
      "moeSerial": "12239"
    },
    "choices": [
      "tungˇ",
      "tung",
      "tungˆ",
      "tungˋ"
    ],
    "memoryTip": "「動」在「動筆」讀 tungˇ（陰平 11・調號 ˇ），在「動機」讀 tung（去聲 55・無調號），留意語境與調型差別"
  },
  {
    "id": "TTZ20",
    "dialect": "zhaoan",
    "level": "junior",
    "char": "灣",
    "a": {
      "phrase": "海灣",
      "targetIndex": 1,
      "answer": "bbanˇ",
      "meaning": "海水深入陸地後所形成的寬廣港灣",
      "wordPinyin": "hoiˆ bbanˇ",
      "audioId": "hk0000005578-1-5",
      "moeSerial": "7927"
    },
    "b": {
      "phrase": "臺灣事",
      "targetIndex": 1,
      "answer": "bbanˋ",
      "meaning": "凡流通於臺灣地區的各族群語言等皆可稱為臺灣話",
      "wordPinyin": "taiˋ bbanˋ su",
      "audioId": "hk0000013114-2-5-1",
      "moeSerial": "15534"
    },
    "choices": [
      "bbanˇ",
      "bbanˋ",
      "bbanˆ",
      "bbanˊ"
    ],
    "memoryTip": "「灣」在「海灣」讀 bbanˇ（陰平 11・調號 ˇ），在「臺灣事」讀 bbanˋ（陽平 53・調號 ˋ），留意語境與調型差別"
  }
];
