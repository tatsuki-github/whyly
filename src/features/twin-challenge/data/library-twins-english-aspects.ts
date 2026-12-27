import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 34 English aspect problems.
 */
export const LIBRARY_ENGLISH_ASPECTS_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  sample_eng_j1_be_vs_do_kb: {
    problemText: '次の文を疑問文に直しなさい。\nThey are teachers.',
    hintText: 'be動詞があるので do は使わず、どの語を先頭へ出すか確認しよう！',
    answerPath: {
      steps: ['are を主語 They の前に移動'],
      finalAnswerTex: '\\text{Are they teachers?}',
    },
  },
  sample_eng_j1_be_vs_do_ta: {
    problemText: '次の誤った英文を正しく直しなさい。\nHe is likes music.',
    hintText: 'be動詞と一般動詞が同居しているので、動作・気持ちの動詞だけ残そう！',
    answerPath: {
      steps: ['不要な is を取る'],
      finalAnswerTex: '\\text{He likes music.}',
    },
  },
  sample_eng_j1_third_singular_kb: {
    problemText: '次の文を疑問文に直しなさい。\nShe plays the piano.',
    hintText: '先頭に Does を出したら、後ろの動詞はどう戻すかな？',
    answerPath: {
      steps: ['Does ＋ 主語 ＋ 原形'],
      finalAnswerTex: '\\text{Does she play the piano?}',
    },
  },
  sample_eng_j1_third_singular_ta: {
    problemText: '次の（　）に合う形を選びなさい。\nTom and Ken ( like / likes ) math.',
    hintText: '主語を1語の代名詞に直すと複数（they）になるよ！',
    answerPath: { steps: ['主語は2人組の複数なので原形'], finalAnswerTex: '\\text{like}' },
  },
  sample_eng_j1_progressive_kb: {
    problemText:
      '次の文を「今泳いでいます」という意味の現在進行形に直しなさい。\nHe swims in the pool.',
    hintText: 'be動詞＋ing のセット。swim は末尾の子音字を重ねよう！',
    answerPath: {
      steps: ['is ＋ swimming'],
      finalAnswerTex: '\\text{He is swimming in the pool.}',
    },
  },
  sample_eng_j1_progressive_ta: {
    problemText:
      '次のうち自然な現在進行形はどちら？\n(A) He is liking dogs.　(B) He is making lunch.',
    hintText: '途中で「はいストップ！」と止められる動作動詞を選ぼう！',
    answerPath: { steps: ['make は動作動詞、like は状態動詞'], finalAnswerTex: '\\text{(B)}' },
  },
  sample_eng_j1_past_tense_kb: {
    problemText: '次の文を疑問文に直しなさい。\nShe ate an apple.',
    hintText: 'Did を先頭に出して、不規則動詞 ate を原形に戻そう！',
    answerPath: { steps: ['Did ＋ she ＋ eat'], finalAnswerTex: '\\text{Did she eat an apple?}' },
  },
  sample_eng_j1_past_tense_ta: {
    problemText: '次の文を否定文に直しなさい。\nHe was tired yesterday.',
    hintText: 'was は be動詞なので、didn’t ではなく後ろに not を置くだけだよ！',
    answerPath: {
      steps: ['was の後ろに not'],
      finalAnswerTex: '\\text{He was not (wasn’t) tired yesterday.}',
    },
  },
  sample_eng_j2_future_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nWe are going ( visit / to visit ) Nara.',
    hintText: 'going の直後に欠かせない1語と原形のセットを選ぼう！',
    answerPath: { steps: ['be going to ＋ 原形'], finalAnswerTex: '\\text{to visit}' },
  },
  sample_eng_j2_future_ta: {
    problemText:
      '重い荷物を見た瞬間に「持つよ！」と申し出るとき、will と be going to のどちらが自然？',
    hintText: '前から予定していたことではなく、今その場の即決だよ！',
    answerPath: { steps: ['その場の申し出は will'], finalAnswerTex: '\\text{will}' },
  },
  sample_eng_j2_infinitive_kb: {
    problemText: '次の to study は何用法？\nI got up early to study English.',
    hintText: '「英語を勉強するために」と目的を説明しているよ！',
    answerPath: { steps: ['動詞の目的を説明＝副詞的用法'], finalAnswerTex: '\\text{副詞的用法}' },
  },
  sample_eng_j2_infinitive_ta: {
    problemText: '「何か温かい食べ物」を英語の語順に並べ替えなさい（hot, something, to eat）。',
    hintText: '中心の名詞 → 短い1語の形容詞 → 長い to 不定詞の順だよ！',
    answerPath: {
      steps: ['something ＋ hot ＋ to eat'],
      finalAnswerTex: '\\text{something hot to eat}',
    },
  },
  sample_eng_j2_gerund_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nShe is good at ( sing / singing ).',
    hintText: '直前の at は前置詞だから、動詞を名詞化（ing）しよう！',
    answerPath: { steps: ['前置詞 at の後ろは動名詞'], finalAnswerTex: '\\text{singing}' },
  },
  sample_eng_j2_gerund_ta: {
    problemText: '「話すのをやめた」は stop talking と stop to talk のどちらですか？',
    hintText: '今していた動作を中断するなら動名詞、これからの目的なら to 不定詞だよ！',
    answerPath: { steps: ['動作の中断は動名詞'], finalAnswerTex: '\\text{stop talking}' },
  },
  sample_eng_j2_comparison_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nThis pen is as ( long / longer ) as that one.',
    hintText: 'as と as の間には「差のない元の形」を入れよう！',
    answerPath: { steps: ['同等比較は原級'], finalAnswerTex: '\\text{long}' },
  },
  sample_eng_j2_comparison_ta: {
    problemText: '次の（　）に in か of を入れなさい。\nShe is the tallest (   ) my class.',
    hintText: '後ろの my class は単数の「枠・組織」かな、それとも数・all かな？',
    answerPath: { steps: ['単数の組織・場所は in'], finalAnswerTex: '\\text{in}' },
  },
  sample_eng_j3_passive_kb: {
    problemText: '次の（　）に適切な be動詞を入れなさい。\nThese books (   ) written in 2020.',
    hintText: '主語が複数（books）で、時は過去（2020）だよ！',
    answerPath: { steps: ['複数かつ過去＝were'], finalAnswerTex: '\\text{were}' },
  },
  sample_eng_j3_passive_ta: {
    problemText: '「英語は世界中で話されています」を正しい英文にしなさい（speak を使う）。',
    hintText: '英語は「話される側」だから be動詞＋過去分詞を忘れずに！',
    answerPath: {
      steps: ['English is spoken all over the world.（または around the world）'],
      finalAnswerTex: '\\text{English is spoken all over the world. (around the world も可)}',
    },
  },
  sample_eng_j3_present_perfect_kb: {
    problemText: '次の（　）に since か for を入れなさい。\nHe has studied English (   ) 2022.',
    hintText: '2022 は期間の長さではなく「始まった時点」だよ！',
    answerPath: { steps: ['開始時点の前は since'], finalAnswerTex: '\\text{since}' },
  },
  sample_eng_j3_present_perfect_ta: {
    problemText: '次の文を自然に直しなさい。\nShe has bought a bike last Sunday.',
    hintText: 'last Sunday は過去の一点なので、現在完了からどの時制へ直すかな？',
    answerPath: {
      steps: ['過去形へ直す'],
      finalAnswerTex: '\\text{She bought a bike last Sunday.}',
    },
  },
  sample_eng_j3_participle_kb: {
    problemText:
      '「日本語で書かれたメール」で正しい方を選びなさい。\nan email ( writing / written ) in Japanese',
    hintText: 'メールは自分で書く側かな、書かれる側かな？',
    answerPath: { steps: ['受動関係なので過去分詞'], finalAnswerTex: '\\text{written}' },
  },
  sample_eng_j3_participle_ta: {
    problemText:
      '「走っている少女」と「公園で走っている少女」で、1語と2語以上はそれぞれ名詞の前・後ろのどちら？',
    hintText: '短い1語は直前、長くなったら名詞の後ろへ逃がすよ！',
    answerPath: {
      steps: ['1語は前、2語以上は後ろ'],
      finalAnswerTex: '\\text{1語は前・2語以上は後ろ}',
    },
  },
  sample_eng_j3_relative_pronoun_kb: {
    problemText: '次の（　）に who か which を入れなさい。\nThe woman (   ) works here is my aunt.',
    hintText: '直前の先行詞 The woman は「人」かな、「人以外」かな？',
    answerPath: { steps: ['先行詞が人なので who'], finalAnswerTex: '\\text{who}' },
  },
  sample_eng_j3_relative_pronoun_ta: {
    problemText: '次の文の意味を日本語にしなさい。\nThe cake she made was delicious.',
    hintText: '名詞 cake と主語 she の間に省略された語を補って後ろから訳そう！',
    answerPath: {
      steps: ['(彼女が作った)ケーキ'],
      finalAnswerTex: '\\text{彼女が作ったケーキはおいしかった。}',
    },
  },
  sample_eng_j1_pronouns_plural_kb: {
    problemText: '次の名詞を複数形に直しなさい。\nbus / baby',
    hintText: '-s 語尾は +es、子音字+y は y を i に変えて +es だよ！',
    answerPath: {
      steps: ['bus → buses', 'baby → babies'],
      finalAnswerTex: '\\text{buses / babies}',
    },
  },
  sample_eng_j1_pronouns_plural_ta: {
    problemText: '次の（　）に your か yours を入れなさい。\nIs this pen (   )?',
    hintText: '空欄の後ろに名詞がないから、「あなたのもの」1語で済む形を選ぼう！',
    answerPath: { steps: ['単独で使う所有代名詞 yours'], finalAnswerTex: '\\text{yours}' },
  },
  sample_eng_j1_wh_questions_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nHow many ( pen / pens ) are there?',
    hintText: 'How many の直後はいつも複数形にするルールだよ！',
    answerPath: { steps: ['複数形 pens'], finalAnswerTex: '\\text{pens}' },
  },
  sample_eng_j1_wh_questions_ta: {
    problemText:
      '「誰がこの窓を割ったのですか？」を正しい方から選びなさい。\n(A) Who did break this window?　(B) Who broke this window?',
    hintText: 'Who 自体が主語のときは do / did を出さずにそのままの語順にするよ！',
    answerPath: { steps: ['Who が主語のため (B)'], finalAnswerTex: '\\text{(B)}' },
  },
  sample_eng_j2_modals_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nHe can ( speaks / speak ) French.',
    hintText: '助動詞 can の直後は、主語が He でも原形にするよ！',
    answerPath: { steps: ['助動詞の後は原形'], finalAnswerTex: '\\text{speak}' },
  },
  sample_eng_j2_modals_ta: {
    problemText:
      '「彼女は昨日早く起きなければならなかった」の空欄を埋めなさい。\nShe (   ) get up early yesterday.',
    hintText: 'must に過去形はないから、have to の過去形を使おう！',
    answerPath: { steps: ['過去義務＝had to'], finalAnswerTex: '\\text{had to}' },
  },
  sample_eng_j2_conjunctions_kb: {
    problemText:
      '「私は明日晴れると思います」の接続詞を入れなさい。\nI think (   ) it will be sunny tomorrow.',
    hintText: '「〜ということを」で後ろの文をまとめる1語だよ！',
    answerPath: { steps: ['目的語節を導く that'], finalAnswerTex: '\\text{that}' },
  },
  sample_eng_j2_conjunctions_ta: {
    problemText: '次の英文を正しく直しなさい。\nBecause it rained, so we stayed home.',
    hintText: '文2つに対して接続詞は1つだけにするルールだよ！',
    answerPath: {
      steps: ['Because か so のどちらか一方を削る（We stayed home because it rained. の語順も可）'],
      finalAnswerTex:
        '\\text{It rained, so we stayed home. (Because it rained, we stayed home. も可)}',
    },
  },
  sample_eng_j3_indirect_questions_kb: {
    problemText: '次の2文をつないで間接疑問文にしなさい。\nI don’t know + Where is my bag?',
    hintText: 'where の後ろを「主語＋be動詞」の語順に戻そう！',
    answerPath: {
      steps: ['where my bag is'],
      finalAnswerTex: '\\text{I don’t know where my bag is.}',
    },
  },
  sample_eng_j3_indirect_questions_ta: {
    problemText: '次の2文をつないで間接疑問文にしなさい。\nTell me + When did he arrive?',
    hintText: 'did を消したら、arrive に過去形の印（-d）を返して並べるよ！',
    answerPath: { steps: ['when he arrived'], finalAnswerTex: '\\text{Tell me when he arrived.}' },
  },
};
