import type { PracticeLesson } from "./practice";

/**
 * Three two-person SMT production-line dialogues, one sub-lesson each.
 * Latin parts such as "AOI" and "X" carry no pinyin; fromPinyin only counts Han characters.
 */

export const SMT_EQUIPMENT_LESSON: PracticeLesson = {
  id: "hoi-thoai-thiet-bi-smt",
  title: "Hội thoại 1: Thiết bị chuyền SMT",
  chineseTitle: "介绍SMT线上的设备",
  tag: "Hội thoại SMT",
  description:
    "Hội thoại hai người giới thiệu các máy trên chuyền SMT: máy gắn chip tốc độ cao, lò hàn đối lưu, máy AOI, máy soi X-quang và tủ sấy.",
  icon: "🤖",
  categories: ["Máy móc trên chuyền", "Kiểm tra & Chất lượng", "Linh kiện & Bảo quản"],
  words: [
    // Máy móc trên chuyền
    { hanzi: "设备", pinyin: "she4 bei4", vi: "thiết bị", hanViet: "thiết bị", category: "Máy móc trên chuyền" },
    { hanzi: "大型", pinyin: "da4 xing2", vi: "cỡ lớn", hanViet: "đại hình", category: "Máy móc trên chuyền" },
    { hanzi: "高速", pinyin: "gao1 su4", vi: "tốc độ cao", hanViet: "cao tốc", category: "Máy móc trên chuyền" },
    { hanzi: "贴片机", pinyin: "tie1 pian4 ji1", vi: "máy gắn chip (máy dán linh kiện)", hanViet: "thiếp phiến cơ", category: "Máy móc trên chuyền" },
    { hanzi: "炉子", pinyin: "lu2 zi5", vi: "cái lò", hanViet: "lô tử", category: "Máy móc trên chuyền" },
    { hanzi: "回流焊", pinyin: "hui2 liu2 han4", vi: "lò hàn đối lưu (reflow)", hanViet: "hồi lưu hãn", category: "Máy móc trên chuyền" },
    { hanzi: "烤箱", pinyin: "kao3 xiang1", vi: "lò nướng", hanViet: "khảo tương", category: "Máy móc trên chuyền" },
    { hanzi: "烘箱", pinyin: "hong1 xiang1", vi: "tủ sấy", hanViet: "hồng tương", category: "Máy móc trên chuyền" },

    // Kiểm tra & Chất lượng
    { hanzi: "检测仪", pinyin: "jian3 ce4 yi2", vi: "máy kiểm tra", hanViet: "kiểm trắc nghi", category: "Kiểm tra & Chất lượng" },
    { hanzi: "X光机", pinyin: "guang1 ji1", vi: "máy soi X-quang", hanViet: "X quang cơ", category: "Kiểm tra & Chất lượng" },
    { hanzi: "拍照", pinyin: "pai1 zhao4", vi: "chụp ảnh", hanViet: "phách chiếu", category: "Kiểm tra & Chất lượng" },
    { hanzi: "外观", pinyin: "wai4 guan1", vi: "ngoại quan, bề ngoài", hanViet: "ngoại quan", category: "Kiểm tra & Chất lượng" },
    { hanzi: "焊点", pinyin: "han4 dian3", vi: "mối hàn", hanViet: "hãn điểm", category: "Kiểm tra & Chất lượng" },

    // Linh kiện & Bảo quản
    { hanzi: "芯片", pinyin: "xin1 pian4", vi: "chip, vi mạch", hanViet: "tâm phiến", category: "Linh kiện & Bảo quản" },
    { hanzi: "电路板", pinyin: "dian4 lu4 ban3", vi: "bảng mạch", hanViet: "điện lộ bản", category: "Linh kiện & Bảo quản" },
    { hanzi: "元件", pinyin: "yuan2 jian4", vi: "linh kiện", hanViet: "nguyên kiện", category: "Linh kiện & Bảo quản" },
    { hanzi: "受潮", pinyin: "shou4 chao2", vi: "bị ẩm", hanViet: "thụ triều", category: "Linh kiện & Bảo quản" },
    { hanzi: "除湿", pinyin: "chu2 shi1", vi: "hút ẩm", hanViet: "trừ thấp", category: "Linh kiện & Bảo quản" },
  ],
  sentences: [
    {
      id: 1101,
      hanzi: "请问前面那几台大型设备是什么机器？",
      pinyin: "qing3 wen4 qian2 mian4 na4 ji3 tai2 da4 xing2 she4 bei4 shi4 shen2 me5 ji1 qi4",
      vi: "Xin hỏi mấy máy cỡ lớn phía trước là máy gì thế ạ?",
      situation: "Nhân viên mới hỏi về các máy trên chuyền SMT",
      keywords: ["大型", "设备", "机器"],
    },
    {
      id: 1102,
      hanzi: "第一台是高速贴片机，后面长长的炉子是回流焊。",
      pinyin: "di4 yi1 tai2 shi4 gao1 su4 tie1 pian4 ji1 hou4 mian4 chang2 chang2 de5 lu2 zi5 shi4 hui2 liu2 han4",
      vi: "Máy đầu tiên là máy gắn chip tốc độ cao, cái lò dài phía sau là lò hàn đối lưu.",
      situation: "Giới thiệu thứ tự máy đầu chuyền SMT",
      keywords: ["高速", "贴片机", "回流焊"],
    },
    {
      id: 1103,
      hanzi: "那旁边的AOI检测仪和X光机是做什么用的？",
      pinyin: "na4 pang2 bian1 de5 jian3 ce4 yi2 he2 guang1 ji1 shi4 zuo4 shen2 me5 yong4 de5",
      vi: "Thế máy AOI và máy soi X-quang bên cạnh dùng để làm gì ạ?",
      situation: "Hỏi công dụng của máy kiểm tra chất lượng",
      keywords: ["检测仪", "X光机"],
    },
    {
      id: 1104,
      hanzi: "AOI用来自动拍照查外观，X光机用来看芯片底部焊点。",
      pinyin: "yong4 lai2 zi4 dong4 pai1 zhao4 cha2 wai4 guan1 guang1 ji1 yong4 lai2 kan4 xin1 pian4 di3 bu4 han4 dian3",
      vi: "AOI dùng chụp ảnh tự động kiểm ngoại quan, máy X-quang xem mối hàn dưới đáy chip.",
      situation: "Giải thích công dụng của AOI và máy X-quang",
      keywords: ["拍照", "外观", "芯片", "焊点"],
    },
    {
      id: 1105,
      hanzi: "旁边那个像烤箱一样的设备呢？",
      pinyin: "pang2 bian1 na4 ge5 xiang4 kao3 xiang1 yi1 yang4 de5 she4 bei4 ne5",
      vi: "Còn thiết bị giống cái lò nướng bên cạnh kia ạ?",
      situation: "Hỏi tiếp về thiết bị bên cạnh chuyền",
      keywords: ["烤箱", "设备"],
    },
    {
      id: 1106,
      hanzi: "那是烘箱，用来给受潮的电路板和元件除湿。",
      pinyin: "na4 shi4 hong1 xiang1 yong4 lai2 gei3 shou4 chao2 de5 dian4 lu4 ban3 he2 yuan2 jian4 chu2 shi1",
      vi: "Đó là tủ sấy, dùng để sấy hút ẩm cho bảng mạch và linh kiện bị ẩm.",
      situation: "Giải thích công dụng của tủ sấy",
      keywords: ["烘箱", "受潮", "电路板", "除湿"],
    },
  ],
  writingExercises: [
    {
      id: 1111,
      question: "Hãy giới thiệu với nhân viên mới: máy đầu tiên là máy gắn chip tốc độ cao.",
      hint: "Dùng 第一台 và 贴片机.",
      sampleAnswer: "第一台是高速贴片机。",
      keywords: ["第一台", "高速", "贴片机"],
    },
    {
      id: 1112,
      question: "Hãy giải thích máy X-quang dùng để xem mối hàn dưới đáy chip.",
      hint: "Dùng cấu trúc 用来 + động từ.",
      sampleAnswer: "X光机用来看芯片底部焊点。",
      keywords: ["用来", "芯片", "焊点"],
    },
    {
      id: 1113,
      question: "Bảng mạch bị ẩm rồi, hãy nhắc đồng nghiệp cho vào tủ sấy để hút ẩm.",
      hint: "Dùng 受潮, 烘箱 và 除湿.",
      sampleAnswer: "电路板受潮了，请放进烘箱除湿。",
      keywords: ["受潮", "烘箱", "除湿"],
    },
  ],
  dialogues: [
    {
      id: "smt-thiet-bi",
      title: "Giới thiệu thiết bị trên chuyền SMT",
      chineseTitle: "介绍SMT线上的设备",
      roles: { A: "Nhân viên mới", B: "Kỹ thuật viên chuyền SMT" },
      lines: [
        {
          speaker: "A",
          hanzi: "请问前面那几台大型设备是什么机器？",
          pinyin: "qing3 wen4 qian2 mian4 na4 ji3 tai2 da4 xing2 she4 bei4 shi4 shen2 me5 ji1 qi4",
          vi: "Xin hỏi mấy máy cỡ lớn phía trước là máy gì thế ạ?",
        },
        {
          speaker: "B",
          hanzi: "第一台是高速贴片机，后面长长的炉子是回流焊。",
          pinyin: "di4 yi1 tai2 shi4 gao1 su4 tie1 pian4 ji1 hou4 mian4 chang2 chang2 de5 lu2 zi5 shi4 hui2 liu2 han4",
          vi: "Máy đầu tiên là máy gắn chip tốc độ cao, cái lò dài phía sau là lò hàn đối lưu.",
        },
        {
          speaker: "A",
          hanzi: "那旁边的AOI检测仪和X光机是做什么用的？",
          pinyin: "na4 pang2 bian1 de5 jian3 ce4 yi2 he2 guang1 ji1 shi4 zuo4 shen2 me5 yong4 de5",
          vi: "Thế máy AOI và máy soi X-quang bên cạnh dùng để làm gì ạ?",
        },
        {
          speaker: "B",
          hanzi: "AOI用来自动拍照查外观，X光机用来看芯片底部焊点。",
          pinyin: "yong4 lai2 zi4 dong4 pai1 zhao4 cha2 wai4 guan1 guang1 ji1 yong4 lai2 kan4 xin1 pian4 di3 bu4 han4 dian3",
          vi: "AOI dùng chụp ảnh tự động kiểm ngoại quan, máy X-quang xem mối hàn dưới đáy chip.",
        },
        {
          speaker: "A",
          hanzi: "旁边那个像烤箱一样的设备呢？",
          pinyin: "pang2 bian1 na4 ge5 xiang4 kao3 xiang1 yi1 yang4 de5 she4 bei4 ne5",
          vi: "Còn thiết bị giống cái lò nướng bên cạnh kia ạ?",
        },
        {
          speaker: "B",
          hanzi: "那是烘箱，用来给受潮的电路板和元件除湿。",
          pinyin: "na4 shi4 hong1 xiang1 yong4 lai2 gei3 shou4 chao2 de5 dian4 lu4 ban3 he2 yuan2 jian4 chu2 shi1",
          vi: "Đó là tủ sấy, dùng để sấy hút ẩm cho bảng mạch và linh kiện bị ẩm.",
        },
      ],
    },
  ],
};

