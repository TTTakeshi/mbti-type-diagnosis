const themes = {
  basic: {
    label: "ベーシック",
    description: "全部で12問。直感で答えて、あなたの性格タイプを見つけよう。",
    badgeLeft: "ポジティブ",
    badgeRight: "ふしぎ派",
    accent: "#ff6c97",
    accentDark: "#ec4f80",
    soft: "#fff1f5",
    questions: [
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
    ]
  },
  love: {
    label: "恋愛",
    description: "恋愛での距離感や伝え方を、12問からのぞいてみよう。",
    badgeLeft: "ときめき派",
    badgeRight: "ゆるっと派",
    accent: "#ef6f91",
    accentDark: "#d94f74",
    soft: "#fff0f4",
    questions: [
      { category: "距離感", text: "気になる相手と会話を広げるのは得意？", a: ["はい、自然に盛り上げたい", "E"], b: ["いいえ、まず相手のペースを見たい", "I"] },
      { category: "距離感", text: "デートの連絡は思い立ったらすぐ送る？", a: ["はい、気持ちをその場で伝える", "E"], b: ["いいえ、落ち着いてから返したい", "I"] },
      { category: "デートの好み", text: "定番スポットより具体的に楽しめる場所が安心？", a: ["はい、確実に楽しめる場所を選びたい", "S"], b: ["いいえ、新しい発見がある場所がいい", "N"] },
      { category: "デートの好み", text: "相手から将来の夢を聞かれたら？", a: ["今できる具体的な目標を話したい", "S"], b: ["二人の可能性や理想を広げて話したい", "N"] },
      { category: "気持ちの伝え方", text: "仲違いしたとき、まず優先するのは？", a: ["何が正しいか整理する", "T"], b: ["相手が傷ついていないか気にする", "F"] },
      { category: "気持ちの伝え方", text: "相手を勇気づけるときは？", a: ["解決策や改善案を伝える", "T"], b: ["気持ちを受け止めて寄り添う", "F"] },
      { category: "デート計画", text: "記念日や旅行は事前に決めておきたい？", a: ["はい、計画して準備したい", "J"], b: ["いいえ、大枠だけ決めて自由にしたい", "P"] },
      { category: "デート計画", text: "予定が急に変わったときは？", a: ["代わりの計画をすぐ立てたい", "J"], b: ["今ある時間を柔軟に楽しみたい", "P"] },
      { category: "コミュニケーション", text: "不安な気持ちは相手と話して整理したい？", a: ["はい、会話して気持ちを整える", "E"], b: ["いいえ、一度一人で整理したい", "I"] },
      { category: "コミュニケーション", text: "相手の変化に気づく基準は？", a: ["言動や約束など具体的な変化", "S"], b: ["雰囲気や関係性の変化", "N"] },
      { category: "すれ違い", text: "意見が合わないときは？", a: ["論点を整理して納得できる答えを探す", "T"], b: ["お互いの気持ちを尊重できる形を探す", "F"] },
      { category: "関係の進展", text: "告白や関係の進展は自然な流れに任せたい？", a: ["いいえ、タイミングと段取りを決めたい", "J"], b: ["はい、流れに任せて進めたい", "P"] }
    ]
  },
  work: {
    label: "職場・仕事",
    description: "会議、チームワーク、仕事の進め方を12問でチェック。",
    badgeLeft: "成長マニア",
    badgeRight: "ワークスマート",
    accent: "#4f89d8",
    accentDark: "#3970b8",
    soft: "#edf5ff",
    questions: [
      { category: "チームでの働き方", text: "アイデア出しは会議で声に出して考えたい？", a: ["はい、議論しながら整理したい", "E"], b: ["いいえ、事前に一人で考えたい", "I"] },
      { category: "チームでの働き方", text: "休憩は同僚との交流より一人で情報を整理したい？", a: ["いいえ、交流してリフレッシュしたい", "E"], b: ["はい、一人で落ち着きたい", "I"] },
      { category: "業務の進め方", text: "新しい業務ではまず実例や手順を確認する？", a: ["はい、具体的な方法があると安心", "S"], b: ["いいえ、目的や全体像から考えたい", "N"] },
      { category: "業務の進め方", text: "課題には既存手順を改善するより新しい方法を試したい？", a: ["いいえ、検証済みの方法を使う", "S"], b: ["はい、新しい仕組みを考える", "N"] },
      { category: "意思決定", text: "チームで判断を迫られたときは？", a: ["データと公平な基準で決める", "T"], b: ["メンバーへの影響を重視する", "F"] },
      { category: "意思決定", text: "部下や同僚が相談してきたら？", a: ["原因と解決策を整理する", "T"], b: ["まず気持ちを受け止める", "F"] },
      { category: "スケジュール", text: "締め切りは余裕を持って前倒ししたい？", a: ["はい、計画通り進めたい", "J"], b: ["いいえ、集中できるタイミングで進めたい", "P"] },
      { category: "スケジュール", text: "急な仕事が入ったときは？", a: ["優先順位を組み替えて処理する", "J"], b: ["状況に応じて柔軟に対応する", "P"] },
      { category: "情報共有", text: "会議では考えながら発言するタイプ？", a: ["はい、会話から結論をまとめる", "E"], b: ["いいえ、事前に結論をまとめて話す", "I"] },
      { category: "業務理解", text: "説明資料には細かな例と手順がある方が理解しやすい？", a: ["はい、具体例を確認したい", "S"], b: ["いいえ、全体像と目的を知りたい", "N"] },
      { category: "対立への対応", text: "意見の対立ではどちらを重視する？", a: ["論理的に正しい結論", "T"], b: ["チーム全員が納得できる結論", "F"] },
      { category: "仕事の進め方", text: "仕事の段取りはきめ細かく決めたい？", a: ["はい、タスクと期限を明確にする", "J"], b: ["いいえ、状況を見ながら調整する", "P"] }
    ]
  },
  oshi: {
    label: "推し活",
    description: "推しへの愛し方やライブ・グッズとの向き合い方を診断。",
    badgeLeft: "推し活ガチ勢",
    badgeRight: "推しを癒やす派",
    accent: "#a66bd8",
    accentDark: "#8951b7",
    soft: "#f7effd",
    questions: [
      { category: "推しとの距離", text: "推しについて語る場では誰かと盛り上がりたい？", a: ["はい、同じ熱量で交流したい", "E"], b: ["いいえ、静かに推し活したい", "I"] },
      { category: "推しとの距離", text: "推し活の記録はSNSで共有することが多い？", a: ["はい、みんなの反応も楽しみたい", "E"], b: ["いいえ、自分用に保存したい", "I"] },
      { category: "推し活スタイル", text: "推しの魅力は具体的な行動や作品の変化から感じる？", a: ["はい、出来事を振り返って喜ぶ", "S"], b: ["いいえ、物語や背景の意味で感じる", "N"] },
      { category: "推し活スタイル", text: "推しの情報は次の展開を予想するのが楽しい？", a: ["いいえ、確認できた事実を大切にする", "S"], b: ["はい、可能性を妄想したい", "N"] },
      { category: "応援の軸", text: "推しが批判を受けたときは？", a: ["事実や論点を整理して考える", "T"], b: ["まず推しやファンの気持ちを守りたい", "F"] },
      { category: "応援の軸", text: "推し活仲間と意見が違ったら？", a: ["客観的な根拠を示して話す", "T"], b: ["相手の楽しみ方を尊重する", "F"] },
      { category: "イベント準備", text: "ライブやイベントは計画表を作って準備する？", a: ["はい、持ち物や時刻まで決める", "J"], b: ["いいえ、大枠だけ決めて当日楽しむ", "P"] },
      { category: "イベント準備", text: "グッズ購入は事前に予算と候補を決める？", a: ["はい、計画的に選ぶ", "J"], b: ["いいえ、その場の気分で決める", "P"] },
      { category: "コミュニティ", text: "推し活仲間の交流会には積極的に参加したい？", a: ["はい、直接会って盛り上がりたい", "E"], b: ["いいえ、見る・聞く時間を優先したい", "I"] },
      { category: "情報収集", text: "推しの詳しいプロフィールや実績は把握している方？", a: ["はい、事実や変化を覚えている", "S"], b: ["いいえ、印象や世界観を覚えている", "N"] },
      { category: "ファン同士", text: "ファン同士で意見が対立したら？", a: ["正しい共通ルールを探す", "T"], b: ["それぞれの気持ちを尊重する", "F"] },
      { category: "推し活の進め方", text: "推し活の予定は直前でも変更できる方？", a: ["いいえ、予定は決めて守りたい", "J"], b: ["はい、その時の状況を優先したい", "P"] }
    ]
  },
  travel: {
    label: "旅行",
    description: "旅の計画、移動、楽しみ方のタイプを12問で診断。",
    badgeLeft: "映えスポット派",
    badgeRight: "穴場ハンター",
    accent: "#26a6a1",
    accentDark: "#187f7b",
    soft: "#eafaf8",
    questions: [
      { category: "旅の同行者", text: "旅行先では現地の人や旅人に話しかけたい？", a: ["はい、交流しながら楽しみたい", "E"], b: ["いいえ、静かな時間を大切にしたい", "I"] },
      { category: "旅の同行者", text: "移動中は誰かと話したい？", a: ["はい、会話で時間を楽しむ", "E"], b: ["いいえ、一人の時間で過ごす", "I"] },
      { category: "行き先選び", text: "行き先は実際に行ける具体的な名所や食事を重視する？", a: ["はい、確かな情報を集めたい", "S"], b: ["いいえ、その土地の雰囲気や物語が重要", "N"] },
      { category: "行き先選び", text: "観光プランは新しい体験や偶然の発見を優先する？", a: ["いいえ、定番と実績を重視する", "S"], b: ["はい、可能性を広げたい", "N"] },
      { category: "旅先の判断", text: "同行者と行き先で意見が割れたら？", a: ["条件や効率で決める", "T"], b: ["みんなの気持ちを聞いて決める", "F"] },
      { category: "旅先の判断", text: "現地で困っている人がいたら、どうする？", a: ["状況を整理して解決策を出す", "T"], b: ["まず気持ちに寄り添って支える", "F"] },
      { category: "旅の段取り", text: "移動、宿泊、観光は細かくスケジュール化したい？", a: ["はい、計画通り進めたい", "J"], b: ["いいえ、その場で決めたい", "P"] },
      { category: "旅の段取り", text: "予約より現地でお店を探す方が楽しい？", a: ["いいえ、予約して安心したい", "J"], b: ["はい、その土地の偶然を楽しみたい", "P"] },
      { category: "旅先の気分", text: "長い移動中も誰かと交流したい？", a: ["はい、出会いを楽しみたい", "E"], b: ["いいえ、自分のペースで過ごしたい", "I"] },
      { category: "旅先の気分", text: "観光では事前の細かな情報より雰囲気を重視する？", a: ["いいえ、地図や所要時間を確認する", "S"], b: ["はい、その場所の印象を味わう", "N"] },
      { category: "同行者との相性", text: "旅行中に意見が対立したら？", a: ["メリットを比較して結論を出す", "T"], b: ["全員が楽しい形を探す", "F"] },
      { category: "旅の自由度", text: "予定に余白を残す方が旅行らしい？", a: ["いいえ、時間を埋めたい", "J"], b: ["はい、自由に動ける余白が必要", "P"] }
    ]
  },
  friends: {
    label: "友達・コミュニティ",
    description: "友達との関わり方やコミュニティでの役割を診断。",
    badgeLeft: "つながり派",
    badgeRight: "マイペース派",
    accent: "#7b78d8",
    accentDark: "#6260b5",
    soft: "#f1f1ff",
    questions: [
      { category: "友達との交流", text: "知らない人が多い集まりでもすぐ話しかけられる？", a: ["はい、会話を広げたい", "E"], b: ["いいえ、知っている人とゆっくり話す", "I"] },
      { category: "友達との交流", text: "友達の誘いはたくさん受けたい？", a: ["はい、予定を合わせて集まりたい", "E"], b: ["いいえ、少人数でゆっくり過ごしたい", "I"] },
      { category: "コミュニティの役割", text: "グループでは具体的な行動や経験を共有する方が安心？", a: ["はい、実例で話したい", "S"], b: ["いいえ、アイデアや未来像を話したい", "N"] },
      { category: "コミュニティの役割", text: "新しい企画を聞いたときは？", a: ["実現可能性と手順を考える", "S"], b: ["面白い可能性と意味を考える", "N"] },
      { category: "友達関係", text: "友達が悩んだときは、まず解決策を出したい？", a: ["はい、原因を整理して提案する", "T"], b: ["いいえ、気持ちを受け止めたい", "F"] },
      { category: "友達関係", text: "仲間内で意見が割れたら公平な判断を優先する？", a: ["はい、公平な結論が大切", "T"], b: ["いいえ、関係を壊さない形が大切", "F"] },
      { category: "集まりの準備", text: "友達との集まりは日時や持ち物まで決めたい？", a: ["はい、計画通り進めたい", "J"], b: ["いいえ、その場の流れに任せたい", "P"] },
      { category: "集まりの準備", text: "予定外の誘いはいつでも受けられる方？", a: ["いいえ、予定を決めておきたい", "J"], b: ["はい、柔軟に参加したい", "P"] },
      { category: "交流のスタイル", text: "考えがまとまらないときは友達と話して整理する？", a: ["はい、会話から答えを見つける", "E"], b: ["いいえ、一人で考えてから話す", "I"] },
      { category: "交流のスタイル", text: "友達の話は細かな出来事より全体の意味を知りたい？", a: ["いいえ、具体的な経緯を聞きたい", "S"], b: ["はい、感情や背景を聞きたい", "N"] },
      { category: "グループの判断", text: "みんなと意見が食い違ったらどちら寄り？", a: ["論理的に正しい結論を探す", "T"], b: ["全員の気持ちを尊重する形を探す", "F"] },
      { category: "コミュニティ運営", text: "グループのルールや役割は明確に決めたい？", a: ["はい、責任範囲を分けたい", "J"], b: ["いいえ、必要に応じて変えたい", "P"] }
    ]
  }
};

