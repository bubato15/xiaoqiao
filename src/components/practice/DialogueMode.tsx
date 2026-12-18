"use client";

import { useState } from "react";
import type { DialogueLine, PracticeDialogue } from "@/data/practice";
import { fromPinyin } from "@/lib/speech/sandhi";
import { canSpeak, partnerVoice, speak, speakSequence, stopSpeaking } from "@/lib/speech/webspeech";
import { toneColor } from "@/components/ToneCurve";
import { SpeakPractice } from "@/components/SpeakPractice";

type Role = "A" | "B";
/** "read" shows the whole dialogue; a role means the learner speaks that side, line by line. */
type Mode = "read" | Role;

// Speaker B gets a second voice when the browser has one, so the two people sound apart.
const voiceFor = (speaker: Role) => (speaker === "B" ? partnerVoice() : undefined);
const sayLine = (line: DialogueLine) => speak(line.hanzi, voiceFor(line.speaker));

function Pinyin({ line }: { line: DialogueLine }) {
  const syllables = fromPinyin(line.hanzi, line.pinyin);
  return (
    <p className="mt-1 flex flex-wrap gap-x-1.5 gap-y-0.5">
      {syllables.map((s, i) => (
        <span
          key={i}
          className="pinyin text-sm font-semibold"
          // The neutral-tone grey is too light on the tinted bubbles (3.4:1), so use ink-soft.
          style={{ color: (s.surface || s.citation) === 0 ? "var(--ink-soft)" : toneColor(s.surface || s.citation) }}
        >
          {s.marked}
        </span>
      ))}
    </p>
  );
}

