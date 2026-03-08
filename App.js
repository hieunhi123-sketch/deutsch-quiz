{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ useState, useEffect \} from "react";\
\
const allQuestions = [\
  \{ id: 1, group: "1. In den Alpen", sentence: "Die Wetterlage in den Alpen wird sich in den n\'e4chsten Tagen verbessern.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "T\'ecnh h\'ecnh th\uc0\u7901 i ti\u7871 t \u7903  Alps s\u7869  c\u7843 i thi\u7879 n trong nh\u7919 ng ng\'e0y t\u7899 i." \},\
  \{ id: 2, group: "1. In den Alpen", sentence: "Die Fans des FC Neustadt waren von dem Sieg ihrer Mannschaft \'fcberrascht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Ng\uc0\u432 \u7901 i h\'e2m m\u7897  FC Neustadt ng\u7841 c nhi\'ean tr\u432 \u7899 c chi\u7871 n th\u7855 ng c\u7911 a \u273 \u7897 i." \},\
  \{ id: 3, group: "2. Der Bierkonsum", sentence: "Der Bierkonsum steigt um 10%.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "L\uc0\u432 \u7907 ng ti\'eau th\u7909  bia t\u259 ng 10%." \},\
  \{ id: 4, group: "2. Der Bierkonsum", sentence: "Deutsche Einkommen liegen im europ\'e4ischen Vergleich nur im Mittelfeld.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Thu nh\uc0\u7853 p c\u7911 a ng\u432 \u7901 i \u272 \u7913 c ch\u7881  \u7903  m\u7913 c trung b\'ecnh so v\u7899 i ch\'e2u \'c2u." \},\
  \{ id: 5, group: "4. Wegen Unwettersch\'e4den", sentence: "Wegen Unwettersch\'e4den wurden Urlauber in einer Notunterkunft untergebracht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Do thi\uc0\u7879 t h\u7841 i b\'e3o, du kh\'e1ch \u273 \u432 \u7907 c b\u7889  tr\'ed \u7903  n\u417 i tr\'fa \u7849 n kh\u7849 n c\u7845 p." \},\
  \{ id: 6, group: "4. Wegen Unwettersch\'e4den", sentence: "Das Arbeitsplatzangebot in der Bundesrepublik hat einen Tiefstand erreicht.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "S\uc0\u7889  l\u432 \u7907 ng vi\u7879 c l\'e0m \u7903  CHLB \u272 \u7913 c \u273 \'e3 ch\u7841 m m\u7913 c th\u7845 p nh\u7845 t." \},\
  \{ id: 7, group: "5. Lufthansa", sentence: "Die deutsche Lufthansa hat ihre F\'fchrungsposition verloren.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Lufthansa \uc0\u272 \u7913 c \u273 \'e3 m\u7845 t v\u7883  tr\'ed d\u7851 n \u273 \u7847 u." \},\
  \{ id: 8, group: "5. Lufthansa", sentence: "Durch moderne W\'e4rmed\'e4mmung k\'f6nnten die Heizkosten deutlich reduziert werden.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Nh\uc0\u7901  c\'e1ch nhi\u7879 t hi\u7879 n \u273 \u7841 i, chi ph\'ed s\u432 \u7903 i \u7845 m c\'f3 th\u7875  gi\u7843 m \u273 \'e1ng k\u7875 ." \},\
  \{ id: 9, group: "8. Der Fluggesellschaft", sentence: "Die Fluggesellschaft DL fliegt z. B. Rostock nicht mehr an.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "H\'e3ng h\'e0ng kh\'f4ng DL v\'ed d\uc0\u7909  kh\'f4ng c\'f2n bay \u273 \u7871 n Rostock n\u7919 a." \},\
  \{ id: 10, group: "8. Der Fluggesellschaft", sentence: "Die Sonnenst\'fcrme hatten keine negativen Auswirkungen.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "B\'e3o m\uc0\u7863 t tr\u7901 i kh\'f4ng c\'f3 t\'e1c \u273 \u7897 ng ti\'eau c\u7921 c." \},\
  \{ id: 11, group: "10. Nach dem Erdbeben", sentence: "Nach dem Erdbeben meldeten viele B\'fcrger Sch\'e4den bei Polizei und Feuerwehr.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Sau \uc0\u273 \u7897 ng \u273 \u7845 t, nhi\u7873 u c\'f4ng d\'e2n b\'e1o c\'e1o thi\u7879 t h\u7841 i v\u7899 i c\u7843 nh s\'e1t v\'e0 c\u7913 u h\u7887 a." \},\
  \{ id: 12, group: "10. Nach dem Erdbeben", sentence: "Anfang n\'e4chster Woche ist mit einer erh\'f6hten Ozonbelastung zu rechnen.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "\uc0\u272 \u7847 u tu\u7847 n t\u7899 i d\u7921  ki\u7871 n s\u7869  c\'f3 m\u7913 c \'f4 nhi\u7877 m ozone cao h\u417 n." \},\
  \{ id: 13, group: "13. Die Wahlbeteiligung", sentence: "Die Wahlbeteiligung in Deutschland nimmt wieder zu.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "T\uc0\u7927  l\u7879  c\u7917  tri \u273 i b\u7847 u \u7903  \u272 \u7913 c l\u7841 i \u273 ang t\u259 ng tr\u7903  l\u7841 i." \},\
  \{ id: 14, group: "13. Die Wahlbeteiligung", sentence: "Die Sicherheitsl\'fccke beim Online-Banking wurde noch nicht gefunden.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "L\uc0\u7895  h\u7893 ng b\u7843 o m\u7853 t trong ng\'e2n h\'e0ng tr\u7921 c tuy\u7871 n v\u7851 n ch\u432 a \u273 \u432 \u7907 c t\'ecm th\u7845 y." \},\
  \{ id: 15, group: "15. Europ\'e4ische Union", sentence: "In der Europ\'e4ischen Union verzeichnet man weniger jugendliche Arbeitslose.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Li\'ean minh ch\'e2u \'c2u ghi nh\uc0\u7853 n \'edt thanh ni\'ean th\u7845 t nghi\u7879 p h\u417 n." \},\
  \{ id: 16, group: "20. Bei den Europawahlen", sentence: "Bei den Europawahlen haben die CDU und CSU fast die H\'e4lfte aller Stimmen erhalten.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Trong b\uc0\u7847 u c\u7917  ch\'e2u \'c2u, CDU v\'e0 CSU \u273 \'e3 nh\u7853 n \u273 \u432 \u7907 c g\u7847 n n\u7917 a s\u7889  phi\u7871 u." \},\
  \{ id: 17, group: "24. Bonbons", sentence: "Viele Angestellte w\'fcrden gern nur vier Tage pro Woche arbeiten.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Nhi\uc0\u7873 u nh\'e2n vi\'ean mu\u7889 n ch\u7881  l\'e0m vi\u7879 c b\u7889 n ng\'e0y m\u7897 t tu\u7847 n." \},\
  \{ id: 18, group: "26. Bio-Siegel", sentence: "Die Verwendung des Bio-Siegels ist streng geregelt.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Vi\uc0\u7879 c s\u7917  d\u7909 ng nh\'e3n h\u7919 u c\u417  \u273 \u432 \u7907 c quy \u273 \u7883 nh ch\u7863 t ch\u7869 ." \},\
  \{ id: 19, group: "17. Frau J\'fcrgens", sentence: "Frau J\'fcrgens tritt wegen Streitigkeiten zur\'fcck.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "B\'e0 J\'fcrgens t\uc0\u7915  ch\u7913 c v\'ec tranh ch\u7845 p." \},\
  \{ id: 20, group: "22. Das Schladminger Skirennen", sentence: "Das Schladminger Skirennen f\'e4llt wieder aus.", options: ["Richtig", "Falsch"], answer: "Richtig", vi: "Cu\uc0\u7897 c \u273 ua tr\u432 \u7907 t tuy\u7871 t Schladming l\u7841 i b\u7883  h\u7911 y." \},\
];\
\
function shuffle(arr) \{\
  return [...arr].sort(() => Math.random() - 0.5);\
\}\
\
export default function QuizApp() \{\
  const [questions, setQuestions] = useState([]);\
  const [current, setCurrent] = useState(0);\
  const [selected, setSelected] = useState(null);\
  const [score, setScore] = useState(0);\
  const [showResult, setShowResult] = useState(false);\
  const [finished, setFinished] = useState(false);\
  const [showVi, setShowVi] = useState(false);\
  const [wrongList, setWrongList] = useState([]);\
  const [animate, setAnimate] = useState(false);\
\
  useEffect(() => \{\
    setQuestions(shuffle(allQuestions).slice(0, 10));\
  \}, []);\
\
  const q = questions[current];\
\
  function handleSelect(opt) \{\
    if (selected !== null) return;\
    setSelected(opt);\
    setShowResult(true);\
    if (opt === q.answer) \{\
      setScore(s => s + 1);\
    \} else \{\
      setWrongList(w => [...w, q]);\
    \}\
  \}\
\
  function handleNext() \{\
    setAnimate(true);\
    setTimeout(() => \{\
      setAnimate(false);\
      if (current + 1 >= questions.length) \{\
        setFinished(true);\
      \} else \{\
        setCurrent(c => c + 1);\
        setSelected(null);\
        setShowResult(false);\
        setShowVi(false);\
      \}\
    \}, 300);\
  \}\
\
  function handleRestart() \{\
    setQuestions(shuffle(allQuestions).slice(0, 10));\
    setCurrent(0);\
    setSelected(null);\
    setScore(0);\
    setShowResult(false);\
    setFinished(false);\
    setShowVi(false);\
    setWrongList([]);\
  \}\
\
  if (!q && !finished) return (\
    <div style=\{styles.center\}><div style=\{styles.loader\}></div></div>\
  );\
\
  if (finished) return (\
    <div style=\{styles.bg\}>\
      <div style=\{styles.card\}>\
        <div style=\{styles.finishIcon\}>\{score >= 8 ? "\uc0\u55356 \u57286 " : score >= 5 ? "\u55357 \u56397 " : "\u55357 \u56538 "\}</div>\
        <h2 style=\{styles.finishTitle\}>K\uc0\u7871 t qu\u7843 </h2>\
        <div style=\{styles.scoreCircle\}>\
          <span style=\{styles.scoreNum\}>\{score\}</span>\
          <span style=\{styles.scoreDen\}>/\{questions.length\}</span>\
        </div>\
        <p style=\{styles.scoreMsg\}>\
          \{score >= 8 ? "Xu\uc0\u7845 t s\u7855 c! B\u7841 n hi\u7875 u r\u7845 t t\u7889 t c\'e1c c\'e2u ti\u7871 ng \u272 \u7913 c!" :\
           score >= 5 ? "Kh\'e1 t\uc0\u7889 t! H\'e3y \'f4n l\u7841 i c\'e1c c\'e2u sai." :\
           "C\uc0\u7847 n \'f4n th\'eam. \u272 \u7915 ng n\u7843 n l\'f2ng nh\'e9!"\}\
        </p>\
\
        \{wrongList.length > 0 && (\
          <div style=\{styles.wrongBox\}>\
            <p style=\{styles.wrongTitle\}>\uc0\u10060  C\'e2u tr\u7843  l\u7901 i sai (\{wrongList.length\}):</p>\
            \{wrongList.map((w, i) => (\
              <div key=\{i\} style=\{styles.wrongItem\}>\
                <p style=\{styles.wrongDe\}>\{w.sentence\}</p>\
                <p style=\{styles.wrongVi\}>\{w.vi\}</p>\
              </div>\
            ))\}\
          </div>\
        )\}\
\
        <button style=\{styles.btnPrimary\} onClick=\{handleRestart\}>\uc0\u55357 \u56580  L\'e0m l\u7841 i</button>\
      </div>\
    </div>\
  );\
\
  const progress = ((current) / questions.length) * 100;\
\
  return (\
    <div style=\{styles.bg\}>\
      <div style=\{\{...styles.card, opacity: animate ? 0 : 1, transform: animate ? "translateX(40px)" : "translateX(0)", transition: "all 0.3s ease"\}\}>\
        \{/* Header */\}\
        <div style=\{styles.header\}>\
          <span style=\{styles.groupTag\}>\{q.group\}</span>\
          <span style=\{styles.counter\}>\{current + 1\} / \{questions.length\}</span>\
        </div>\
\
        \{/* Progress bar */\}\
        <div style=\{styles.progressBg\}>\
          <div style=\{\{...styles.progressFill, width: `$\{progress\}%`\}\} />\
        </div>\
\
        \{/* Score */\}\
        <div style=\{styles.scoreBadge\}>\uc0\u11088  \{score\} \u273 i\u7875 m</div>\
\
        \{/* Question */\}\
        <div style=\{styles.questionBox\}>\
          <p style=\{styles.questionLabel\}>C\'e2u \{current + 1\}</p>\
          <p style=\{styles.questionText\}>\{q.sentence\}</p>\
          \{showVi && <p style=\{styles.viText\}>\uc0\u55356 \u56827 \u55356 \u56819  \{q.vi\}</p>\}\
          <button style=\{styles.btnHint\} onClick=\{() => setShowVi(v => !v)\}>\
            \{showVi ? "\uc0\u7848 n d\u7883 ch" : "\u55357 \u56481  Xem ngh\u297 a ti\u7871 ng Vi\u7879 t"\}\
          </button>\
        </div>\
\
        \{/* Options */\}\
        <div style=\{styles.optionsRow\}>\
          \{q.options.map(opt => \{\
            let bg = styles.optBtn;\
            if (showResult) \{\
              if (opt === q.answer) bg = \{...styles.optBtn, ...styles.optCorrect\};\
              else if (opt === selected) bg = \{...styles.optBtn, ...styles.optWrong\};\
            \} else if (selected === opt) \{\
              bg = \{...styles.optBtn, ...styles.optSelected\};\
            \}\
            return (\
              <button key=\{opt\} style=\{bg\} onClick=\{() => handleSelect(opt)\}>\
                \{opt === "Richtig" ? "\uc0\u9989  Richtig (\u272 \'fang)" : "\u10060  Falsch (Sai)"\}\
              </button>\
            );\
          \})\}\
        </div>\
\
        \{/* Feedback */\}\
        \{showResult && (\
          <div style=\{selected === q.answer ? styles.feedbackCorrect : styles.feedbackWrong\}>\
            \{selected === q.answer\
              ? "\uc0\u55356 \u57225  Ch\'ednh x\'e1c! C\'e2u n\'e0y \u273 \'fang."\
              : `\uc0\u55357 \u56837  Ch\u432 a \u273 \'fang. \u272 \'e1p \'e1n l\'e0: $\{q.answer\}`\}\
          </div>\
        )\}\
\
        \{/* Next */\}\
        \{showResult && (\
          <button style=\{styles.btnPrimary\} onClick=\{handleNext\}>\
            \{current + 1 >= questions.length ? "Xem k\uc0\u7871 t qu\u7843  \u55356 \u57281 " : "Ti\u7871 p theo \u8594 "\}\
          </button>\
        )\}\
      </div>\
    </div>\
  );\
\}\
\
const styles = \{\
  bg: \{\
    minHeight: "100vh",\
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",\
    display: "flex",\
    alignItems: "center",\
    justifyContent: "center",\
    padding: "20px",\
    fontFamily: "'Georgia', serif",\
  \},\
  center: \{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" \},\
  loader: \{ width: 40, height: 40, border: "4px solid #e2b96f", borderTop: "4px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" \},\
  card: \{\
    background: "rgba(255,255,255,0.05)",\
    backdropFilter: "blur(20px)",\
    border: "1px solid rgba(226,185,111,0.3)",\
    borderRadius: "20px",\
    padding: "32px",\
    maxWidth: "560px",\
    width: "100%",\
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",\
  \},\
  header: \{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" \},\
  groupTag: \{ background: "rgba(226,185,111,0.2)", color: "#e2b96f", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontFamily: "monospace" \},\
  counter: \{ color: "#8899aa", fontSize: "13px" \},\
  progressBg: \{ height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", marginBottom: "16px" \},\
  progressFill: \{ height: "100%", background: "linear-gradient(90deg, #e2b96f, #f0d090)", borderRadius: "2px", transition: "width 0.4s ease" \},\
  scoreBadge: \{ color: "#e2b96f", fontSize: "13px", textAlign: "right", marginBottom: "8px" \},\
  questionBox: \{\
    background: "rgba(255,255,255,0.05)",\
    borderRadius: "12px",\
    padding: "20px",\
    marginBottom: "20px",\
    border: "1px solid rgba(255,255,255,0.08)",\
  \},\
  questionLabel: \{ color: "#8899aa", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 8px 0" \},\
  questionText: \{ color: "#f0f4ff", fontSize: "17px", lineHeight: "1.6", margin: "0 0 12px 0" \},\
  viText: \{ color: "#a8d8c8", fontSize: "14px", fontStyle: "italic", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "10px", margin: "0 0 10px 0" \},\
  btnHint: \{ background: "none", border: "1px solid rgba(226,185,111,0.3)", color: "#e2b96f", padding: "5px 12px", borderRadius: "20px", cursor: "pointer", fontSize: "12px" \},\
  optionsRow: \{ display: "flex", gap: "12px", marginBottom: "16px" \},\
  optBtn: \{\
    flex: 1,\
    padding: "14px",\
    borderRadius: "12px",\
    border: "1px solid rgba(255,255,255,0.15)",\
    background: "rgba(255,255,255,0.07)",\
    color: "#dde8f5",\
    cursor: "pointer",\
    fontSize: "14px",\
    transition: "all 0.2s",\
  \},\
  optSelected: \{ background: "rgba(226,185,111,0.2)", borderColor: "#e2b96f", color: "#e2b96f" \},\
  optCorrect: \{ background: "rgba(80,200,120,0.2)", borderColor: "#50c878", color: "#50c878" \},\
  optWrong: \{ background: "rgba(255,80,80,0.2)", borderColor: "#ff5050", color: "#ff8080" \},\
  feedbackCorrect: \{ background: "rgba(80,200,120,0.15)", border: "1px solid rgba(80,200,120,0.3)", color: "#50c878", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "14px" \},\
  feedbackWrong: \{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", color: "#ff8080", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "14px" \},\
  btnPrimary: \{\
    width: "100%",\
    padding: "14px",\
    background: "linear-gradient(135deg, #e2b96f, #c9954a)",\
    color: "#1a1a2e",\
    border: "none",\
    borderRadius: "12px",\
    cursor: "pointer",\
    fontWeight: "bold",\
    fontSize: "15px",\
    fontFamily: "Georgia, serif",\
  \},\
  finishIcon: \{ textAlign: "center", fontSize: "56px", marginBottom: "8px" \},\
  finishTitle: \{ color: "#f0f4ff", textAlign: "center", margin: "0 0 16px 0", fontSize: "24px" \},\
  scoreCircle: \{ textAlign: "center", marginBottom: "12px" \},\
  scoreNum: \{ fontSize: "56px", color: "#e2b96f", fontWeight: "bold" \},\
  scoreDen: \{ fontSize: "24px", color: "#8899aa" \},\
  scoreMsg: \{ color: "#a8c8e8", textAlign: "center", marginBottom: "20px", fontSize: "15px" \},\
  wrongBox: \{ background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.2)", borderRadius: "12px", padding: "16px", marginBottom: "20px" \},\
  wrongTitle: \{ color: "#ff8080", fontWeight: "bold", margin: "0 0 12px 0", fontSize: "14px" \},\
  wrongItem: \{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px", marginBottom: "10px" \},\
  wrongDe: \{ color: "#dde8f5", margin: "0 0 4px 0", fontSize: "14px" \},\
  wrongVi: \{ color: "#a8d8c8", margin: 0, fontSize: "13px", fontStyle: "italic" \},\
\};}