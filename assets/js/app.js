const questions = [
  { category: "エネルギーの向き", text: "大勢の人が集まる場では、会話を広げて盛り上げるタイプ？", a: ["はい、知らない人とも話しやすい", "E"], b: ["いいえ、一人で落ち着きたい", "I"] },
  { category: "エネルギーの向き", text: "週末はどんな過ごし方がしっくりきますか？", a: ["友達と予定を入れて外へ出る", "E"], b: ["家でゆっくり好きなことをする", "I"] },
  { category: "情報の集め方", text: "物事を考えるときは、具体的な事実や経験を重視する？", a: ["はい、確かな情報を見て判断する", "S"], b: ["いいえ、可能性や全体像から考える", "N"] },
  { category: "情報の集め方", text: "新しいアイデアを聞いたときの反応は？", a: ["まず実現できるか具体的に考える", "S"], b: ["意味や新しい可能性を広げて考える", "N"] },
  { category: "判断の基準", text: "大切な決断をするとき、どちらを優先しますか？", a: ["正確さや公平な基準", "T"], b: ["相手の気持ちや人間関係", "F"] },
  { category: "判断の基準", text: "友人が悩みを相談してきたら、どんな反応になる？", a: ["原因と解決策を整理して伝える", "T"], b: ["まず気持ちに寄り添って聞く", "F"] },
  { category: "生活の進め方", text: "予定やスケジュールは、きちんと決めておきたい？", a: ["はい、計画通り進めたい", "J"], b: ["いいえ、その時の流れで動きたい", "P"] },
  { category: "生活の進め方", text: "締め切り前の作業はどんな感じですか？", a: ["余裕を持って前から進める", "J"], b: ["集中が高まるタイミングを待つ", "P"] },
  { category: "エネルギーの向き", text: "アイデアを考えるときは、誰かと話しながら整理する？", a: ["はい、声に出すと考えがまとまる", "E"], b: ["いいえ、自分の中で整理したい", "I"] },
  { category: "情報の集め方", text: "説明を聞くときは、細かな例を知りたい？", a: ["はい、具体例があると理解しやすい", "S"], b: ["いいえ、全体の意図や意味が知りたい", "N"] },
  { category: "判断の基準", text: "チームで意見が対立したときはどちら寄り？", a: ["論理的に正しい結論を探す", "T"], b: ["全員が納得できる形を探す", "F"] },
  { category: "生活の進め方", text: "旅行の準備はどんなスタイルですか？", a: ["行き先や時刻を細かく決める", "J"], b: ["大枠だけ決めて自由に動く", "P"] }
];

const types = {
  ISTJ: { name: "しっかり管理者", nickname: "静かな実行力タイプ", description: "責任感が強く、約束や決めたことを着実にやり遂げる堅実なタイプ。", traits: ["計画的に物事を進める", "細かな点にも気づける", "信頼されると本領を発揮する"] },
  ISFJ: { name: "心遣いの守り手", nickname: "やさしい支援者タイプ", description: "周囲の人に丁寧で、必要なサポートを静かに続けられる共感力の高いタイプ。", traits: ["相手の変化に気づく", "身近な人を大切にする", "地道な努力を続けられる"] },
  INFJ: { name: "静かなビジョンナー", nickname: "理想を描く洞察タイプ", description: "人や未来を深く見つめ、長い目で意味ある方向へ導くことを考えるタイプ。", traits: ["直感と洞察が鋭い", "人の本質を大切にする", "自分の信念を持っている"] },
  INTJ: { name: "戦略的ビルダー", nickname: "未来設計タイプ", description: "目的を明確にし、全体像と方法を組み立てて前進する戦略的なタイプ。", traits: ["論理的に目標を設計する", "改善の余地を見つける", "独立して集中できる"] },
  ISTP: { name: "クールな職人", nickname: "実践スキルタイプ", description: "観察力と手さばきで、現実の問題を素早く分析・解決するタイプ。", traits: ["トラブルシューティングが得意", "冷静に状況を判断する", "実際に試して学ぶ"] },
  ISFP: { name: "やさしいクリエイター", nickname: "感性アーティストタイプ", description: "自分の価値観と感性を大切にし、自由な形で世界を彩る穏やかなタイプ。", traits: ["五感が豊かで表現力がある", "人の気持ちを尊重する", "今この瞬間を大切にする"] },
  INFP: { name: "夢見るアイディアラー", nickname: "理想追求タイプ", description: "内側に強い価値観を持ち、個性や創造性で理想の世界を広げるタイプ。", traits: ["想像力が豊か", "人の可能性を信じる", "自分らしさを大切にする"] },
  INTP: { name: "知的な探究者", nickname: "論理クリエイタータイプ", description: "好奇心に従って仕組みや法則を探り、新しいアイデアを組み立てるタイプ。", traits: ["問いを深く掘り下げる", "独特の発想を持つ", "客観的に考えられる"] },
  ESTP: { name: "行動派チャレンジャー", nickname: "今を楽しむ実行タイプ", description: "その場の状況を読み、素早く行動してチャンスをつかむエネルギッシュなタイプ。", traits: ["決断が速い", "臨機応変に対応できる", "行動で人を巻き込める"] },
  ESFP: { name: "明るいムードメーカー", nickname: "楽しさの発信タイプ", description: "場を明るくし、人とのつながりを通して楽しい体験を広げるタイプ。", traits: ["表現力が豊か", "人を自然と笑顔にする", "新しい体験が好き"] },
  ENFP: { name: "情熱の発見者", nickname: "可能性エネルギータイプ", description: "人やアイデアの可能性を見つけ、ワクワクを広げながら行動する自由なタイプ。", traits: ["発想とコミュニケーションが豊か", "人の魅力を引き出す", "変化を楽しめる"] },
  ENTP: { name: "斬新なディスカバラー", nickname: "アイデア革命タイプ", description: "常識にとらわれず、議論や実験を通して新しい答えを発見するタイプ。", traits: ["発想が機転に富む", "課題を面白く変換できる", "挑戦を恐れない"] },
  ESTJ: { name: "頼れるオーガナイザー", nickname: "現実のリーダータイプ", description: "目的を分かりやすくし、役割や手順を整えてチームを前へ進めるタイプ。", traits: ["責任ある行動ができる", "結果にコミットする", "実務をスムーズにする"] },
  ESFJ: { name: "温かいサポーター", nickname: "みんなの調整役タイプ", description: "周囲への配慮と実際のサポートで、場を安心できる場所にするタイプ。", traits: ["協調性が高い", "人の役に立つことが好き", "細かな配慮ができる"] },
  ENFJ: { name: "みんなを導くカリスマ", nickname: "人を育てるリーダータイプ", description: "相手の成長を引き出し、仲間と共有した理想へ向かって導くタイプ。", traits: ["人の強みを見つけられる", "場をまとめられる", "熱意を伝えられる"] },
  ENTJ: { name: "大胆なチェンジメーカー", nickname: "目標達成リーダータイプ", description: "大きな目標を設定し、必要な仕組みと人を動かして成果を生むタイプ。", traits: ["意思決定が速い", "チームを成果へ導く", "困難な目標に挑める"] }
};