const types = {
  ISTJ: { name: "しっかり管理者", nickname: "静かな実行力タイプ", character: { emoji: "🦔", name: "整とんハリネズミ", caption: "じっくり整える管理係" }, description: "責任感が強く、約束や決めたことを着実にやり遂げる堅実なタイプ。", traits: ["計画的に物事を進める", "細かな点にも気づける", "信頼されると本領を発揮する"] },
  ISFJ: { name: "心遣いの守り手", nickname: "やさしい支援者タイプ", character: { emoji: "🐰", name: "おもいやりうさぎ", caption: "みんなの心をあたためる" }, description: "周囲の人に丁寧で、必要なサポートを静かに続けられる共感力の高いタイプ。", traits: ["相手の変化に気づく", "身近な人を大切にする", "地道な努力を続けられる"] },
  INFJ: { name: "静かなビジョンナー", nickname: "理想を描く洞察タイプ", character: { emoji: "🦉", name: "月夜のフクロウ", caption: "静かに未来を見つめる" }, description: "人や未来を深く見つめ、長い目で意味ある方向へ導くことを考えるタイプ。", traits: ["直感と洞察が鋭い", "人の本質を大切にする", "自分の信念を持っている"] },
  INTJ: { name: "戦略的ビルダー", nickname: "未来設計タイプ", character: { emoji: "🐺", name: "戦略フェネック", caption: "未来を設計するひとりの設計士" }, description: "目的を明確にし、全体像と方法を組み立てて前進する戦略的なタイプ。", traits: ["論理的に目標を設計する", "改善の余地を見つける", "独立して集中できる"] },
  ISTP: { name: "クールな職人", nickname: "実践スキルタイプ", character: { emoji: "🦦", name: "クールカワウソ", caption: "直感と手さばきで問題を解く" }, description: "観察力と手さばきで、現実の問題を素早く分析・解決するタイプ。", traits: ["トラブルシューティングが得意", "冷静に状況を判断する", "実際に試して学ぶ"] },
  ISFP: { name: "やさしいクリエイター", nickname: "感性アーティストタイプ", character: { emoji: "🐈", name: "感性ねこ", caption: "自由な発想で世界を彩る" }, description: "自分の価値観と感性を大切にし、自由な形で世界を彩る穏やかなタイプ。", traits: ["五感が豊かで表現力がある", "人の気持ちを尊重する", "今この瞬間を大切にする"] },
  INFP: { name: "夢見るアイディアラー", nickname: "理想追求タイプ", character: { emoji: "🌸", name: "夢見る子うさぎ", caption: "理想の世界をやさしく描く" }, description: "内側に強い価値観を持ち、個性や創造性で理想の世界を広げるタイプ。", traits: ["想像力が豊か", "人の可能性を信じる", "自分らしさを大切にする"] },
  INTP: { name: "知的な探究者", nickname: "論理クリエイタータイプ", character: { emoji: "🐙", name: "好奇心タコ", caption: "謎をひらめきで組み立てる" }, description: "好奇心に従って仕組みや法則を探り、新しいアイデアを組み立てるタイプ。", traits: ["問いを深く掘り下げる", "独特の発想を持つ", "客観的に考えられる"] },
  ESTP: { name: "行動派チャレンジャー", nickname: "今を楽しむ実行タイプ", character: { emoji: "🐆", name: "風乗りチーター", caption: "チャンスを素早くつかむ" }, description: "その場の状況を読み、素早く行動してチャンスをつかむエネルギッシュなタイプ。", traits: ["決断が速い", "臨機応変に対応できる", "行動で人を巻き込める"] },
  ESFP: { name: "明るいムードメーカー", nickname: "楽しさの発信タイプ", character: { emoji: "🐵", name: "陽気なサル", caption: "笑顔と楽しさをまき散らす" }, description: "場を明るくし、人とのつながりを通して楽しい体験を広げるタイプ。", traits: ["表現力が豊か", "人を自然と笑顔にする", "新しい体験が好き"] },
  ENFP: { name: "情熱の発見者", nickname: "可能性エネルギータイプ", character: { emoji: "🦊", name: "冒険キツネ", caption: "可能性を追いかけて走る" }, description: "人やアイデアの可能性を見つけ、ワクワクを広げながら行動する自由なタイプ。", traits: ["発想とコミュニケーションが豊か", "人の魅力を引き出す", "変化を楽しめる"] },
  ENTP: { name: "斬新なディスカバラー", nickname: "アイデア革命タイプ", character: { emoji: "🐲", name: "アイデアドラゴン", caption: "常識をひっくり返す発明家" }, description: "常識にとらわれず、議論や実験を通して新しい答えを発見するタイプ。", traits: ["発想が機転に富む", "課題を面白く変換できる", "挑戦を恐れない"] },
  ESTJ: { name: "頼れるオーガナイザー", nickname: "現実のリーダータイプ", character: { emoji: "🐶", name: "リーダー柴犬", caption: "頼れるオーガナイザー" }, description: "目的を分かりやすくし、役割や手順を整えてチームを前へ進めるタイプ。", traits: ["責任ある行動ができる", "結果にコミットする", "実務をスムーズにする"] },
  ESFJ: { name: "温かいサポーター", nickname: "みんなの調整役タイプ", character: { emoji: "🐑", name: "おもいやり羊", caption: "みんなを笑顔にする調整役" }, description: "周囲への配慮と実際のサポートで、場を安心できる場所にするタイプ。", traits: ["協調性が高い", "人の役に立つことが好き", "細かな配慮ができる"] },
  ENFJ: { name: "みんなを導くカリスマ", nickname: "人を育てるリーダータイプ", character: { emoji: "🦁", name: "ナビライオン", caption: "みんなの強みを引き出す" }, description: "相手の成長を引き出し、仲間と共有した理想へ向かって導くタイプ。", traits: ["人の強みを見つけられる", "場をまとめられる", "熱意を伝えられる"] },
  ENTJ: { name: "大胆なチェンジメーカー", nickname: "目標達成リーダータイプ", character: { emoji: "🦅", name: "ビジョン鷲", caption: "目標へチームを導くキャプテン" }, description: "大きな目標を設定し、必要な仕組みと人を動かして成果を生むタイプ。", traits: ["意思決定が速い", "チームを成果へ導く", "困難な目標に挑める"] }
};

