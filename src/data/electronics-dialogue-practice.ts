import type { PracticeLesson } from "./practice";

/**
 * Three two-person electronics-factory dialogues (cleanroom entry, shift meeting, defect sorting),
 * one sub-lesson each. Each dialogue line doubles as a reflex sentence.
 * The 98.5% yield is written out as 百分之九十八点五 so the line can be scored when spoken.
 */

export const CLEANROOM_LESSON: PracticeLesson = {
  id: "hoi-thoai-phong-sach",
  title: "Hội thoại 4: Vào phòng sạch",
  chineseTitle: "新员工进无尘车间",
  tag: "Hội thoại nhà máy điện tử",
  description:
    "Hội thoại hai người hướng dẫn nhân viên mới vào phòng sạch: thay đồ và giày chống tĩnh điện, đội mũ, qua buồng thổi bụi, đeo vòng chống tĩnh điện và tuân thủ kỷ luật.",
  icon: "🧤",
  categories: ["Phòng sạch & Trang phục", "Quy định & An toàn", "Nhà máy & Nhân sự"],
  words: [
    // Nhà máy & Nhân sự
    { hanzi: "电子厂", pinyin: "dian4 zi3 chang3", vi: "nhà máy điện tử", hanViet: "điện tử xưởng", category: "Nhà máy & Nhân sự" },
    { hanzi: "员工", pinyin: "yuan2 gong1", vi: "nhân viên", hanViet: "viên công", category: "Nhà máy & Nhân sự" },
    { hanzi: "车间", pinyin: "che1 jian1", vi: "xưởng sản xuất", hanViet: "xa gian", category: "Nhà máy & Nhân sự" },
    { hanzi: "工位", pinyin: "gong1 wei4", vi: "vị trí làm việc", hanViet: "công vị", category: "Nhà máy & Nhân sự" },

    // Phòng sạch & Trang phục
    { hanzi: "无尘室", pinyin: "wu2 chen2 shi4", vi: "phòng sạch", hanViet: "vô trần thất", category: "Phòng sạch & Trang phục" },
    { hanzi: "静电服", pinyin: "jing4 dian4 fu2", vi: "quần áo chống tĩnh điện", hanViet: "tĩnh điện phục", category: "Phòng sạch & Trang phục" },
    { hanzi: "静电鞋", pinyin: "jing4 dian4 xie2", vi: "giày chống tĩnh điện", hanViet: "tĩnh điện hài", category: "Phòng sạch & Trang phục" },
    { hanzi: "静电帽", pinyin: "jing4 dian4 mao4", vi: "mũ chống tĩnh điện", hanViet: "tĩnh điện mạo", category: "Phòng sạch & Trang phục" },
    { hanzi: "风淋室", pinyin: "feng1 lin2 shi4", vi: "buồng thổi bụi (air shower)", hanViet: "phong lâm thất", category: "Phòng sạch & Trang phục" },
    { hanzi: "灰尘", pinyin: "hui1 chen2", vi: "bụi", hanViet: "hôi trần", category: "Phòng sạch & Trang phục" },

    // Quy định & An toàn
    { hanzi: "防静电手环", pinyin: "fang2 jing4 dian4 shou3 huan2", vi: "vòng tay chống tĩnh điện", hanViet: "phòng tĩnh điện thủ hoàn", category: "Quy định & An toàn" },
    { hanzi: "规定", pinyin: "gui1 ding4", vi: "quy định", hanViet: "quy định", category: "Quy định & An toàn" },
    { hanzi: "严格", pinyin: "yan2 ge2", vi: "nghiêm ngặt", hanViet: "nghiêm cách", category: "Quy định & An toàn" },
    { hanzi: "遵守", pinyin: "zun1 shou3", vi: "tuân thủ", hanViet: "tuân thủ", category: "Quy định & An toàn" },
    { hanzi: "纪律", pinyin: "ji4 lv4", vi: "kỷ luật", hanViet: "kỷ luật", category: "Quy định & An toàn" },
    { hanzi: "安全", pinyin: "an1 quan2", vi: "an toàn", hanViet: "an toàn", category: "Quy định & An toàn" },
  ],
  sentences: [
    {
      id: 1401,
      hanzi: "你好！我是今天新进电子厂的员工，请问怎么进车间？",
      pinyin: "ni3 hao3 wo3 shi4 jin1 tian1 xin1 jin4 dian4 zi3 chang3 de5 yuan2 gong1 qing3 wen4 zen3 me5 jin4 che1 jian1",
      vi: "Chào bạn! Tôi là nhân viên mới vào nhà máy điện tử hôm nay, xin hỏi vào xưởng thế nào?",
      situation: "Nhân viên mới hỏi cách vào xưởng ngày đầu đi làm",
      keywords: ["电子厂", "员工", "车间"],
    },
    {
      id: 1402,
      hanzi: "欢迎你！进入无尘室前，必须先换静电服和静电鞋。",
      pinyin: "huan1 ying2 ni3 jin4 ru4 wu2 chen2 shi4 qian2 bi4 xu1 xian1 huan4 jing4 dian4 fu2 he2 jing4 dian4 xie2",
      vi: "Chào mừng bạn! Trước khi vào phòng sạch phải đổi đồ và giày chống tĩnh điện trước.",
      situation: "Hướng dẫn thay trang phục trước khi vào phòng sạch",
      keywords: ["无尘室", "静电服", "静电鞋"],
    },
    {
      id: 1403,
      hanzi: "头发也要包进静电帽里吗？",
      pinyin: "tou2 fa5 ye3 yao4 bao1 jin4 jing4 dian4 mao4 li3 ma5",
      vi: "Tóc cũng phải bọc vào trong mũ chống tĩnh điện ạ?",
      situation: "Hỏi cách đội mũ chống tĩnh điện",
      keywords: ["头发", "静电帽"],
    },
    {
      id: 1404,
      hanzi: "对，全部包进去，然后去风淋室吹掉灰尘。",
      pinyin: "dui4 quan2 bu4 bao1 jin4 qu4 ran2 hou4 qu4 feng1 lin2 shi4 chui1 diao4 hui1 chen2",
      vi: "Đúng, bọc hết vào, sau đó qua buồng thổi bụi thổi sạch bụi.",
      situation: "Hướng dẫn qua buồng thổi bụi",
      keywords: ["风淋室", "灰尘"],
    },
    {
      id: 1405,
      hanzi: "到了工位以后还有什么规定？",
      pinyin: "dao4 le5 gong1 wei4 yi3 hou4 hai2 you3 shen2 me5 gui1 ding4",
      vi: "Đến vị trí làm việc rồi còn quy định gì nữa không?",
      situation: "Hỏi quy định tại vị trí làm việc",
      keywords: ["工位", "规定"],
    },
    {
      id: 1406,
      hanzi: "戴好防静电手环，还要严格遵守纪律和注意安全。",
      pinyin: "dai4 hao3 fang2 jing4 dian4 shou3 huan2 hai2 yao4 yan2 ge2 zun1 shou3 ji4 lv4 he2 zhu4 yi4 an1 quan2",
      vi: "Đeo vòng chống tĩnh điện cẩn thận, còn phải tuân thủ kỷ luật và chú ý an toàn.",
      situation: "Nhắc quy định an toàn tại vị trí làm việc",
      keywords: ["防静电手环", "遵守", "纪律", "安全"],
    },
  ],
  writingExercises: [
    {
      id: 1411,
      question: "Hãy giới thiệu bạn là nhân viên mới của nhà máy điện tử và hỏi cách vào xưởng.",
      hint: "Dùng 新进, 电子厂 và 怎么进车间.",
      sampleAnswer: "我是新进电子厂的员工，请问怎么进车间？",
      keywords: ["电子厂", "员工", "车间"],
    },
    {
      id: 1412,
      question: "Hãy nhắc nhân viên mới: trước khi vào phòng sạch phải thay quần áo chống tĩnh điện.",
      hint: "Dùng 进入无尘室前 và 必须先.",
      sampleAnswer: "进入无尘室前，必须先换静电服。",
      keywords: ["无尘室", "必须", "静电服"],
    },
    {
      id: 1413,
      question: "Hãy nhắc đồng nghiệp đeo vòng tay chống tĩnh điện và chú ý an toàn.",
      hint: "Dùng 戴好 và 注意安全.",
      sampleAnswer: "戴好防静电手环，注意安全。",
      keywords: ["防静电手环", "安全"],
    },
  ],
  dialogues: [
    {
      id: "dien-tu-phong-sach",
      title: "Hướng dẫn nhân viên mới vào phòng sạch",
      chineseTitle: "新员工进无尘车间",
      roles: { A: "Nhân viên mới", B: "Tổ trưởng hướng dẫn" },
      lines: [
        {
          speaker: "A",
          hanzi: "你好！我是今天新进电子厂的员工，请问怎么进车间？",
          pinyin: "ni3 hao3 wo3 shi4 jin1 tian1 xin1 jin4 dian4 zi3 chang3 de5 yuan2 gong1 qing3 wen4 zen3 me5 jin4 che1 jian1",
          vi: "Chào bạn! Tôi là nhân viên mới vào nhà máy điện tử hôm nay, xin hỏi vào xưởng thế nào?",
        },
        {
          speaker: "B",
          hanzi: "欢迎你！进入无尘室前，必须先换静电服和静电鞋。",
          pinyin: "huan1 ying2 ni3 jin4 ru4 wu2 chen2 shi4 qian2 bi4 xu1 xian1 huan4 jing4 dian4 fu2 he2 jing4 dian4 xie2",
          vi: "Chào mừng bạn! Trước khi vào phòng sạch phải đổi đồ và giày chống tĩnh điện trước.",
        },
        {
          speaker: "A",
          hanzi: "头发也要包进静电帽里吗？",
          pinyin: "tou2 fa5 ye3 yao4 bao1 jin4 jing4 dian4 mao4 li3 ma5",
          vi: "Tóc cũng phải bọc vào trong mũ chống tĩnh điện ạ?",
        },
        {
          speaker: "B",
          hanzi: "对，全部包进去，然后去风淋室吹掉灰尘。",
          pinyin: "dui4 quan2 bu4 bao1 jin4 qu4 ran2 hou4 qu4 feng1 lin2 shi4 chui1 diao4 hui1 chen2",
          vi: "Đúng, bọc hết vào, sau đó qua buồng thổi bụi thổi sạch bụi.",
        },
        {
          speaker: "A",
          hanzi: "到了工位以后还有什么规定？",
          pinyin: "dao4 le5 gong1 wei4 yi3 hou4 hai2 you3 shen2 me5 gui1 ding4",
          vi: "Đến vị trí làm việc rồi còn quy định gì nữa không?",
        },
        {
          speaker: "B",
          hanzi: "戴好防静电手环，还要严格遵守纪律和注意安全。",
          pinyin: "dai4 hao3 fang2 jing4 dian4 shou3 huan2 hai2 yao4 yan2 ge2 zun1 shou3 ji4 lv4 he2 zhu4 yi4 an1 quan2",
          vi: "Đeo vòng chống tĩnh điện cẩn thận, còn phải tuân thủ kỷ luật và chú ý an toàn.",
        },
      ],
    },
  ],
};

