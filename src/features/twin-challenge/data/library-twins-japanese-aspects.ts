import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 34 Japanese aspect problems.
 */
export const LIBRARY_JAPANESE_ASPECTS_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  sample_jpn_j1_sentence_structure_kb: {
    problemText: '次の文の主語と述語を文節で答えなさい。\n「赤いりんごを妹が食べた。」',
    hintText: 'まず文末の述語を見つけて、「誰が？」と問いかけてみよう！',
    answerPath: {
      steps: ['述語：食べた。', '主語：妹が'],
      finalAnswerTex: '\\text{主語：妹が／述語：食べた。}',
    },
  },
  sample_jpn_j1_sentence_structure_ta: {
    problemText: '「静かに降る雪を見た。」で、「静かに」が修飾している文節はどれですか？',
    hintText: '「静かに雪」と「静かに降る」のどちらが自然な日本語か試そう！',
    answerPath: { steps: ['用言「降る」を修飾'], finalAnswerTex: '\\text{降る}' },
  },
  sample_jpn_j1_parts_of_speech_kb: {
    problemText: '「犬が走る。」の「が」は自立語と付属語のどちらですか？',
    hintText: 'それ 1 語だけで文節を作って意味が通じるか試そう！',
    answerPath: { steps: ['単独で文節を作れない付属語'], finalAnswerTex: '\\text{付属語}' },
  },
  sample_jpn_j1_parts_of_speech_ta: {
    problemText: '「きれいだ」は形容詞と形容動詞のどちらですか？',
    hintText: '途中の「い」に惑わされず、言い切り（終止形）の最後1文字を見よう！',
    answerPath: { steps: ['言い切りが「だ」＝形容動詞'], finalAnswerTex: '\\text{形容動詞}' },
  },
  sample_jpn_j1_fiction_reading_kb: {
    problemText:
      '小説で心情が直接書かれていないとき、根拠にする3要素のうち「空や天気の描き方」を何といいますか？',
    hintText: '「〇情描写」または「〇〇描写」の漢字2文字だよ！',
    answerPath: { steps: ['情景描写'], finalAnswerTex: '\\text{情景描写}' },
  },
  sample_jpn_j1_fiction_reading_ta: {
    problemText:
      '「気持ちの変化」の記述で、変化前・変化後ともう1つ間に必ず入れるべき要素は何ですか？',
    hintText: 'なぜ気持ちが変わったのかを説明する「出来事」だよ！',
    answerPath: { steps: ['変化のきっかけ（契機）'], finalAnswerTex: '\\text{変化のきっかけ}' },
  },
  sample_jpn_j1_expository_main_idea_kb: {
    problemText: '「一般論のあとに筆者の本音や反対の意見が出てきやすい」接続語を1つ挙げなさい。',
    hintText: '逆接の代表的な接続語だよ！',
    answerPath: { steps: ['しかし（だが・けれども・ところが）'], finalAnswerTex: '\\text{しかし}' },
  },
  sample_jpn_j1_expository_main_idea_ta: {
    problemText: '指示語の内容を見つけたあと、正しいか検証するために一番確実な確認法は？',
    hintText: '抜き出した言葉を元の文に戻してみるよ！',
    answerPath: {
      steps: ['指示語の位置に代入して意味が自然か確認'],
      finalAnswerTex: '\\text{代入して意味を確認する}',
    },
  },
  sample_jpn_j2_conjugation_kb: {
    problemText: '動詞「書く」と「食べる」は、それぞれ五段・上一段・下一段のどれですか？',
    hintText: '後ろに「〜ない」を付けて、直前の音がア・イ・エのどれか見よう！',
    answerPath: {
      steps: ['書かない＝五段', '食べない＝下一段'],
      finalAnswerTex: '\\text{書く＝五段／食べる＝下一段}',
    },
  },
  sample_jpn_j2_conjugation_ta: {
    problemText: '「起きる」は五段活用と上一段活用のどちらですか？',
    hintText: '「〜ない」を付けてみよう（「おきない」の段は？）。',
    answerPath: { steps: ['起きない（イ段）＝上一段活用'], finalAnswerTex: '\\text{上一段活用}' },
  },
  sample_jpn_j2_keigo_kb: {
    problemText:
      '「私がうかがう」と「先生がいらっしゃる」は、それぞれ尊敬語・謙譲語のどちらですか？',
    hintText: 'それぞれの動作の「主語（自分か相手か）」を見よう！',
    answerPath: {
      steps: ['うかがう（自分）＝謙譲語', 'いらっしゃる（先生）＝尊敬語'],
      finalAnswerTex: '\\text{うかがう＝謙譲／いらっしゃる＝尊敬}',
    },
  },
  sample_jpn_j2_keigo_ta: {
    problemText: '二重敬語「おっしゃられる」を正しい 1 重の敬語に直しなさい。',
    hintText: 'おっしゃら＋「れる」の「れる」を外して、終止形（おっしゃる）に戻そう！',
    answerPath: { steps: ['おっしゃる'], finalAnswerTex: '\\text{おっしゃる}' },
  },
  sample_jpn_j2_argument_structure_kb: {
    problemText:
      '論説文で「たとえば」の直後に続きやすいのは、具体例と抽象的なまとめのどちらですか？',
    hintText: 'イメージしやすい個別のエピソードが入る方だよ！',
    answerPath: { steps: ['具体例'], finalAnswerTex: '\\text{具体例}' },
  },
  sample_jpn_j2_argument_structure_ta: {
    problemText:
      '論説文で「たしかに〇〇だ。しかし…」という構造のとき、筆者の本当の主張は「たしかに」と「しかし」のどちらの後ろ？',
    hintText: '反対意見はいったん認めるための踏み台だよ！',
    answerPath: { steps: ['「しかし」の後ろ'], finalAnswerTex: '\\text{「しかし」の後ろ}' },
  },
  sample_jpn_j2_kobun_basics_kb: {
    problemText: '歴史的仮名遣いの「いふ」「かふ（買う）」を現代仮名遣いに直しなさい。',
    hintText: '語頭以外の「ふ」をワ行の「う」に変えよう！',
    answerPath: { steps: ['いう・かう'], finalAnswerTex: '\\text{いう・かう}' },
  },
  sample_jpn_j2_kobun_basics_ta: {
    problemText:
      '古文で「Aが〜して、〜した。」のように「て」でつながる前後では、主語は同じになりやすいですか、変わりやすいですか？',
    hintText: '「ば・を・に」とは反対の性質だよ！',
    answerPath: { steps: ['同じ主語になりやすい'], finalAnswerTex: '\\text{同じになりやすい}' },
  },
  sample_jpn_j3_kanji_idioms_kb: {
    problemText:
      '二字熟語「高低」は「類義（似た意味）」と「対義（反対の意味）」のどちらの構成ですか？',
    hintText: '「高い」と「低い」の関係を見てみよう！',
    answerPath: { steps: ['対義（反対の意味）'], finalAnswerTex: '\\text{対義}' },
  },
  sample_jpn_j3_kanji_idioms_ta: {
    problemText:
      '二字熟語「作文」は、「修飾＋被修飾」と「下から上に返る（目的語＋動詞）」のどちらですか？',
    hintText: '訓読みで「文を〇〇」と下から上に返るか試そう！',
    answerPath: {
      steps: ['「文を作る」＝下から上に返る構造'],
      finalAnswerTex: '\\text{下から上に返る構造}',
    },
  },
  sample_jpn_j3_kanbun_kb: {
    problemText: '漢文で「A レ B レ C」と連続してレ点がついているとき、どの順番で読みますか？',
    hintText: 'レ点を飛ばして一番下まで行ってから、1字ずつ上に駆け上がるよ！',
    answerPath: { steps: ['C → B → A'], finalAnswerTex: '\\text{C} \\to \\text{B} \\to \\text{A}' },
  },
  sample_jpn_j3_kanbun_ta: {
    problemText:
      '漢文の返り点で、一二点（大きい返り）とレ点（小さい返り）ではどちらを先に処理しますか？',
    hintText: '計算で「小かっこ」から先に解くのと同じだよ！',
    answerPath: { steps: ['レ点を先に処理する'], finalAnswerTex: '\\text{レ点}' },
  },
  sample_jpn_j3_essay_writing_kb: {
    problemText: '意見文で、説得力を高めるために「理由」のすぐあとに添えるとよいものは何ですか？',
    hintText: '自分の体験やデータなどの分かりやすい実例だよ！',
    answerPath: { steps: ['具体例（根拠・体験談）'], finalAnswerTex: '\\text{具体例}' },
  },
  sample_jpn_j3_essay_writing_ta: {
    problemText:
      '記述問題の字数制限（「40字以内」など）を数えるとき、句読点（、。）は 1 字に含めますか？',
    hintText: '原稿用紙のマス目でどう扱うか思い出そう！',
    answerPath: { steps: ['1字に含めて数える'], finalAnswerTex: '\\text{含める}' },
  },
  sample_jpn_j3_poetry_kb: {
    problemText: '「5-7-5-7-7」の 31 音からなり、原則として季語が不要な詩の形は何ですか？',
    hintText: '俳句（17音）より長い方だよ！',
    answerPath: { steps: ['短歌'], finalAnswerTex: '\\text{短歌}' },
  },
  sample_jpn_j3_poetry_ta: {
    problemText: '「うつくしいな、あの夕焼けは。」で使われている表現技法は何ですか？',
    hintText: '本来の語順と順番をひっくり返しているよ！',
    answerPath: { steps: ['倒置法'], finalAnswerTex: '\\text{倒置法}' },
  },
  sample_jpn_j1_word_origin_kb: {
    problemText: '「電子レンジ」は、外来語と混種語のどちらに分類されますか？',
    hintText: '「電子」は漢語、「レンジ」は外来語だよ！',
    answerPath: { steps: ['漢語＋外来語＝混種語'], finalAnswerTex: '\\text{混種語}' },
  },
  sample_jpn_j1_word_origin_ta: {
    problemText:
      'ニュース見出しや公文書で、簡潔で引き締まった印象を与えたいときに多く使われる語種は？',
    hintText: '音読みの漢字2字などで作る語種だよ！',
    answerPath: { steps: ['漢語'], finalAnswerTex: '\\text{漢語}' },
  },
  sample_jpn_j1_adverb_modifiers_kb: {
    problemText:
      '「たぶん明日は晴れるだろう」の「たぶん」は、状態・程度・陳述のうちどの副詞ですか？',
    hintText: '文末の推量「だろう」と呼応しているよ！',
    answerPath: { steps: ['陳述の副詞（呼応の副詞）'], finalAnswerTex: '\\text{陳述の副詞}' },
  },
  sample_jpn_j1_adverb_modifiers_ta: {
    problemText: '「小さな」と「小さい」のうち、連体詞に分類されるのはどちらですか？',
    hintText: '活用がなく名詞の前にしか置けない方を選ぼう！',
    answerPath: { steps: ['活用のない「小さな」'], finalAnswerTex: '\\text{小さな}' },
  },
  sample_jpn_j2_particles_aux_kb: {
    problemText: '「学校へ行く。」の「へ」は、格助詞と接続助詞のどちらですか？',
    hintText: '直前が名詞「学校」で、行き先の関係を示しているよ！',
    answerPath: { steps: ['格助詞'], finalAnswerTex: '\\text{格助詞}' },
  },
  sample_jpn_j2_particles_aux_ta: {
    problemText: '「明日は宿題が【ない】。」の「ない」は、形容詞と助動詞のどちらですか？',
    hintText: '「ぬ」に言い換えられるか（「×宿題がぬ」）試してみよう！',
    answerPath: { steps: ['存在しない意味・置換不可＝形容詞'], finalAnswerTex: '\\text{形容詞}' },
  },
  sample_jpn_j2_conjugation_forms_kb: {
    problemText: '「書くと」と「書くとき」で、名詞「とき」を修飾する「書く」は何活用形ですか？',
    hintText: '直後に体言（名詞）が続いているよ！',
    answerPath: { steps: ['連体形'], finalAnswerTex: '\\text{連体形}' },
  },
  sample_jpn_j2_conjugation_forms_ta: {
    problemText: '「読もう」の「読も」は何という活用形ですか？',
    hintText: '意志の助動詞「う」に続くオ段の形だよ！',
    answerPath: { steps: ['未然形'], finalAnswerTex: '\\text{未然形}' },
  },
  sample_jpn_j3_classics_works_kb: {
    problemText: '「ゆく河の流れは絶えずして」で始まる、鴨長明による鎌倉時代の随筆は何ですか？',
    hintText: '日本三大随筆のうち、枕草子と徒然草のあいだの作品だよ！',
    answerPath: { steps: ['方丈記'], finalAnswerTex: '\\text{方丈記}' },
  },
  sample_jpn_j3_classics_works_ta: {
    problemText: '『平家物語』で、どんなに栄えた者も必ず衰えることを表す四字熟語は何ですか？',
    hintText: '「盛者〇〇」の後半2文字だよ！',
    answerPath: { steps: ['盛者必衰'], finalAnswerTex: '\\text{盛者必衰}' },
  },
};
