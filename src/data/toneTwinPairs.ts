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
  }
];