export function DialogueMode({ dialogues }: { dialogues: PracticeDialogue[] }) {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("read");
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  // Line currently read aloud by "Nghe cả đoạn", or null when idle.
  const [playing, setPlaying] = useState<number | null>(null);
  // Read mode: line whose speaking practice is open.
  const [practiceLine, setPracticeLine] = useState<number | null>(null);
  // Role mode: number of lines already passed; the line at `step` is the current turn.
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const dialogue = dialogues[Math.min(dialogueIndex, dialogues.length - 1)];
  const lines = dialogue.lines;

  const reset = () => {
    stopSpeaking();
    setPlaying(null);
    setPracticeLine(null);
    setStep(0);
    setRevealed(false);
  };

  // Entering a turn: the partner's line is read aloud, the learner's waits for them.
  const enterTurn = (index: number, role: Mode) => {
    setStep(index);
    setRevealed(false);
    const line = lines[index];
    if (line && role !== "read" && line.speaker !== role) sayLine(line);
  };

  const changeMode = (next: Mode) => {
    reset();
    setMode(next);
    if (next !== "read") enterTurn(0, next);
  };

  const changeDialogue = (index: number) => {
    reset();
    setDialogueIndex(index);
    setMode("read");
  };

  const playAll = () => {
    if (playing !== null) {
      stopSpeaking();
      setPlaying(null);
      return;
    }
    setPlaying(0);
    speakSequence(
      lines.map((l) => ({ text: l.hanzi, voice: voiceFor(l.speaker) })),
      (i) => setPlaying(i < 0 ? null : i),
    );
  };

  const visible = mode === "read" ? lines : lines.slice(0, Math.min(step + 1, lines.length));
  const finished = mode !== "read" && step >= lines.length;

  const modes: { id: Mode; label: string }[] = [
    { id: "read", label: "📖 Đọc & nghe cả bài" },
    { id: "A", label: `🎭 Tôi đóng vai A` },
    { id: "B", label: `🎭 Tôi đóng vai B` },
  ];

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl space-y-4">
        {/* Dialogue picker, only when a lesson holds several dialogues */}
        {dialogues.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {dialogues.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={i === dialogueIndex}
                onClick={() => changeDialogue(i)}
                className="chip px-3 py-1.5 text-sm font-bold"
              >
                {i + 1}. {d.title}
              </button>
            ))}
          </div>
        )}

        <div className="rounded-3xl border-3 border-ink bg-paper p-5 sm:p-8 shadow-[0_6px_0_var(--ink)]">
          {/* Title and roles */}
          <div className="border-b border-rule pb-4 text-center">
            <h2 className="font-serif text-2xl font-bold text-ink">{dialogue.title}</h2>
            <p lang="zh-CN" className="han mt-1 text-base font-semibold text-seal">
              {dialogue.chineseTitle}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-sm">
              <span className="rounded-full border-2 border-rule bg-paper-deep px-3 py-1 font-semibold text-ink">
                <b className="text-seal">A</b> · {dialogue.roles.A}
              </span>
              <span className="rounded-full border-2 border-rule bg-mint px-3 py-1 font-semibold text-ink">
                <b>B</b> · {dialogue.roles.B}
              </span>
            </div>
          </div>

          {/* Mode switch */}
          <div className="mt-4 flex justify-center">
            <div
              role="radiogroup"
              aria-label="Cách luyện hội thoại"
              className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border-2 border-rule bg-paper p-1"
            >
              {modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.id}
                  onClick={() => changeMode(m.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
                    mode === m.id
                      ? "bg-seal text-on-seal shadow-[0_2px_0_var(--ink)]"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Display toggles */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              aria-pressed={showPinyin}
              onClick={() => setShowPinyin((v) => !v)}
              className="chip px-3 py-1 text-xs font-semibold"
            >
              Pinyin
            </button>
            <button
              type="button"
              aria-pressed={showVi}
              onClick={() => setShowVi((v) => !v)}
              className="chip px-3 py-1 text-xs font-semibold"
            >
              Nghĩa tiếng Việt
            </button>
            {mode === "read" && canSpeak() && (
              <button type="button" onClick={playAll} className="btn-soft px-3 py-1 text-xs font-semibold">
                {playing !== null ? "⏹ Dừng nghe" : "▶ Nghe cả đoạn"}
              </button>
            )}
          </div>

          {mode !== "read" && (
            <p className="mt-3 text-center text-sm text-ink-soft">
              Bạn là <b className="text-ink">{mode}</b> ({dialogue.roles[mode]}). XiaoQiao đọc lời của{" "}
              {mode === "A" ? "B" : "A"}, đến lượt bạn thì nhìn nghĩa tiếng Việt và nói câu tiếng Trung.
            </p>
          )}

          {/* Chat bubbles */}
          <ol className="mt-5 space-y-3" aria-live="polite">
            {visible.map((line, i) => {
              const isA = line.speaker === "A";
              const isMyTurn = mode !== "read" && i === step && line.speaker === mode;
              const hideChinese = isMyTurn && !revealed;
              const practiceOpen = mode === "read" ? practiceLine === i : isMyTurn;
              return (
                <li key={i} className={`flex ${isA ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`w-full max-w-[92%] rounded-2xl border-2 p-3 sm:max-w-[80%] sm:p-4 ${
                      isA ? "border-rule bg-paper-deep" : "border-rule bg-mint"
                    } ${playing === i || isMyTurn ? "border-ink! shadow-[0_3px_0_var(--ink)]" : ""}`}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          isA ? "bg-seal text-on-seal" : "bg-ink text-paper"
                        }`}
                        aria-label={`Người ${line.speaker}`}
                      >
                        {line.speaker}
                      </span>
                      <div className="min-w-0 flex-1">
                        {hideChinese ? (
                          <>
                            <p className="text-xs font-semibold text-ink-soft">Đến lượt bạn, hãy nói bằng tiếng Trung:</p>
                            <p className="mt-1 font-serif text-lg font-bold text-ink">&ldquo;{line.vi}&rdquo;</p>
                          </>
                        ) : (
                          <>
                            <p lang="zh-CN" className="han text-xl font-bold leading-snug text-ink sm:text-2xl">
                              {line.hanzi}
                            </p>
                            {showPinyin && <Pinyin line={line} />}
                            {showVi && <p className="mt-1 text-sm text-ink-soft">{line.vi}</p>}
                          </>
                        )}

                        <div className="mt-2 flex flex-wrap gap-2">
                          {hideChinese ? (
                            <button
                              type="button"
                              onClick={() => setRevealed(true)}
                              className="btn-soft px-3 py-1 text-xs font-semibold"
                            >
                              💡 Xem câu mẫu
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => sayLine(line)}
                              className="btn-soft px-3 py-1 text-xs font-semibold"
                              aria-label={`Nghe câu của ${line.speaker}`}
                            >
                              🔊 Nghe
                            </button>
                          )}
                          {mode === "read" && (
                            <button
                              type="button"
                              aria-expanded={practiceOpen}
                              onClick={() => setPracticeLine(practiceOpen ? null : i)}
                              className="btn-soft px-3 py-1 text-xs font-semibold"
                            >
                              🎙 {practiceOpen ? "Thu gọn" : "Luyện nói câu này"}
                            </button>
                          )}
                        </div>

                        {practiceOpen && (
                          <div className="mt-3 border-t border-rule pt-3">
                            <SpeakPractice text={line.hanzi} syllables={fromPinyin(line.hanzi, line.pinyin)} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Role-play controls */}
          {mode !== "read" && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
              <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-seal">
                Lượt {Math.min(step + 1, lines.length)} / {lines.length}
              </span>
              {finished ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-ink">🎉 Bạn đã hoàn thành hội thoại!</span>
                  <button type="button" onClick={() => changeMode(mode)} className="btn-soft px-4 py-2 text-sm font-semibold">
                    ↺ Luyện lại
                  </button>
                  <button
                    type="button"
                    onClick={() => changeMode(mode === "A" ? "B" : "A")}
                    className="seal px-4 py-2 text-sm font-semibold"
                  >
                    Đổi sang vai {mode === "A" ? "B" : "A"}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => enterTurn(step + 1, mode)}
                  className="seal px-4 py-2 text-sm font-semibold"
                >
                  {step + 1 >= lines.length ? "Kết thúc ✓" : "Lượt tiếp theo →"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
