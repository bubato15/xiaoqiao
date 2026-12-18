import { describe, expect, it } from "vitest";
import { fromPinyin } from "../lib/speech/sandhi";
import {
  CANTEEN_TOPIC,
  FACTORY_MAIN_TOPIC,
  FACTORY_TOPIC,
  OFFICE_IT_TOPIC,
  PRACTICE_TOPICS,
  HSK1_30_TOPIC,
  FACTORY_REVIEW_LESSON,
  SMT_DIALOGUE_LESSONS,
  ELECTRONICS_DIALOGUE_LESSONS,
} from "./practice";

const REQUIRED_39_WORDS = [
  "公司", "部门", "生产部", "仓库部", "人事部", "财务部", "技术部", "经理", "总经理",
  "主管", "生产主管", "班长", "员工", "实习生", "生产", "计划", "检查", "操作", "维修",
  "测试", "管理", "质检", "提高效率", "机器", "生产线", "设备", "流水线", "配件",
  "零件", "模具", "工作时间", "加班", "工资", "奖金", "任务", "原材料", "安全", "卫生",
  "销售部",
];

describe("practice topics", () => {
  it("includes all 39 factory words requested by the user", () => {
    const factoryHanzi = new Set(FACTORY_TOPIC.words.map((w) => w.hanzi));
    for (const word of REQUIRED_39_WORDS) {
      expect(factoryHanzi.has(word), `Missing word: ${word}`).toBe(true);
    }
    expect(FACTORY_TOPIC.words.length).toBe(39);
  });

  it("includes canteen topic with essential vocabulary and reflex sentences", () => {
    expect(CANTEEN_TOPIC.words.length).toBeGreaterThanOrEqual(40);
    expect(CANTEEN_TOPIC.sentences.length).toBeGreaterThanOrEqual(10);
    const hanziWords = new Set(CANTEEN_TOPIC.words.map((w) => w.hanzi));
    expect(hanziWords.has("食堂")).toBe(true);
    expect(hanziWords.has("饭卡")).toBe(true);
    expect(hanziWords.has("加班餐")).toBe(true);
    expect(hanziWords.has("米饭")).toBe(true);
    expect(hanziWords.has("吃饱")).toBe(true);
  });

  it("has valid pinyin matching syllable counts for every practice word", () => {
    for (const topic of PRACTICE_TOPICS) {
      for (const w of topic.words) {
        const hanziCount = [...w.hanzi].filter((c) => /\p{Script=Han}/u.test(c)).length;
        const pinyinParts = w.pinyin.trim().split(/\s+/);
        expect(pinyinParts.length, `Length mismatch in word: ${w.hanzi}`).toBe(hanziCount);
        expect(() => fromPinyin(w.hanzi, w.pinyin)).not.toThrow();
      }
    }
  });

  it("has valid pinyin and syllables for every practice reflex sentence", () => {
    for (const topic of PRACTICE_TOPICS) {
      expect(topic.sentences.length).toBeGreaterThanOrEqual(10);
      for (const s of topic.sentences) {
        const hanziCount = [...s.hanzi].filter((c) => /\p{Script=Han}/u.test(c)).length;
        const pinyinParts = s.pinyin.trim().split(/\s+/);
        expect(pinyinParts.length, `Length mismatch in sentence: ${s.hanzi}`).toBe(hanziCount);
        expect(() => fromPinyin(s.hanzi, s.pinyin)).not.toThrow();
        expect(s.vi.trim().length).toBeGreaterThan(0);
        expect(s.keywords.length).toBeGreaterThan(0);
      }
    }
  });

  it("HSK 1 3.0 topic has lessons with words, sentences, and choice exercises", () => {
    expect(HSK1_30_TOPIC.lessons?.length).toBe(4);
    const [lesson1, lesson2, lesson3, lesson4] = HSK1_30_TOPIC.lessons!;

    expect(lesson1.title).toBe("Bài 1 – AI小语，你好！");
    expect(lesson1.words.length).toBe(12);
    expect(lesson1.fillInBlankExercises?.length).toBe(10);
    expect(lesson1.viToZhExercises?.length).toBe(10);
    expect(lesson1.zhToViExercises?.length).toBe(10);

    expect(lesson2.title).toBe("Bài 2 – 我叫李文");
    expect(lesson2.words.length).toBe(15);
    expect(lesson2.fillInBlankExercises?.length).toBe(10);
    expect(lesson2.viToZhExercises?.length).toBe(10);
    expect(lesson2.zhToViExercises?.length).toBe(10);

    expect(lesson3.title).toBe("Bài 3 – 我是中国人");
    expect(lesson3.words.length).toBe(17);
    expect(lesson3.fillInBlankExercises?.length).toBe(10);
    expect(lesson3.viToZhExercises?.length).toBe(10);
    expect(lesson3.zhToViExercises?.length).toBe(10);

    expect(lesson4.title).toBe("Bài 4 – 我有两个孩子");
    expect(lesson4.words.length).toBe(21);
    expect(lesson4.sentences.length).toBe(9);
    expect(lesson4.fillInBlankExercises?.length).toBe(10);
    expect(lesson4.viToZhExercises?.length).toBe(10);
    expect(lesson4.zhToViExercises?.length).toBe(10);
    expect(lesson4.writingExercises?.length).toBe(5);

    for (const lesson of [lesson1, lesson2, lesson3, lesson4]) {
      const allExercises = [
        ...(lesson.fillInBlankExercises || []),
        ...(lesson.viToZhExercises || []),
        ...(lesson.zhToViExercises || []),
      ];
      for (const ex of allExercises) {
        expect(ex.options.length).toBe(4);
        const optionKeys = ex.options.map((o) => o.key);
        expect(optionKeys).toEqual(["A", "B", "C", "D"]);
        expect(optionKeys.includes(ex.answer)).toBe(true);
      }
    }
  });

  it("Factory topic has comprehensive review lesson with 2-way reflex and writing exercises", () => {
    expect(FACTORY_REVIEW_LESSON.words.length).toBe(40);
    expect(FACTORY_REVIEW_LESSON.sentences.length).toBe(16);
    expect(FACTORY_REVIEW_LESSON.fillInBlankExercises?.length).toBe(10);
    expect(FACTORY_REVIEW_LESSON.viToZhExercises?.length).toBe(10);
    expect(FACTORY_REVIEW_LESSON.zhToViExercises?.length).toBe(10);
    expect(FACTORY_REVIEW_LESSON.writingExercises?.length).toBe(8);

    for (const w of FACTORY_REVIEW_LESSON.words) {
      const hanziCount = [...w.hanzi].filter((c) => /\p{Script=Han}/u.test(c)).length;
      const pinyinParts = w.pinyin.trim().split(/\s+/);
      expect(pinyinParts.length, `Length mismatch in word: ${w.hanzi}`).toBe(hanziCount);
      expect(() => fromPinyin(w.hanzi, w.pinyin)).not.toThrow();
    }

    for (const s of FACTORY_REVIEW_LESSON.sentences) {
      const hanziCount = [...s.hanzi].filter((c) => /\p{Script=Han}/u.test(c)).length;
      const pinyinParts = s.pinyin.trim().split(/\s+/);
      expect(pinyinParts.length, `Length mismatch in sentence: ${s.hanzi}`).toBe(hanziCount);
      expect(() => fromPinyin(s.hanzi, s.pinyin)).not.toThrow();
    }
  });

  it("includes Office IT (Tin học văn phòng) sub-lesson in factory topic with all requested words", () => {
    const requestedWords = [
      "台式电脑", "笔记本电脑", "键盘", "鼠标", "屏幕", "放大", "打印机", "文件夹", "网络", "下载",
      "打开", "保存", "删除", "编辑", "打印", "复制", "粘贴", "剪切", "输入", "输出",
      "上传", "重启", "修改模板", "登录", "注销", "调整行距", "双击", "缩小", "左击", "拖动",
      "滚动", "选择", "排版", "插入", "替换", "格式化", "撤销", "恢复", "调整", "翻页",
      "新建", "打开文件", "保存文件", "压缩文件", "解压文件", "文件路径", "上传文件",
    ];
    const officeLesson = FACTORY_MAIN_TOPIC.lessons?.find((l) => l.id === "tin-hoc-van-phong");
    expect(officeLesson).toBeDefined();
    expect(officeLesson?.title).toBe("Tin học văn phòng");
    expect(OFFICE_IT_TOPIC.words.length).toBe(requestedWords.length);

    const officeHanzi = new Set(OFFICE_IT_TOPIC.words.map((w) => w.hanzi));
    for (const word of requestedWords) {
      expect(officeHanzi.has(word), `Missing word: ${word}`).toBe(true);
    }
    expect(OFFICE_IT_TOPIC.sentences.length).toBeGreaterThanOrEqual(10);
    expect(OFFICE_IT_TOPIC.writingExercises?.length).toBeGreaterThanOrEqual(5);
  });

  it("adds two-person SMT and electronics-factory dialogues as separate factory sub-lessons", () => {
    expect(SMT_DIALOGUE_LESSONS.length).toBe(3);
    expect(ELECTRONICS_DIALOGUE_LESSONS.length).toBe(3);
    const lessonIds = FACTORY_MAIN_TOPIC.lessons?.map((l) => l.id) ?? [];
    const sentenceIds = new Set<number>();
    for (const lesson of [...SMT_DIALOGUE_LESSONS, ...ELECTRONICS_DIALOGUE_LESSONS]) {
      expect(lessonIds).toContain(lesson.id);
      expect(lesson.dialogues?.length).toBe(1);
      const dialogue = lesson.dialogues![0];
      expect(dialogue.lines.length).toBe(6);
      // Speakers take turns, starting with A.
      dialogue.lines.forEach((line, i) => expect(line.speaker).toBe(i % 2 === 0 ? "A" : "B"));
      for (const line of dialogue.lines) {
        expect(() => fromPinyin(line.hanzi, line.pinyin), line.hanzi).not.toThrow();
      }
      // Each line doubles as a reflex sentence with the same text.
      expect(lesson.sentences.map((s) => s.hanzi)).toEqual(dialogue.lines.map((l) => l.hanzi));
      for (const s of lesson.sentences) {
        expect(sentenceIds.has(s.id)).toBe(false);
        sentenceIds.add(s.id);
        expect(() => fromPinyin(s.hanzi, s.pinyin)).not.toThrow();
      }
      for (const w of lesson.words) {
        expect(w.category && lesson.categories.includes(w.category), w.hanzi).toBe(true);
        expect(() => fromPinyin(w.hanzi, w.pinyin), w.hanzi).not.toThrow();
      }
      expect(lesson.writingExercises?.length).toBeGreaterThanOrEqual(3);
    }
  });
});