const state = {
  index: 0,
  answers: [],
  theme: "basic",
  direction: "forward",
  resultCode: null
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
  toast: document.querySelector("#toast"),
  themeList: document.querySelector("#theme-list"),
  themeDescription: document.querySelector("#theme-description"),
  heroBadgeLeft: document.querySelector("#hero-badge-left"),
  heroBadgeRight: document.querySelector("#hero-badge-right")
};

function showView(name) {
  Object.entries(views).forEach(([key, view]) => {
    view.hidden = key !== name;
    view.classList.remove("view-enter", "view-enter-forward", "view-enter-back");
  });
  const activeView = views[name];
  if (activeView) {
    void activeView.offsetWidth;
    activeView.classList.add("view-enter");
    if (name === "question" || name === "result") {
      activeView.classList.add(state.direction === "back" ? "view-enter-back" : "view-enter-forward");
    }
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

function applyTheme(themeId) {
  if (!themes[themeId]) themeId = "basic";
  state.theme = themeId;
  const theme = themes[themeId];

  document.documentElement.style.setProperty("--pink", theme.accent);
  document.documentElement.style.setProperty("--pink-dark", theme.accentDark);
  document.documentElement.style.setProperty("--pink-soft", theme.soft);
  elements.themeDescription.textContent = theme.description;
  elements.heroBadgeLeft.textContent = theme.badgeLeft;
  elements.heroBadgeRight.textContent = theme.badgeRight;

  elements.themeList.querySelectorAll(".theme-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === themeId));
  });
}

function renderThemeList() {
  elements.themeList.replaceChildren();
  Object.entries(themes).forEach(([themeId, theme]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-button";
    button.dataset.theme = themeId;
    button.textContent = theme.label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => applyTheme(themeId));
    elements.themeList.append(button);
  });
  applyTheme(state.theme);
}