export const SMT_REPAIR_LESSON: PracticeLesson = {
  id: "hoi-thoai-sua-chua-han",
  title: "Hội thoại 2: Sửa chữa bằng mỏ hàn và máy khò",
  chineseTitle: "用烙铁和热风枪维修",
  tag: "Hội thoại SMT",
  description:
    "Hội thoại hai người hướng dẫn sửa con chip bị hàn hở: chống tĩnh điện, khò tháo chip, quét chất trợ hàn, hàn lại và soi kiểm tra.",
  icon: "🔧",
  categories: ["Lỗi & Sửa chữa", "Dụng cụ hàn", "Chống tĩnh điện & Kiểm tra"],
  words: [
    // Lỗi & Sửa chữa
    { hanzi: "师傅", pinyin: "shi1 fu5", vi: "sư phụ, thợ cả", hanViet: "sư phó", category: "Lỗi & Sửa chữa" },
    { hanzi: "板子", pinyin: "ban3 zi5", vi: "bo mạch", hanViet: "bản tử", category: "Lỗi & Sửa chữa" },
    { hanzi: "虚焊", pinyin: "xu1 han4", vi: "hàn hở, hàn giả", hanViet: "hư hãn", category: "Lỗi & Sửa chữa" },
    { hanzi: "修", pinyin: "xiu1", vi: "sửa", hanViet: "tu", category: "Lỗi & Sửa chữa" },
    { hanzi: "吹下来", pinyin: "chui1 xia4 lai2", vi: "khò (thổi) tháo ra", hanViet: "xuy hạ lai", category: "Lỗi & Sửa chữa" },
    { hanzi: "清干净", pinyin: "qing1 gan1 jing4", vi: "làm sạch", hanViet: "thanh can tịnh", category: "Lỗi & Sửa chữa" },

    // Dụng cụ hàn
    { hanzi: "热风枪", pinyin: "re4 feng1 qiang1", vi: "máy khò nhiệt", hanViet: "nhiệt phong thương", category: "Dụng cụ hàn" },
    { hanzi: "电烙铁", pinyin: "dian4 lao4 tie3", vi: "mỏ hàn điện", hanViet: "điện lạc thiết", category: "Dụng cụ hàn" },
    { hanzi: "助焊剂", pinyin: "zhu4 han4 ji4", vi: "chất trợ hàn (flux)", hanViet: "trợ hãn tễ", category: "Dụng cụ hàn" },
    { hanzi: "吸锡器", pinyin: "xi1 xi1 qi4", vi: "dụng cụ hút thiếc", hanViet: "hấp tích khí", category: "Dụng cụ hàn" },
    { hanzi: "镊子", pinyin: "nie4 zi5", vi: "cái nhíp", hanViet: "nhiếp tử", category: "Dụng cụ hàn" },
    { hanzi: "锡丝", pinyin: "xi1 si1", vi: "dây thiếc hàn", hanViet: "tích ti", category: "Dụng cụ hàn" },

    // Chống tĩnh điện & Kiểm tra
    { hanzi: "防静电垫", pinyin: "fang2 jing4 dian4 dian4", vi: "thảm chống tĩnh điện", hanViet: "phòng tĩnh điện điếm", category: "Chống tĩnh điện & Kiểm tra" },
    { hanzi: "离子风机", pinyin: "li2 zi3 feng1 ji1", vi: "quạt thổi ion", hanViet: "ly tử phong cơ", category: "Chống tĩnh điện & Kiểm tra" },
    { hanzi: "显微镜", pinyin: "xian3 wei1 jing4", vi: "kính hiển vi", hanViet: "hiển vi kính", category: "Chống tĩnh điện & Kiểm tra" },
    { hanzi: "放大镜", pinyin: "fang4 da4 jing4", vi: "kính lúp", hanViet: "phóng đại kính", category: "Chống tĩnh điện & Kiểm tra" },
    { hanzi: "检查", pinyin: "jian3 cha2", vi: "kiểm tra", hanViet: "kiểm tra", category: "Chống tĩnh điện & Kiểm tra" },
  ],
  sentences: [
    {
      id: 1201,
      hanzi: "师傅，这块板子有一个小芯片虚焊，怎么修？",
      pinyin: "shi1 fu5 zhe4 kuai4 ban3 zi5 you3 yi1 ge4 xiao3 xin1 pian4 xu1 han4 zen3 me5 xiu1",
      vi: "Sư phụ ơi, bo mạch này có một con chip nhỏ bị hàn hở, sửa thế nào ạ?",
      situation: "Công nhân hỏi thợ cả cách sửa lỗi hàn",
      keywords: ["板子", "虚焊", "修"],
    },
    {
      id: 1202,
      hanzi: "先把板子放在防静电垫上，打开离子风机。",
      pinyin: "xian1 ba3 ban3 zi5 fang4 zai4 fang2 jing4 dian4 dian4 shang4 da3 kai1 li2 zi3 feng1 ji1",
      vi: "Đặt bo mạch lên thảm chống tĩnh điện trước, bật quạt thổi ion lên.",
      situation: "Hướng dẫn bước chống tĩnh điện trước khi sửa",
      keywords: ["防静电垫", "离子风机"],
    },
    {
      id: 1203,
      hanzi: "需要用热风枪还是电烙铁？",
      pinyin: "xu1 yao4 yong4 re4 feng1 qiang1 hai2 shi4 dian4 lao4 tie3",
      vi: "Cần dùng máy khò nhiệt hay mỏ hàn điện ạ?",
      situation: "Hỏi chọn dụng cụ hàn phù hợp",
      keywords: ["热风枪", "电烙铁"],
    },
    {
      id: 1204,
      hanzi: "先刷一点助焊剂，用热风枪吹下来，再拿吸锡器清干净。",
      pinyin: "xian1 shua1 yi1 dian3 zhu4 han4 ji4 yong4 re4 feng1 qiang1 chui1 xia4 lai2 zai4 na2 xi1 xi1 qi4 qing1 gan1 jing4",
      vi: "Quét chút chất trợ hàn trước, dùng máy khò thổi ra, rồi lấy hút thiếc làm sạch.",
      situation: "Hướng dẫn tháo chip lỗi khỏi bo mạch",
      keywords: ["助焊剂", "热风枪", "吸锡器"],
    },
    {
      id: 1205,
      hanzi: "然后用镊子夹新芯片，用电烙铁和锡丝焊好对吧？",
      pinyin: "ran2 hou4 yong4 nie4 zi5 jia1 xin1 xin1 pian4 yong4 dian4 lao4 tie3 he2 xi1 si1 han4 hao3 dui4 ba5",
      vi: "Sau đó dùng nhíp gắp chip mới, dùng mỏ hàn và dây thiếc hàn lại đúng không ạ?",
      situation: "Xác nhận lại các bước hàn chip mới",
      keywords: ["镊子", "电烙铁", "锡丝"],
    },
    {
      id: 1206,
      hanzi: "对，焊完在显微镜或放大镜下检查一下。",
      pinyin: "dui4 han4 wan2 zai4 xian3 wei1 jing4 huo4 fang4 da4 jing4 xia4 jian3 cha2 yi1 xia4",
      vi: "Đúng, hàn xong soi kiểm tra lại dưới kính hiển vi hoặc kính lúp.",
      situation: "Nhắc bước kiểm tra sau khi hàn",
      keywords: ["显微镜", "放大镜", "检查"],
    },
  ],
  writingExercises: [
    {
      id: 1211,
      question: "Hãy báo với sư phụ: bo mạch này có một con chip bị hàn hở.",
      hint: "Dùng 板子 và 虚焊.",
      sampleAnswer: "师傅，这块板子有一个芯片虚焊。",
      keywords: ["板子", "芯片", "虚焊"],
    },
    {
      id: 1212,
      question: "Hãy hỏi đồng nghiệp nên dùng máy khò nhiệt hay mỏ hàn điện.",
      hint: "Dùng cấu trúc ... 还是 ...",
      sampleAnswer: "需要用热风枪还是电烙铁？",
      keywords: ["热风枪", "还是", "电烙铁"],
    },
    {
      id: 1213,
      question: "Hãy nhắc đồng nghiệp hàn xong thì soi kiểm tra dưới kính hiển vi.",
      hint: "Dùng 焊完, 显微镜 và 检查一下.",
      sampleAnswer: "焊完在显微镜下检查一下。",
      keywords: ["焊完", "显微镜", "检查"],
    },
  ],
  dialogues: [
    {
      id: "smt-sua-chua-han",
      title: "Hướng dẫn sửa chữa bằng mỏ hàn và máy khò",
      chineseTitle: "用烙铁和热风枪维修",
      roles: { A: "Công nhân sửa chữa", B: "Sư phụ (thợ cả)" },
      lines: [
        {
          speaker: "A",
          hanzi: "师傅，这块板子有一个小芯片虚焊，怎么修？",
          pinyin: "shi1 fu5 zhe4 kuai4 ban3 zi5 you3 yi1 ge4 xiao3 xin1 pian4 xu1 han4 zen3 me5 xiu1",
          vi: "Sư phụ ơi, bo mạch này có một con chip nhỏ bị hàn hở, sửa thế nào ạ?",
        },
        {
          speaker: "B",
          hanzi: "先把板子放在防静电垫上，打开离子风机。",
          pinyin: "xian1 ba3 ban3 zi5 fang4 zai4 fang2 jing4 dian4 dian4 shang4 da3 kai1 li2 zi3 feng1 ji1",
          vi: "Đặt bo mạch lên thảm chống tĩnh điện trước, bật quạt thổi ion lên.",
        },
        {
          speaker: "A",
          hanzi: "需要用热风枪还是电烙铁？",
          pinyin: "xu1 yao4 yong4 re4 feng1 qiang1 hai2 shi4 dian4 lao4 tie3",
          vi: "Cần dùng máy khò nhiệt hay mỏ hàn điện ạ?",
        },
        {
          speaker: "B",
          hanzi: "先刷一点助焊剂，用热风枪吹下来，再拿吸锡器清干净。",
          pinyin: "xian1 shua1 yi1 dian3 zhu4 han4 ji4 yong4 re4 feng1 qiang1 chui1 xia4 lai2 zai4 na2 xi1 xi1 qi4 qing1 gan1 jing4",
          vi: "Quét chút chất trợ hàn trước, dùng máy khò thổi ra, rồi lấy hút thiếc làm sạch.",
        },
        {
          speaker: "A",
          hanzi: "然后用镊子夹新芯片，用电烙铁和锡丝焊好对吧？",
          pinyin: "ran2 hou4 yong4 nie4 zi5 jia1 xin1 xin1 pian4 yong4 dian4 lao4 tie3 he2 xi1 si1 han4 hao3 dui4 ba5",
          vi: "Sau đó dùng nhíp gắp chip mới, dùng mỏ hàn và dây thiếc hàn lại đúng không ạ?",
        },
        {
          speaker: "B",
          hanzi: "对，焊完在显微镜或放大镜下检查一下。",
          pinyin: "dui4 han4 wan2 zai4 xian3 wei1 jing4 huo4 fang4 da4 jing4 xia4 jian3 cha2 yi1 xia4",
          vi: "Đúng, hàn xong soi kiểm tra lại dưới kính hiển vi hoặc kính lúp.",
        },
      ],
    },
  ],
};