export const SHIFT_MEETING_LESSON: PracticeLesson = {
  id: "hoi-thoai-hop-dau-ca",
  title: "Hội thoại 5: Họp đầu ca và bàn giao",
  chineseTitle: "班前会和交接班",
  tag: "Hội thoại nhà máy điện tử",
  description:
    "Hội thoại hai người về họp đầu ca trên dây chuyền: quẹt thẻ, điểm danh, sản phẩm của ca ngày, đơn hàng ca đêm bàn giao, tốc độ chuyền và tỷ lệ hàng đạt.",
  icon: "⏰",
  categories: ["Họp & Chấm công", "Ca làm việc & Đơn hàng", "Năng suất & Chất lượng"],
  words: [
    // Họp & Chấm công
    { hanzi: "打卡", pinyin: "da3 ka3", vi: "quẹt thẻ chấm công", hanViet: "đả tạp", category: "Họp & Chấm công" },
    { hanzi: "准时", pinyin: "zhun3 shi2", vi: "đúng giờ", hanViet: "chuẩn thời", category: "Họp & Chấm công" },
    { hanzi: "集合", pinyin: "ji2 he2", vi: "tập trung", hanViet: "tập hợp", category: "Họp & Chấm công" },
    { hanzi: "点名", pinyin: "dian3 ming2", vi: "điểm danh", hanViet: "điểm danh", category: "Họp & Chấm công" },
    { hanzi: "早会", pinyin: "zao3 hui4", vi: "họp sáng, họp đầu ca", hanViet: "tảo hội", category: "Họp & Chấm công" },

    // Ca làm việc & Đơn hàng
    { hanzi: "白班", pinyin: "bai2 ban1", vi: "ca ngày", hanViet: "bạch ban", category: "Ca làm việc & Đơn hàng" },
    { hanzi: "夜班", pinyin: "ye4 ban1", vi: "ca đêm", hanViet: "dạ ban", category: "Ca làm việc & Đơn hàng" },
    { hanzi: "交接班", pinyin: "jiao1 jie1 ban1", vi: "bàn giao ca", hanViet: "giao tiếp ban", category: "Ca làm việc & Đơn hàng" },
    { hanzi: "产线", pinyin: "chan3 xian4", vi: "chuyền sản xuất", hanViet: "sản tuyến", category: "Ca làm việc & Đơn hàng" },
    { hanzi: "产品", pinyin: "chan3 pin3", vi: "sản phẩm", hanViet: "sản phẩm", category: "Ca làm việc & Đơn hàng" },
    { hanzi: "订单", pinyin: "ding4 dan1", vi: "đơn hàng", hanViet: "đính đơn", category: "Ca làm việc & Đơn hàng" },

    // Năng suất & Chất lượng
    { hanzi: "流水线", pinyin: "liu2 shui3 xian4", vi: "dây chuyền", hanViet: "lưu thủy tuyến", category: "Năng suất & Chất lượng" },
    { hanzi: "速度", pinyin: "su4 du4", vi: "tốc độ", hanViet: "tốc độ", category: "Năng suất & Chất lượng" },
    { hanzi: "效率", pinyin: "xiao4 lv4", vi: "hiệu suất", hanViet: "hiệu suất", category: "Năng suất & Chất lượng" },
    { hanzi: "良率", pinyin: "liang2 lv4", vi: "tỷ lệ hàng đạt", hanViet: "lương suất", category: "Năng suất & Chất lượng" },
    { hanzi: "争取", pinyin: "zheng1 qu3", vi: "phấn đấu, cố gắng đạt", hanViet: "tranh thủ", category: "Năng suất & Chất lượng" },
    { hanzi: "品质", pinyin: "pin3 zhi4", vi: "chất lượng", hanViet: "phẩm chất", category: "Năng suất & Chất lượng" },
  ],
  sentences: [
    {
      id: 1501,
      hanzi: "大家先打卡，七点五十分准时集合点名开早会。",
      pinyin: "da4 jia1 xian1 da3 ka3 qi1 dian3 wu3 shi2 fen1 zhun3 shi2 ji2 he2 dian3 ming2 kai1 zao3 hui4",
      vi: "Mọi người quẹt thẻ trước, 7 giờ 50 đúng giờ tập trung điểm danh họp sáng.",
      situation: "Tổ trưởng nhắc giờ họp đầu ca",
      keywords: ["打卡", "准时", "点名", "早会"],
    },
    {
      id: 1502,
      hanzi: "请问今天白班我们产线要做什么产品？",
      pinyin: "qing3 wen4 jin1 tian1 bai2 ban1 wo3 men5 chan3 xian4 yao4 zuo4 shen2 me5 chan3 pin3",
      vi: "Xin hỏi ca ngày hôm nay chuyền mình làm sản phẩm gì ạ?",
      situation: "Công nhân hỏi kế hoạch sản xuất của ca",
      keywords: ["白班", "产线", "产品"],
    },
    {
      id: 1503,
      hanzi: "继续做昨晚夜班交接班留下来的订单。",
      pinyin: "ji4 xu4 zuo4 zuo2 wan3 ye4 ban1 jiao1 jie1 ban1 liu2 xia4 lai2 de5 ding4 dan1",
      vi: "Tiếp tục làm đơn hàng đêm qua ca đêm bàn giao lại.",
      situation: "Giao việc tiếp nối đơn hàng của ca trước",
      keywords: ["夜班", "交接班", "订单"],
    },
    {
      id: 1504,
      hanzi: "流水线现在的速度怎么样？",
      pinyin: "liu2 shui3 xian4 xian4 zai4 de5 su4 du4 zen3 me5 yang4",
      vi: "Tốc độ dây chuyền hiện tại thế nào ạ?",
      situation: "Hỏi tình hình tốc độ chuyền",
      keywords: ["流水线", "速度"],
    },
    {
      id: 1505,
      hanzi: "不仅效率高，而且昨天良率达到了百分之九十八点五。",
      pinyin: "bu4 jin3 xiao4 lv4 gao1 er2 qie3 zuo2 tian1 liang2 lv4 da2 dao4 le5 bai3 fen1 zhi1 jiu3 shi2 ba1 dian3 wu3",
      vi: "Không những hiệu suất cao mà hôm qua tỷ lệ đạt còn đạt 98,5%.",
      situation: "Báo cáo hiệu suất và tỷ lệ hàng đạt",
      keywords: ["效率", "良率", "达到"],
    },
    {
      id: 1506,
      hanzi: "太好了，今天我们争取更高品质！",
      pinyin: "tai4 hao3 le5 jin1 tian1 wo3 men5 zheng1 qu3 geng4 gao1 pin3 zhi4",
      vi: "Hay quá, hôm nay bọn em phấn đấu chất lượng cao hơn nữa!",
      situation: "Động viên cả chuyền đầu ca",
      keywords: ["争取", "品质"],
    },
  ],
  writingExercises: [
    {
      id: 1511,
      question: "Hãy nhắc mọi người quẹt thẻ trước rồi tập trung đúng giờ để họp sáng.",
      hint: "Dùng 打卡, 准时 và 开早会.",
      sampleAnswer: "大家先打卡，准时集合开早会。",
      keywords: ["打卡", "准时", "早会"],
    },
    {
      id: 1512,
      question: "Hãy hỏi tổ trưởng ca ngày hôm nay chuyền mình làm sản phẩm gì.",
      hint: "Dùng 白班, 产线 và 什么产品.",
      sampleAnswer: "今天白班我们产线要做什么产品？",
      keywords: ["白班", "产线", "产品"],
    },
    {
      id: 1513,
      question: "Hãy báo cáo: không những hiệu suất cao mà tỷ lệ hàng đạt cũng cao.",
      hint: "Dùng cấu trúc 不仅 ... 而且 ...",
      sampleAnswer: "不仅效率高，而且良率也很高。",
      keywords: ["不仅", "而且", "效率", "良率"],
    },
  ],
  dialogues: [
    {
      id: "dien-tu-hop-dau-ca",
      title: "Họp đầu ca và bàn giao trên dây chuyền",
      chineseTitle: "班前会和交接班",
      roles: { A: "Tổ trưởng chuyền", B: "Công nhân" },
      lines: [
        {
          speaker: "A",
          hanzi: "大家先打卡，七点五十分准时集合点名开早会。",
          pinyin: "da4 jia1 xian1 da3 ka3 qi1 dian3 wu3 shi2 fen1 zhun3 shi2 ji2 he2 dian3 ming2 kai1 zao3 hui4",
          vi: "Mọi người quẹt thẻ trước, 7 giờ 50 đúng giờ tập trung điểm danh họp sáng.",
        },
        {
          speaker: "B",
          hanzi: "请问今天白班我们产线要做什么产品？",
          pinyin: "qing3 wen4 jin1 tian1 bai2 ban1 wo3 men5 chan3 xian4 yao4 zuo4 shen2 me5 chan3 pin3",
          vi: "Xin hỏi ca ngày hôm nay chuyền mình làm sản phẩm gì ạ?",
        },
        {
          speaker: "A",
          hanzi: "继续做昨晚夜班交接班留下来的订单。",
          pinyin: "ji4 xu4 zuo4 zuo2 wan3 ye4 ban1 jiao1 jie1 ban1 liu2 xia4 lai2 de5 ding4 dan1",
          vi: "Tiếp tục làm đơn hàng đêm qua ca đêm bàn giao lại.",
        },
        {
          speaker: "B",
          hanzi: "流水线现在的速度怎么样？",
          pinyin: "liu2 shui3 xian4 xian4 zai4 de5 su4 du4 zen3 me5 yang4",
          vi: "Tốc độ dây chuyền hiện tại thế nào ạ?",
        },
        {
          speaker: "A",
          hanzi: "不仅效率高，而且昨天良率达到了百分之九十八点五。",
          pinyin: "bu4 jin3 xiao4 lv4 gao1 er2 qie3 zuo2 tian1 liang2 lv4 da2 dao4 le5 bai3 fen1 zhi1 jiu3 shi2 ba1 dian3 wu3",
          vi: "Không những hiệu suất cao mà hôm qua tỷ lệ đạt còn đạt 98,5%.",
        },
        {
          speaker: "B",
          hanzi: "太好了，今天我们争取更高品质！",
          pinyin: "tai4 hao3 le5 jin1 tian1 wo3 men5 zheng1 qu3 geng4 gao1 pin3 zhi4",
          vi: "Hay quá, hôm nay bọn em phấn đấu chất lượng cao hơn nữa!",
        },
      ],
    },
  ],
};