function resetDiagnosis() {
  state.index = 0;
  state.answers = [];
  state.resultCode = null;
  showView("intro");
  applyTheme(state.theme);
  history.replaceState({}, "", location.pathname);
}

function renderQuestion() {
  const questions = themes[state.theme].questions;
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
    button.addEventListener("click", () => answerQuestion(type, button));
    elements.answerList.append(button);
  });
}

function answerQuestion(type, selectedButton) {
  state.answers[state.index] = type;
  const questions = themes[state.theme].questions;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".answer-button").forEach((button) => {
    button.setAttribute("aria-checked", String(button === selectedButton));
  });
  selectedButton.classList.add("is-selected");

  window.setTimeout(() => {
    if (state.index < questions.length - 1) {
      state.direction = "forward";
      state.index += 1;
      renderQuestion();
      showView("question");
    } else {
      showView("loading");
      window.setTimeout(() => showResult(calculateType()), reduceMotion ? 120 : 1050);
    }
  }, reduceMotion ? 40 : 220);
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

const themeSceneLabels = {
  basic: { intro: "このタイプの特徴", trait: "基本傾向" },
  love: { intro: "恋愛スタイル", trait: "恋愛でのポイント" },
  work: { intro: "仕事スタイル", trait: "職場での強み" },
  oshi: { intro: "推し活スタイル", trait: "推し活のポイント" },
  travel: { intro: "旅のスタイル", trait: "旅での強み" },
  friends: { intro: "交流スタイル", trait: "コミュニティでの強み" }
};