export const SMT_TESTING_LESSON: PracticeLesson = {
  id: "hoi-thoai-do-kiem",
  title: "Hội thoại 3: Đo kiểm bằng đồng hồ vạn năng và đồ gá",
  chineseTitle: "用万用表和治具测试",
  tag: "Hội thoại SMT",
  description:
    "Hội thoại hai người về đo kiểm bo nguồn bằng đồng hồ vạn năng và máy hiện sóng, test hàng loạt bằng đồ gá, lắp vỏ bằng máy tra keo và tô vít điện.",
  icon: "📟",
  categories: ["Đo kiểm điện", "Đồ gá & Test", "Lắp ráp"],
  words: [
    // Đo kiểm điện
    { hanzi: "电源板", pinyin: "dian4 yuan2 ban3", vi: "bo nguồn", hanViet: "điện nguyên bản", category: "Đo kiểm điện" },
    { hanzi: "通电", pinyin: "tong1 dian4", vi: "cấp điện, thông điện", hanViet: "thông điện", category: "Đo kiểm điện" },
    { hanzi: "反应", pinyin: "fan3 ying4", vi: "phản hồi, phản ứng", hanViet: "phản ứng", category: "Đo kiểm điện" },
    { hanzi: "万用表", pinyin: "wan4 yong4 biao3", vi: "đồng hồ vạn năng", hanViet: "vạn dụng biểu", category: "Đo kiểm điện" },
    { hanzi: "电压", pinyin: "dian4 ya1", vi: "điện áp", hanViet: "điện áp", category: "Đo kiểm điện" },
    { hanzi: "正常", pinyin: "zheng4 chang2", vi: "bình thường", hanViet: "chính thường", category: "Đo kiểm điện" },
    { hanzi: "示波器", pinyin: "shi4 bo1 qi4", vi: "máy hiện sóng", hanViet: "thị ba khí", category: "Đo kiểm điện" },
    { hanzi: "信号", pinyin: "xin4 hao4", vi: "tín hiệu", hanViet: "tín hiệu", category: "Đo kiểm điện" },
    { hanzi: "波形", pinyin: "bo1 xing2", vi: "dạng sóng", hanViet: "ba hình", category: "Đo kiểm điện" },

    // Đồ gá & Test
    { hanzi: "批量测试", pinyin: "pi1 liang4 ce4 shi4", vi: "test hàng loạt", hanViet: "phê lượng trắc thí", category: "Đồ gá & Test" },
    { hanzi: "主板", pinyin: "zhu3 ban3", vi: "bo mạch chủ", hanViet: "chủ bản", category: "Đồ gá & Test" },
    { hanzi: "专用", pinyin: "zhuan1 yong4", vi: "chuyên dụng", hanViet: "chuyên dụng", category: "Đồ gá & Test" },
    { hanzi: "治具", pinyin: "zhi4 ju4", vi: "đồ gá (jig)", hanViet: "trị cụ", category: "Đồ gá & Test" },
    { hanzi: "测试架", pinyin: "ce4 shi4 jia4", vi: "giá test", hanViet: "trắc thí giá", category: "Đồ gá & Test" },

    // Lắp ráp
    { hanzi: "组装", pinyin: "zu3 zhuang1", vi: "lắp ráp", hanViet: "tổ trang", category: "Lắp ráp" },
    { hanzi: "外壳", pinyin: "wai4 ke2", vi: "vỏ ngoài", hanViet: "ngoại xác", category: "Lắp ráp" },
    { hanzi: "工具", pinyin: "gong1 ju4", vi: "dụng cụ", hanViet: "công cụ", category: "Lắp ráp" },
    { hanzi: "点胶机", pinyin: "dian3 jiao1 ji1", vi: "máy tra keo", hanViet: "điểm giao cơ", category: "Lắp ráp" },
    { hanzi: "固定", pinyin: "gu4 ding4", vi: "cố định", hanViet: "cố định", category: "Lắp ráp" },
    { hanzi: "电批", pinyin: "dian4 pi1", vi: "tô vít điện", hanViet: "điện phê", category: "Lắp ráp" },
    { hanzi: "螺丝", pinyin: "luo2 si1", vi: "ốc vít", hanViet: "loa ti", category: "Lắp ráp" },
  ],
  sentences: [
    {
      id: 1301,
      hanzi: "这台电源板通电没反应，请帮我用万用表测一下。",
      pinyin: "zhe4 tai2 dian4 yuan2 ban3 tong1 dian4 mei2 fan3 ying4 qing3 bang1 wo3 yong4 wan4 yong4 biao3 ce4 yi1 xia4",
      vi: "Bo nguồn này cấp điện không có phản hồi, giúp tôi đo bằng đồng hồ vạn năng chút.",
      situation: "Nhờ đồng nghiệp đo kiểm bo nguồn bị lỗi",
      keywords: ["电源板", "通电", "万用表"],
    },
    {
      id: 1302,
      hanzi: "好，电压正常，我再用示波器看看信号波形。",
      pinyin: "hao3 dian4 ya1 zheng4 chang2 wo3 zai4 yong4 shi4 bo1 qi4 kan4 kan5 xin4 hao4 bo1 xing2",
      vi: "Được, điện áp bình thường, tôi dùng máy hiện sóng xem dạng sóng tín hiệu nữa.",
      situation: "Báo kết quả đo và bước kiểm tra tiếp theo",
      keywords: ["电压", "正常", "示波器", "波形"],
    },
    {
      id: 1303,
      hanzi: "批量测试时怎么测这么快？",
      pinyin: "pi1 liang4 ce4 shi4 shi2 zen3 me5 ce4 zhe4 me5 kuai4",
      vi: "Khi test hàng loạt sao đo nhanh thế ạ?",
      situation: "Hỏi về cách test hàng loạt trên chuyền",
      keywords: ["批量测试"],
    },
    {
      id: 1304,
      hanzi: "把主板放进专用治具和测试架上，一压就能测。",
      pinyin: "ba3 zhu3 ban3 fang4 jin4 zhuan1 yong4 zhi4 ju4 he2 ce4 shi4 jia4 shang4 yi1 ya1 jiu4 neng2 ce4",
      vi: "Đặt bo mạch chủ vào đồ gá và giá test chuyên dụng, ép xuống là đo được luôn.",
      situation: "Giải thích cách dùng đồ gá test",
      keywords: ["主板", "治具", "测试架"],
    },
    {
      id: 1305,
      hanzi: "组装外壳时用什么工具？",
      pinyin: "zu3 zhuang1 wai4 ke2 shi2 yong4 shen2 me5 gong1 ju4",
      vi: "Lúc lắp ráp vỏ dùng dụng cụ gì ạ?",
      situation: "Hỏi dụng cụ ở công đoạn lắp vỏ",
      keywords: ["组装", "外壳", "工具"],
    },
    {
      id: 1306,
      hanzi: "用点胶机打胶固定，再用电批锁紧螺丝。",
      pinyin: "yong4 dian3 jiao1 ji1 da3 jiao1 gu4 ding4 zai4 yong4 dian4 pi1 suo3 jin3 luo2 si1",
      vi: "Dùng máy tra keo cố định, rồi dùng tô vít điện siết chặt ốc.",
      situation: "Hướng dẫn các bước lắp vỏ sản phẩm",
      keywords: ["点胶机", "固定", "电批", "螺丝"],
    },
  ],
  writingExercises: [
    {
      id: 1311,
      question: "Bo nguồn cấp điện không lên, hãy nhờ đồng nghiệp đo bằng đồng hồ vạn năng.",
      hint: "Dùng 通电没反应 và 万用表.",
      sampleAnswer: "电源板通电没反应，请帮我用万用表测一下。",
      keywords: ["通电", "反应", "万用表"],
    },
    {
      id: 1312,
      question: "Hãy báo điện áp bình thường và bạn sẽ xem dạng sóng bằng máy hiện sóng.",
      hint: "Dùng 电压正常 và 示波器.",
      sampleAnswer: "电压正常，我再用示波器看看波形。",
      keywords: ["电压", "示波器", "波形"],
    },
    {
      id: 1313,
      question: "Hãy hướng dẫn: dùng tô vít điện siết chặt ốc vít.",
      hint: "Dùng 电批 và 锁紧螺丝.",
      sampleAnswer: "用电批锁紧螺丝。",
      keywords: ["电批", "螺丝"],
    },
  ],
  dialogues: [
    {
      id: "smt-do-kiem",
      title: "Đo kiểm bằng đồng hồ vạn năng và đồ gá",
      chineseTitle: "用万用表和治具测试",
      roles: { A: "Công nhân chuyền", B: "Kỹ thuật viên test" },
      lines: [
        {
          speaker: "A",
          hanzi: "这台电源板通电没反应，请帮我用万用表测一下。",
          pinyin: "zhe4 tai2 dian4 yuan2 ban3 tong1 dian4 mei2 fan3 ying4 qing3 bang1 wo3 yong4 wan4 yong4 biao3 ce4 yi1 xia4",
          vi: "Bo nguồn này cấp điện không có phản hồi, giúp tôi đo bằng đồng hồ vạn năng chút.",
        },
        {
          speaker: "B",
          hanzi: "好，电压正常，我再用示波器看看信号波形。",
          pinyin: "hao3 dian4 ya1 zheng4 chang2 wo3 zai4 yong4 shi4 bo1 qi4 kan4 kan5 xin4 hao4 bo1 xing2",
          vi: "Được, điện áp bình thường, tôi dùng máy hiện sóng xem dạng sóng tín hiệu nữa.",
        },
        {
          speaker: "A",
          hanzi: "批量测试时怎么测这么快？",
          pinyin: "pi1 liang4 ce4 shi4 shi2 zen3 me5 ce4 zhe4 me5 kuai4",
          vi: "Khi test hàng loạt sao đo nhanh thế ạ?",
        },
        {
          speaker: "B",
          hanzi: "把主板放进专用治具和测试架上，一压就能测。",
          pinyin: "ba3 zhu3 ban3 fang4 jin4 zhuan1 yong4 zhi4 ju4 he2 ce4 shi4 jia4 shang4 yi1 ya1 jiu4 neng2 ce4",
          vi: "Đặt bo mạch chủ vào đồ gá và giá test chuyên dụng, ép xuống là đo được luôn.",
        },
        {
          speaker: "A",
          hanzi: "组装外壳时用什么工具？",
          pinyin: "zu3 zhuang1 wai4 ke2 shi2 yong4 shen2 me5 gong1 ju4",
          vi: "Lúc lắp ráp vỏ dùng dụng cụ gì ạ?",
        },
        {
          speaker: "B",
          hanzi: "用点胶机打胶固定，再用电批锁紧螺丝。",
          pinyin: "yong4 dian3 jiao1 ji1 da3 jiao1 gu4 ding4 zai4 yong4 dian4 pi1 suo3 jin3 luo2 si1",
          vi: "Dùng máy tra keo cố định, rồi dùng tô vít điện siết chặt ốc.",
        },
      ],
    },
  ],
};

export const SMT_DIALOGUE_LESSONS: PracticeLesson[] = [
  SMT_EQUIPMENT_LESSON,
  SMT_REPAIR_LESSON,
  SMT_TESTING_LESSON,
];