const state = {
  index: 0,
  answers: []
};

const views = {
  intro: document.querySelector("#intro-view"),
  question: document.querySelector("#question-view"),
  loading: document.querySelector("#loading-view"),
  result: document.querySelector("#result-view")
};

const elements = {
  questionText: document.querySelector("#question-text"),
  questionCategory: document.querySelector("#question-category"),
  answerList: document.querySelector("#answer-list"),
  progressBar: document.querySelector("#progress-bar"),
  progressText: document.querySelector("#progress-text"),
  toast: document.querySelector("#toast")
};

function showView(name) {
  Object.entries(views).forEach(([key, view]) => {
    view.hidden = key !== name;
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function resetDiagnosis() {
  state.index = 0;
  state.answers = [];
  showView("intro");
  history.replaceState({}, "", location.pathname);
}

function renderQuestion() {
  const question = questions[state.index];
  elements.questionCategory.textContent = question.category;
  elements.questionText.textContent = question.text;
  elements.progressText.textContent = `${state.index + 1} / ${questions.length}`;
  elements.progressBar.style.width = `${((state.index + 1) / questions.length) * 100}%`;
  elements.answerList.replaceChildren();

  [question.a, question.b].forEach(([text, type]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.textContent = text;
    button.addEventListener("click", () => answerQuestion(type));
    elements.answerList.append(button);
  });
}

function answerQuestion(type) {
  state.answers[state.index] = type;

  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    showView("loading");
    window.setTimeout(() => showResult(calculateType()), 900);
  }
}

function calculateType() {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  state.answers.forEach((answer) => {
    scores[answer] += 1;
  });

  return [
    scores.E >= scores.I ? "E" : "I",
    scores.S >= scores.N ? "S" : "N",
    scores.T >= scores.F ? "T" : "F",
    scores.J >= scores.P ? "J" : "P"
  ].join("");
}

function showResult(code) {
  const type = types[code];
  document.querySelector("#result-code").textContent = code;
  document.querySelector("#result-title").textContent = type.name;
  document.querySelector("#result-nickname").textContent = type.nickname;
  document.querySelector("#result-description").textContent = type.description;

  const traitList = document.querySelector("#trait-list");
  traitList.replaceChildren();
  type.traits.forEach((trait) => {
    const item = document.createElement("li");
    item.textContent = trait;
    traitList.append(item);
  });

  const resultUrl = new URL(location.href);
  resultUrl.searchParams.set("type", code);
  history.replaceState({}, "", resultUrl);
  showView("result");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function getShareText() {
  const code = document.querySelector("#result-code").textContent;
  const name = document.querySelector("#result-title").textContent;
  return `わたしのタイプは「${code} - ${name}」でした！あなたも診断してみてね。\n${location.href}`;
}

document.querySelector("#start-button").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  renderQuestion();
  showView("question");
});

document.querySelector("#back-button").addEventListener("click", () => {
  if (state.index === 0) {
    showView("intro");
  } else {
    state.index -= 1;
    renderQuestion();
  }
});

document.querySelector("#close-button").addEventListener("click", resetDiagnosis);
document.querySelector("#result-close-button").addEventListener("click", resetDiagnosis);
document.querySelector("#restart-button").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  history.replaceState({}, "", location.pathname);
  renderQuestion();
  showView("question");
});

document.querySelector("#copy-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(getShareText());
    showToast("結果をコピーしました");
  } catch {
    showToast("コピーできませんでした");
  }
});

document.querySelector("#line-button").addEventListener("click", () => {
  const url = `https://line.me/R/msg/text/?${encodeURIComponent(getShareText())}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.querySelector("#share-button").addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "タイプ診断",
        text: getShareText()
      });
    } catch (error) {
      if (error.name !== "AbortError") showToast("シェアできませんでした");
    }
  } else {
    try {
      await navigator.clipboard.writeText(getShareText());
      showToast("結果をコピーしました");
    } catch {
      showToast("シェアできませんでした");
    }
  }
});

const urlCode = new URL(location.href).searchParams.get("type");
if (urlCode && types[urlCode]) {
  showResult(urlCode);
} else {
  showView("intro");
}