const axisSceneLabels = {
  basic: {
    E: "人との交流から気持ちを高めやすい",
    I: "自分の内側で考えを整えやすい",
    S: "具体的な経験を重視しやすい",
    N: "全体像や可能性を重視しやすい",
    T: "論理や公平さを基準にしやすい",
    F: "気持ちや人間関係を基準にしやすい",
    J: "計画や段取りを好む傾向がある",
    P: "状況に合わせて柔軟に動く傾向がある"
  },
  love: {
    E: "気持ちを会話で伝えようとする",
    I: "少し時間を置いて気持ちを整理する",
    S: "具体的な約束や行動を大切にする",
    N: "二人の可能性や未来像を大切にする",
    T: "すれ違いでは理由と解決策を探す",
    F: "すれ違いでは気持ちと安心感を優先する",
    J: "記念日や将来の段取りを整えたい",
    P: "自然な流れや変化を楽しむ"
  },
  work: {
    E: "会話や会議から考えをまとめる",
    I: "事前に整理して静かに意見を出す",
    S: "実例、手順、検証済みの方法を重視する",
    N: "目的、仕組み、新しいアイデアを重視する",
    T: "データと公平な基準で判断する",
    F: "メンバーの気持ちや影響を考えて判断する",
    J: "役割、期限、優先順位を明確にする",
    P: "状況に応じて柔軟に進める"
  },
  oshi: {
    E: "推し活仲間と一緒に盛り上がる",
    I: "推しの時間を静かに楽しむ",
    S: "活動や作品の具体的な変化を楽しむ",
    N: "世界観や展開の可能性を楽しむ",
    T: "推し活の話題を事実と論点で整理する",
    F: "推しや仲間の気持ちを大切にする",
    J: "イベントやグッズを計画的に準備する",
    P: "気分や流れに合わせて推し活を楽しむ"
  },
  travel: {
    E: "現地の人や旅人との交流も楽しむ",
    I: "静かな景色や自分のペースを楽しむ",
    S: "名所、移動時間、実用情報を重視する",
    N: "雰囲気、物語、偶然の発見を重視する",
    T: "効率や条件を比較して行き先を決める",
    F: "同行者の気持ちを優先して行き先を決める",
    J: "行程、宿、移動を事前に整える",
    P: "余白を残して現地で選ぶ"
  },
  friends: {
    E: "多くの人と交流しながら場を盛り上げる",
    I: "少人数との深い会話を好む",
    S: "具体的な出来事や経験を共有する",
    N: "アイデアや背景、可能性を共有する",
    T: "公平なルールや理由を重視する",
    F: "相手の気持ちと居心地を重視する",
    J: "集合時間や役割を明確にする",
    P: "自由に参加できる雰囲気を好む"
  }
};

