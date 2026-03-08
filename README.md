import { useState, useEffect } from "react";

const allQuestions = [
  { id: 1, group: "1. In den Alpen", sentence: "Die Wetterlage in den Alpen wird sich in den nächsten Tagen verbessern.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Tình hình thời tiết ở Alps sẽ cải thiện trong những ngày tới." },
  { id: 2, group: "1. In den Alpen", sentence: "Die Fans des FC Neustadt waren von dem Sieg ihrer Mannschaft überrascht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Người hâm mộ FC Neustadt ngạc nhiên trước chiến thắng của đội." },
  { id: 3, group: "2. Der Bierkonsum", sentence: "Der Bierkonsum steigt um 10%.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Lượng tiêu thụ bia tăng 10%." },
  { id: 4, group: "2. Der Bierkonsum", sentence: "Deutsche Einkommen liegen im europäischen Vergleich nur im Mittelfeld.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Thu nhập của người Đức chỉ ở mức trung bình so với châu Âu." },
  { id: 5, group: "4. Wegen Unwetterschäden", sentence: "Wegen Unwetterschäden wurden Urlauber in einer Notunterkunft untergebracht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Do thiệt hại bão, du khách được bố trí ở nơi trú ẩn khẩn cấp." },
  { id: 6, group: "4. Wegen Unwetterschäden", sentence: "Das Arbeitsplatzangebot in der Bundesrepublik hat einen Tiefstand erreicht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Số lượng việc làm ở CHLB Đức đã chạm mức thấp nhất." },
  { id: 7, group: "5. Lufthansa", sentence: "Die deutsche Lufthansa hat ihre Führungsposition verloren.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Lufthansa Đức đã mất vị trí dẫn đầu." },
  { id: 8, group: "5. Lufthansa", sentence: "Durch moderne Wärmedämmung könnten die Heizkosten deutlich reduziert werden.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Nhờ cách nhiệt hiện đại, chi phí sưởi ấm có thể giảm đáng kể." },
  { id: 9, group: "8. Der Fluggesellschaft", sentence: "Die Fluggesellschaft DL fliegt z. B. Rostock nicht mehr an.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Hãng hàng không DL ví dụ không còn bay đến Rostock nữa." },
  { id: 10, group: "8. Der Fluggesellschaft", sentence: "Die Sonnenstürme hatten keine negativen Auswirkungen.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Bão mặt trời không có tác động tiêu cực." },
  { id: 11, group: "10. Nach dem Erdbeben", sentence: "Nach dem Erdbeben meldeten viele Bürger Schäden bei Polizei und Feuerwehr.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Sau động đất, nhiều công dân báo cáo thiệt hại với cảnh sát và cứu hỏa." },
  { id: 12, group: "10. Nach dem Erdbeben", sentence: "Anfang nächster Woche ist mit einer erhöhten Ozonbelastung zu rechnen.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Đầu tuần tới dự kiến sẽ có mức ô nhiễm ozone cao hơn." },
  { id: 13, group: "13. Die Wahlbeteiligung", sentence: "Die Wahlbeteiligung in Deutschland nimmt wieder zu.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Tỷ lệ cử tri đi bầu ở Đức lại đang tăng trở lại." },
  { id: 14, group: "13. Die Wahlbeteiligung", sentence: "Die Sicherheitslücke beim Online-Banking wurde noch nicht gefunden.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Lỗ hổng bảo mật trong ngân hàng trực tuyến vẫn chưa được tìm thấy." },
  { id: 15, group: "15. Europäische Union", sentence: "In der Europäischen Union verzeichnet man weniger jugendliche Arbeitslose.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Liên minh châu Âu ghi nhận ít thanh niên thất nghiệp hơn." },
  { id: 16, group: "20. Bei den Europawahlen", sentence: "Bei den Europawahlen haben die CDU und CSU fast die Hälfte aller Stimmen erhalten.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Trong bầu cử châu Âu, CDU và CSU đã nhận được gần nửa số phiếu." },
  { id: 17, group: "24. Bonbons", sentence: "Viele Angestellte würden gern nur vier Tage pro Woche arbeiten.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Nhiều nhân viên muốn chỉ làm việc bốn ngày một tuần." },
  { id: 18, group: "26. Bio-Siegel", sentence: "Die Verwendung des Bio-Siegels ist streng geregelt.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Việc sử dụng nhãn hữu cơ được quy định chặt chẽ." },
  { id: 19, group: "17. Frau Jürgens", sentence: "Frau Jürgens tritt wegen Streitigkeiten zurück.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Bà Jürgens từ chức vì tranh chấp." },
  { id: 20, group: "22. Das Schladminger Skirennen", sentence: "Das Schladminger Skirennen fällt wieder aus.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Cuộc đua trượt tuyết Schladming lại bị hủy." },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function QuizApp() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showVi, setShowVi] = useState(false);
  const [wrongList, setWrongList] = useState([]);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setQuestions(shuffle(allQuestions).slice(0, 10));
  }, []);

  const q = questions[current];

  function handleSelect(opt) {
    if (selected !== null) return;
    setSelected(opt);
    setShowResult(true);
    if (opt === q.answer) {
      setScore(s => s + 1);
    } else {
      setWrongList(w => [...w, q]);
    }
  }

  function handleNext() {
    setAnimate(true);
    setTimeout(() => {
      setAnimate(false);
      if (current + 1 >= questions.length) {
        setFinished(true);
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
        setShowResult(false);
        setShowVi(false);
      }
    }, 300);
  }

  function handleRestart() {
    setQuestions(shuffle(allQuestions).slice(0, 10));
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setFinished(false);
    setShowVi(false);
    setWrongList([]);
  }

  if (!q && !finished) return (
    <div style={styles.center}><div style={styles.loader}></div></div>
  );

  if (finished) return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <div style={styles.finishIcon}>{score >= 8 ? "🏆" : score >= 5 ? "👍" : "📚"}</div>
        <h2 style={styles.finishTitle}>Kết quả</h2>
        <div style={styles.scoreCircle}>
          <span style={styles.scoreNum}>{score}</span>
          <span style={styles.scoreDen}>/{questions.length}</span>
        </div>
        <p style={styles.scoreMsg}>
          {score >= 8 ? "Xuất sắc! Bạn hiểu rất tốt các câu tiếng Đức!" :
           score >= 5 ? "Khá tốt! Hãy ôn lại các câu sai." :
           "Cần ôn thêm. Đừng nản lòng nhé!"}
        </p>

        {wrongList.length > 0 && (
          <div style={styles.wrongBox}>
            <p style={styles.wrongTitle}>❌ Câu trả lời sai ({wrongList.length}):</p>
            {wrongList.map((w, i) => (
              <div key={i} style={styles.wrongItem}>
                <p style={styles.wrongDe}>{w.sentence}</p>
                <p style={styles.wrongVi}>{w.vi}</p>
              </div>
            ))}
          </div>
        )}

        <button style={styles.btnPrimary} onClick={handleRestart}>🔄 Làm lại</button>
      </div>
    </div>
  );

  const progress = ((current) / questions.length) * 100;

  return (
    <div style={styles.bg}>
      <div style={{...styles.card, opacity: animate ? 0 : 1, transform: animate ? "translateX(40px)" : "translateX(0)", transition: "all 0.3s ease"}}>
        {/* Header */}
        <div style={styles.header}>
          <span style={styles.groupTag}>{q.group}</span>
          <span style={styles.counter}>{current + 1} / {questions.length}</span>
        </div>

        {/* Progress bar */}
        <div style={styles.progressBg}>
          <div style={{...styles.progressFill, width: `${progress}%`}} />
        </div>

        {/* Score */}
        <div style={styles.scoreBadge}>⭐ {score} điểm</div>

        {/* Question */}
        <div style={styles.questionBox}>
          <p style={styles.questionLabel}>Câu {current + 1}</p>
          <p style={styles.questionText}>{q.sentence}</p>
          {showVi && <p style={styles.viText}>🇻🇳 {q.vi}</p>}
          <button style={styles.btnHint} onClick={() => setShowVi(v => !v)}>
            {showVi ? "Ẩn dịch" : "💡 Xem nghĩa tiếng Việt"}
          </button>
        </div>

        {/* Options */}
        <div style={styles.optionsRow}>
          {q.options.map(opt => {
            let bg = styles.optBtn;
            if (showResult) {
              if (opt === q.answer) bg = {...styles.optBtn, ...styles.optCorrect};
              else if (opt === selected) bg = {...styles.optBtn, ...styles.optWrong};
            } else if (selected === opt) {
              bg = {...styles.optBtn, ...styles.optSelected};
            }
            return (
              <button key={opt} style={bg} onClick={() => handleSelect(opt)}>
                {opt === "Richtig" ? "✅ Richtig (Đúng)" : "❌ Falsch (Sai)"}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {showResult && (
          <div style={selected === q.answer ? styles.feedbackCorrect : styles.feedbackWrong}>
            {selected === q.answer
              ? "🎉 Chính xác! Câu này đúng."
              : `😅 Chưa đúng. Đáp án là: ${q.answer}`}
          </div>
        )}

        {/* Next */}
        {showResult && (
          <button style={styles.btnPrimary} onClick={handleNext}>
            {current + 1 >= questions.length ? "Xem kết quả 🏁" : "Tiếp theo →"}
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "'Georgia', serif",
  },
  center: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" },
  loader: { width: 40, height: 40, border: "4px solid #e2b96f", borderTop: "4px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" },
  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(226,185,111,0.3)",
    borderRadius: "20px",
    padding: "32px",
    maxWidth: "560px",
    width: "100%",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  groupTag: { background: "rgba(226,185,111,0.2)", color: "#e2b96f", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontFamily: "monospace" },
  counter: { color: "#8899aa", fontSize: "13px" },
  progressBg: { height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", marginBottom: "16px" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #e2b96f, #f0d090)", borderRadius: "2px", transition: "width 0.4s ease" },
  scoreBadge: { color: "#e2b96f", fontSize: "13px", textAlign: "right", marginBottom: "8px" },
  questionBox: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    border: "1px solid rgba(255,255,255,0.08)",
  },
  questionLabel: { color: "#8899aa", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 8px 0" },
  questionText: { color: "#f0f4ff", fontSize: "17px", lineHeight: "1.6", margin: "0 0 12px 0" },
  viText: { color: "#a8d8c8", fontSize: "14px", fontStyle: "italic", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "10px", margin: "0 0 10px 0" },
  btnHint: { background: "none", border: "1px solid rgba(226,185,111,0.3)", color: "#e2b96f", padding: "5px 12px", borderRadius: "20px", cursor: "pointer", fontSize: "12px" },
  optionsRow: { display: "flex", gap: "12px", marginBottom: "16px" },
  optBtn: {
    flex: 1,
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.07)",
    color: "#dde8f5",
    cursor: "pointer",
    fontSize: "14px",
    transition: "all 0.2s",
  },
  optSelected: { background: "rgba(226,185,111,0.2)", borderColor: "#e2b96f", color: "#e2b96f" },
  optCorrect: { background: "rgba(80,200,120,0.2)", borderColor: "#50c878", color: "#50c878" },
  optWrong: { background: "rgba(255,80,80,0.2)", borderColor: "#ff5050", color: "#ff8080" },
  feedbackCorrect: { background: "rgba(80,200,120,0.15)", border: "1px solid rgba(80,200,120,0.3)", color: "#50c878", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "14px" },
  feedbackWrong: { background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", color: "#ff8080", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "14px" },
  btnPrimary: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #e2b96f, #c9954a)",
    color: "#1a1a2e",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    fontFamily: "Georgia, serif",
  },
  finishIcon: { textAlign: "center", fontSize: "56px", marginBottom: "8px" },
  finishTitle: { color: "#f0f4ff", textAlign: "center", margin: "0 0 16px 0", fontSize: "24px" },
  scoreCircle: { textAlign: "center", marginBottom: "12px" },
  scoreNum: { fontSize: "56px", color: "#e2b96f", fontWeight: "bold" },
  scoreDen: { fontSize: "24px", color: "#8899aa" },
  scoreMsg: { color: "#a8c8e8", textAlign: "center", marginBottom: "20px", fontSize: "15px" },
  wrongBox: { background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.2)", borderRadius: "12px", padding: "16px", marginBottom: "20px" },
  wrongTitle: { color: "#ff8080", fontWeight: "bold", margin: "0 0 12px 0", fontSize: "14px" },
  wrongItem: { borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px", marginBottom: "10px" },
  wrongDe: { color: "#dde8f5", margin: "0 0 4px 0", fontSize: "14px" },
  wrongVi: { color: "#a8d8c8", margin: 0, fontSize: "13px", fontStyle: "italic" },
};