export const DEFECT_SORTING_LESSON: PracticeLesson = {
  id: "hoi-thoai-phan-loai-hang",
  title: "Hội thoại 6: Phân loại hàng đạt, hàng lỗi và báo phế",
  chineseTitle: "良品、不良品分类和报废",
  tag: "Hội thoại nhà máy điện tử",
  description:
    "Hội thoại hai người về phân loại sau khi test: hàng đạt chuyển công đoạn sau, hàng lỗi bỏ thùng đỏ, gọi thợ sửa, ghi sổ báo phế và không để lẫn hàng.",
  icon: "📦",
  categories: ["Phân loại hàng", "Xử lý hàng lỗi", "Công đoạn & Nguyên tắc"],
  words: [
    // Phân loại hàng
    { hanzi: "测试", pinyin: "ce4 shi4", vi: "test, kiểm thử", hanViet: "trắc thí", category: "Phân loại hàng" },
    { hanzi: "良品", pinyin: "liang2 pin3", vi: "hàng đạt", hanViet: "lương phẩm", category: "Phân loại hàng" },
    { hanzi: "不良品", pinyin: "bu4 liang2 pin3", vi: "hàng lỗi", hanViet: "bất lương phẩm", category: "Phân loại hàng" },
    { hanzi: "红箱", pinyin: "hong2 xiang1", vi: "thùng đỏ (đựng hàng lỗi)", hanViet: "hồng tương", category: "Phân loại hàng" },
    { hanzi: "混进", pinyin: "hun4 jin4", vi: "lẫn vào", hanViet: "hỗn tiến", category: "Phân loại hàng" },

    // Xử lý hàng lỗi
    { hanzi: "攒满", pinyin: "zan3 man3", vi: "dồn đầy", hanViet: "toản mãn", category: "Xử lý hàng lỗi" },
    { hanzi: "维修工", pinyin: "wei2 xiu1 gong1", vi: "thợ sửa chữa", hanViet: "duy tu công", category: "Xử lý hàng lỗi" },
    { hanzi: "登记", pinyin: "deng1 ji4", vi: "ghi sổ, đăng ký", hanViet: "đăng ký", category: "Xử lý hàng lỗi" },
    { hanzi: "报废", pinyin: "bao4 fei4", vi: "báo phế, hủy bỏ", hanViet: "báo phế", category: "Xử lý hàng lỗi" },

    // Công đoạn & Nguyên tắc
    { hanzi: "直接", pinyin: "zhi2 jie1", vi: "trực tiếp", hanViet: "trực tiếp", category: "Công đoạn & Nguyên tắc" },
    { hanzi: "工序", pinyin: "gong1 xu4", vi: "công đoạn", hanViet: "công tự", category: "Công đoạn & Nguyên tắc" },
    { hanzi: "千万", pinyin: "qian1 wan4", vi: "nhất định, tuyệt đối (không)", hanViet: "thiên vạn", category: "Công đoạn & Nguyên tắc" },
    { hanzi: "第一位", pinyin: "di4 yi1 wei4", vi: "vị trí số một, hàng đầu", hanViet: "đệ nhất vị", category: "Công đoạn & Nguyên tắc" },
  ],
  sentences: [
    {
      id: 1601,
      hanzi: "刚才测试出来的良品和不良品怎么放？",
      pinyin: "gang1 cai2 ce4 shi4 chu1 lai2 de5 liang2 pin3 he2 bu4 liang2 pin3 zen3 me5 fang4",
      vi: "Hàng đạt và hàng lỗi vừa test ra để thế nào ạ?",
      situation: "Công nhân hỏi cách để hàng sau khi test",
      keywords: ["测试", "良品", "不良品"],
    },
    {
      id: 1602,
      hanzi: "良品直接传给下一道工序，不良品放进红箱。",
      pinyin: "liang2 pin3 zhi2 jie1 chuan2 gei3 xia4 yi1 dao4 gong1 xu4 bu4 liang2 pin3 fang4 jin4 hong2 xiang1",
      vi: "Hàng đạt chuyển thẳng sang công đoạn sau, hàng lỗi bỏ vào thùng đỏ.",
      situation: "Hướng dẫn phân loại hàng đạt và hàng lỗi",
      keywords: ["良品", "工序", "不良品", "红箱"],
    },
    {
      id: 1603,
      hanzi: "红箱里如果攒满了怎么办？",
      pinyin: "hong2 xiang1 li3 ru2 guo3 zan3 man3 le5 zen3 me5 ban4",
      vi: "Thùng đỏ đầy rồi thì làm sao ạ?",
      situation: "Hỏi cách xử lý khi thùng hàng lỗi đầy",
      keywords: ["红箱", "攒满"],
    },
    {
      id: 1604,
      hanzi: "叫维修工来修，修不好的就登记报废。",
      pinyin: "jiao4 wei2 xiu1 gong1 lai2 xiu1 xiu1 bu4 hao3 de5 jiu4 deng1 ji4 bao4 fei4",
      vi: "Gọi thợ sửa qua sửa, cái nào không sửa được thì ghi sổ báo phế.",
      situation: "Hướng dẫn quy trình sửa và báo phế",
      keywords: ["维修工", "登记", "报废"],
    },
    {
      id: 1605,
      hanzi: "明白，千万不能把不良品混进良品里。",
      pinyin: "ming2 bai5 qian1 wan4 bu4 neng2 ba3 bu4 liang2 pin3 hun4 jin4 liang2 pin3 li3",
      vi: "Rõ rồi, tuyệt đối không được để lẫn hàng lỗi vào hàng đạt.",
      situation: "Xác nhận nguyên tắc không để lẫn hàng",
      keywords: ["千万", "不良品", "混进"],
    },
    {
      id: 1606,
      hanzi: "对，在电子厂品质永远是第一位。",
      pinyin: "dui4 zai4 dian4 zi3 chang3 pin3 zhi4 yong3 yuan3 shi4 di4 yi1 wei4",
      vi: "Đúng, ở nhà máy điện tử chất lượng luôn là số một.",
      situation: "Nhấn mạnh chất lượng là hàng đầu",
      keywords: ["电子厂", "品质", "第一位"],
    },
  ],
  writingExercises: [
    {
      id: 1611,
      question: "Hãy hướng dẫn: hàng lỗi bỏ vào thùng đỏ.",
      hint: "Dùng 不良品 và 放进红箱.",
      sampleAnswer: "不良品放进红箱。",
      keywords: ["不良品", "红箱"],
    },
    {
      id: 1612,
      question: "Hãy nói: cái nào không sửa được thì ghi sổ báo phế.",
      hint: "Dùng 修不好的 và 登记报废.",
      sampleAnswer: "修不好的就登记报废。",
      keywords: ["登记", "报废"],
    },
    {
      id: 1613,
      question: "Hãy nhắc đồng nghiệp tuyệt đối không được để lẫn hàng lỗi vào hàng đạt.",
      hint: "Dùng 千万不能 và 把 ... 混进 ...",
      sampleAnswer: "千万不能把不良品混进良品里。",
      keywords: ["千万", "不良品", "混进", "良品"],
    },
  ],
  dialogues: [
    {
      id: "dien-tu-phan-loai-hang",
      title: "Phân loại hàng đạt, hàng lỗi và báo phế",
      chineseTitle: "良品、不良品分类和报废",
      roles: { A: "Công nhân test", B: "Tổ trưởng QC" },
      lines: [
        {
          speaker: "A",
          hanzi: "刚才测试出来的良品和不良品怎么放？",
          pinyin: "gang1 cai2 ce4 shi4 chu1 lai2 de5 liang2 pin3 he2 bu4 liang2 pin3 zen3 me5 fang4",
          vi: "Hàng đạt và hàng lỗi vừa test ra để thế nào ạ?",
        },
        {
          speaker: "B",
          hanzi: "良品直接传给下一道工序，不良品放进红箱。",
          pinyin: "liang2 pin3 zhi2 jie1 chuan2 gei3 xia4 yi1 dao4 gong1 xu4 bu4 liang2 pin3 fang4 jin4 hong2 xiang1",
          vi: "Hàng đạt chuyển thẳng sang công đoạn sau, hàng lỗi bỏ vào thùng đỏ.",
        },
        {
          speaker: "A",
          hanzi: "红箱里如果攒满了怎么办？",
          pinyin: "hong2 xiang1 li3 ru2 guo3 zan3 man3 le5 zen3 me5 ban4",
          vi: "Thùng đỏ đầy rồi thì làm sao ạ?",
        },
        {
          speaker: "B",
          hanzi: "叫维修工来修，修不好的就登记报废。",
          pinyin: "jiao4 wei2 xiu1 gong1 lai2 xiu1 xiu1 bu4 hao3 de5 jiu4 deng1 ji4 bao4 fei4",
          vi: "Gọi thợ sửa qua sửa, cái nào không sửa được thì ghi sổ báo phế.",
        },
        {
          speaker: "A",
          hanzi: "明白，千万不能把不良品混进良品里。",
          pinyin: "ming2 bai5 qian1 wan4 bu4 neng2 ba3 bu4 liang2 pin3 hun4 jin4 liang2 pin3 li3",
          vi: "Rõ rồi, tuyệt đối không được để lẫn hàng lỗi vào hàng đạt.",
        },
        {
          speaker: "B",
          hanzi: "对，在电子厂品质永远是第一位。",
          pinyin: "dui4 zai4 dian4 zi3 chang3 pin3 zhi4 yong3 yuan3 shi4 di4 yi1 wei4",
          vi: "Đúng, ở nhà máy điện tử chất lượng luôn là số một.",
        },
      ],
    },
  ],
};

export const ELECTRONICS_DIALOGUE_LESSONS: PracticeLesson[] = [
  CLEANROOM_LESSON,
  SHIFT_MEETING_LESSON,
  DEFECT_SORTING_LESSON,
];