function getThemeDescription(code) {
  const themeId = state.theme;
  if (themeId === "basic") return types[code].description;
  const labels = axisSceneLabels[themeId];
  const codeLetters = code.split("");
  const pairs = [
    codeLetters[0] === "E" ? "E" : "I",
    codeLetters[1] === "S" ? "S" : "N",
    codeLetters[2] === "T" ? "T" : "F",
    codeLetters[3] === "J" ? "J" : "P"
  ];
  return `${themeSceneLabels[themeId].intro}では、${pairs.map((letter) => labels[letter]).join("。")}。`;
}

function showResult(code) {
  const type = types[code];
  state.resultCode = code;
  document.querySelector("#result-code").textContent = code;
  document.querySelector("#result-title").textContent = type.name;
  document.querySelector("#result-nickname").textContent = type.nickname;
  document.querySelector("#character-emoji").textContent = type.character.emoji;
  document.querySelector("#character-name").textContent = type.character.name;
  document.querySelector("#character-caption").textContent = type.character.caption;
  document.querySelector("#result-description").textContent = getThemeDescription(code);
  document.querySelector("#result-kicker").textContent = `${themes[state.theme].label}診断のあなたのタイプは`;

  const traitList = document.querySelector("#trait-list");
  traitList.replaceChildren();
  const traits = state.theme === "basic"
    ? type.traits
    : [axisSceneLabels[state.theme][code[0] === "E" ? "E" : "I"], axisSceneLabels[state.theme][code[1] === "S" ? "S" : "N"], axisSceneLabels[state.theme][code[2] === "T" ? "T" : "F"]];
  traits.forEach((trait) => {
    const item = document.createElement("li");
    item.textContent = trait;
    traitList.append(item);
  });
  document.querySelector(".result-traits h2").textContent = themeSceneLabels[state.theme].trait;

  const resultUrl = new URL(location.href);
  resultUrl.searchParams.set("type", code);
  resultUrl.searchParams.set("theme", state.theme);
  history.replaceState({}, "", resultUrl);
  showView("result");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function roundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  let line = "";

  Array.from(text).forEach((character) => {
    const candidate = line + character;
    if (context.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = character;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function drawCanvasLines(context, lines, x, y, lineHeight, maxLines = lines.length) {
  lines.slice(0, maxLines).forEach((line, index) => {
    context.fillText(line, x, y + index * lineHeight);
  });
}

async function createResultImageBlob() {
  const code = state.resultCode || document.querySelector("#result-code").textContent;
  const type = types[code];
  if (!type) throw new Error("Invalid result type");

  const theme = themes[state.theme];
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");

  context.fillStyle = "#faf9f6";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.globalAlpha = 0.15;
  context.fillStyle = theme.accent;
  context.beginPath();
  context.arc(915, 180, 280, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(90, 1180, 220, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  context.fillStyle = "#18202f";
  context.font = "900 34px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText("TYPE PALETTE", 72, 94);

  roundRect(context, 72, 138, 936, 1112, 52);
  context.fillStyle = "#ffffff";
  context.shadowColor = "rgba(24, 32, 47, 0.12)";
  context.shadowBlur = 40;
  context.shadowOffsetY = 20;
  context.fill();
  context.shadowColor = "transparent";

  context.textAlign = "center";
  context.fillStyle = "#747987";
  context.font = "700 30px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(`${theme.label}診断のあなたのタイプ`, 540, 228);

  roundRect(context, 368, 268, 344, 116, 34);
  context.fillStyle = "#18202f";
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "900 58px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(code, 540, 348);

  context.fillStyle = "#18202f";
  context.font = "900 56px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(type.name, 540, 466);

  context.fillStyle = theme.accentDark;
  context.font = "800 32px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(type.nickname, 540, 528);

  roundRect(context, 180, 566, 720, 126, 36);
  context.fillStyle = theme.soft;
  context.fill();
  context.textAlign = "left";
  context.fillStyle = theme.accentDark;
  context.font = "900 68px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(type.character.emoji, 220, 650);
  context.fillStyle = "#18202f";
  context.font = "900 30px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(type.character.name, 330, 620);
  context.fillStyle = "#747987";
  context.font = "700 24px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(type.character.caption, 330, 658);

  context.textAlign = "left";
  context.fillStyle = "#747987";
  context.font = "500 30px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  const description = document.querySelector("#result-description").textContent;
  const descriptionLines = wrapCanvasText(context, description, 790).slice(0, 3);
  drawCanvasLines(context, descriptionLines, 145, 736, 48);

  context.fillStyle = "#18202f";
  context.font = "900 32px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText(themeSceneLabels[state.theme].trait, 145, 884);

  const traits = Array.from(document.querySelectorAll("#trait-list li")).map((item) => item.textContent);
  traits.slice(0, 3).forEach((trait, index) => {
    const y = 920 + index * 100;
    context.beginPath();
    context.arc(158, y + 18, 14, 0, Math.PI * 2);
    context.fillStyle = theme.accent;
    context.fill();

    context.fillStyle = "#665e67";
    context.font = "700 28px 'Noto Sans JP', 'Yu Gothic', sans-serif";
    const traitLines = wrapCanvasText(context, trait, 760).slice(0, 2);
    drawCanvasLines(context, traitLines, 190, y + 10, 42);
  });

  context.textAlign = "center";
  context.fillStyle = "#747987";
  context.font = "700 24px 'Noto Sans JP', 'Yu Gothic', sans-serif";
  context.fillText("あなたも診断してみよう", 540, 1190);

  roundRect(context, 72, 1268, 936, 4, 2);
  context.fillStyle = theme.accent;
  context.fill();

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to create result image"));
    }, "image/png", 1);
  });
}

async function downloadResultImage() {
  try {
    const blob = await createResultImageBlob();
    downloadResultBlob(blob);
    showToast("結果画像を保存しました");
  } catch {
    showToast("画像を生成できませんでした");
  }
}

function downloadResultBlob(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const code = state.resultCode || "result";
  link.href = url;
  link.download = `type-palette-${code}.png`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getShareText() {
  const code = document.querySelector("#result-code").textContent;
  const name = document.querySelector("#result-title").textContent;
  const character = types[code].character;
  return `わたしの${themes[state.theme].label}タイプは「${code} - ${name}」でした！キャラクターは「${character.emoji} ${character.name}」です。あなたも診断してみてね。\n${location.href}`;
}

document.querySelector("#start-button").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  state.direction = "forward";
  renderQuestion();
  showView("question");
});

document.querySelector("#back-button").addEventListener("click", () => {
  if (state.index === 0) {
    state.direction = "back";
    showView("intro");
  } else {
    state.direction = "back";
    state.index -= 1;
    renderQuestion();
    showView("question");
  }
});

document.querySelector("#close-button").addEventListener("click", resetDiagnosis);
document.querySelector("#result-close-button").addEventListener("click", resetDiagnosis);
document.querySelector("#restart-button").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  state.resultCode = null;
  state.direction = "forward";
  const restartUrl = new URL(location.href);
  restartUrl.searchParams.delete("type");
  restartUrl.searchParams.delete("theme");
  history.replaceState({}, "", restartUrl);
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

const hero = document.querySelector(".hero");
const heroCard = document.querySelector(".hero-card");

hero.addEventListener("pointermove", (event) => {
  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  heroCard.style.setProperty("--tilt-x", `${y * -7}deg`);
  heroCard.style.setProperty("--tilt-y", `${x * 9}deg`);
});

hero.addEventListener("pointerleave", () => {
  heroCard.style.setProperty("--tilt-x", "0deg");
  heroCard.style.setProperty("--tilt-y", "0deg");
});

document.querySelector("#download-image-button").addEventListener("click", downloadResultImage);

document.querySelector("#share-image-button").addEventListener("click", async () => {
  try {
    const blob = await createResultImageBlob();
    const code = state.resultCode || "result";
    const file = new File([blob], `type-palette-${code}.png`, { type: "image/png" });
    const shareData = {
      title: `${themes[state.theme].label}タイプ診断`,
      text: getShareText(),
      files: [file]
    };

    if (navigator.share && navigator.canShare && navigator.canShare({ files: shareData.files })) {
      await navigator.share(shareData);
    } else {
      downloadResultBlob(blob);
      showToast("このブラウザでは画像シェアできません。画像を保存しました");
    }
  } catch (error) {
    if (error.name !== "AbortError") showToast("画像をシェアできませんでした");
  }
});

renderThemeList();

const urlParams = new URL(location.href).searchParams;
const urlTheme = urlParams.get("theme");
const urlCode = urlParams.get("type");
if (urlTheme && themes[urlTheme]) {
  applyTheme(urlTheme);
}
if (urlCode && types[urlCode]) {
  showResult(urlCode);
} else {
  showView("intro");
}
