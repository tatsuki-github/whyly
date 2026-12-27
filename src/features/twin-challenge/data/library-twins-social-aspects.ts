import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 34 Social Studies aspect problems.
 */
export const LIBRARY_SOCIAL_ASPECTS_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  sample_soc_j1_timezone_kb: {
    problemText:
      '東経 $135^\\circ$ の日本と、東経 $120^\\circ$ の北京（中国）の時差は何時間ですか？',
    hintText: 'どちらも東経なので、経度の「差」を $15^\\circ$ で割ろう！',
    answerPath: {
      steps: ['$135 - 120 = 15^\\circ$、$15 \\div 15 = 1$'],
      finalAnswerTex: '1\\text{時間}',
    },
  },
  sample_soc_j1_timezone_ta: {
    problemText:
      '東経 $135^\\circ$ と西経 $45^\\circ$ の経度差を出し、時差が何時間になるか求めなさい。',
    hintText: '0°をはさんで東と西なので、経度を足し算してから $15^\\circ$ で割ろう！',
    answerPath: {
      steps: ['$135 + 45 = 180^\\circ$、$180 \\div 15 = 12$'],
      finalAnswerTex: '12\\text{時間}',
    },
  },
  sample_soc_j1_climate_kb: {
    problemText:
      '気温の折れ線が「7〜8月が最高で山型（∩）」の雨温図は北半球と南半球のどちらですか？',
    hintText: '日本と同じように夏が 7〜8 月に来る方だよ！',
    answerPath: { steps: ['7〜8月が夏の北半球'], finalAnswerTex: '\\text{北半球}' },
  },
  sample_soc_j1_climate_ta: {
    problemText: '「夏に高温乾燥・冬に温暖多雨」の雨温図が示す気候帯の名前は何ですか？',
    hintText: 'イタリアなど地中海沿岸に見られる、オリーブ・ぶどうで有名な気候だよ！',
    answerPath: { steps: ['地中海性気候'], finalAnswerTex: '\\text{地中海性気候}' },
  },
  sample_soc_j1_ancient_japan_kb: {
    problemText: '中大兄皇子らが 645 年に始めた、公地公民を目指す政治改革を何といいますか？',
    hintText: '日本初の元号「大化」にちなんだ名前だよ！',
    answerPath: { steps: ['大化の改新'], finalAnswerTex: '\\text{大化の改新}' },
  },
  sample_soc_j1_ancient_japan_ta: {
    problemText:
      '国風文化のころ、日本語の音をそのまま書き表すために発達した日本独自の文字は何ですか？',
    hintText: '漢字をもとにして作られた、枕草子や源氏物語にも使われた文字だよ！',
    answerPath: { steps: ['かな文字（ひらがな・カタカナ）'], finalAnswerTex: '\\text{かな文字}' },
  },
  sample_soc_j1_kamakura_muromachi_kb: {
    problemText:
      '鎌倉時代、御家人が将軍の「御恩」のお返しとして戦いや京都の警備を務めることを何といいますか？',
    hintText: '「御恩と〇〇」のペアの後半だよ！',
    answerPath: { steps: ['奉公'], finalAnswerTex: '\\text{奉公}' },
  },
  sample_soc_j1_kamakura_muromachi_ta: {
    problemText: '鎌倉幕府が御家人を借金から救うために出した、借金帳消しの法令を何といいますか？',
    hintText: '1297年の「永仁の〇〇令」だよ！',
    answerPath: { steps: ['永仁の徳政令'], finalAnswerTex: '\\text{永仁の徳政令}' },
  },
  sample_soc_j2_japan_regions_kb: {
    problemText: '夏に太平洋側から日本列島へ向かって吹く湿った季節風の方角はどちらですか？',
    hintText: '冬が北西なら、夏はその反対方向だよ！',
    answerPath: { steps: ['南東の季節風'], finalAnswerTex: '\\text{南東}' },
  },
  sample_soc_j2_japan_regions_ta: {
    problemText: '瀬戸内地方で「冬」の季節風をさえぎる北側の山地は何ですか？',
    hintText: '広島・岡山・鳥取・島根の間を東西に走る山地だよ！',
    answerPath: { steps: ['中国山地'], finalAnswerTex: '\\text{中国山地}' },
  },
  sample_soc_j2_sengoku_edo_kb: {
    problemText: '豊臣秀吉が農民から武器を取り上げて一揆を防いだ政策を何といいますか？',
    hintText: '「兵農分離」を進めた漢字 2 文字の政策だよ！',
    answerPath: { steps: ['刀狩'], finalAnswerTex: '\\text{刀狩}' },
  },
  sample_soc_j2_sengoku_edo_ta: {
    problemText: '参勤交代で全国の街道が整った結果、道沿いに栄えた休憩・宿泊の町を何といいますか？',
    hintText: '「宿」が付く 3 文字の言葉だよ！',
    answerPath: { steps: ['宿場町'], finalAnswerTex: '\\text{宿場町}' },
  },
  sample_soc_j2_meiji_restoration_kb: {
    problemText: '地租改正で、土地の持ち主が納める税の「基準」と「割合（当初）」は？',
    hintText: '収穫量ではなく土地の価格の何%だったかな？',
    answerPath: { steps: ['地価の3%（1877年に2.5%）'], finalAnswerTex: '\\text{地価の3\\%}' },
  },
  sample_soc_j2_meiji_restoration_ta: {
    problemText: '1871年に藩を廃止して全国に府県を置いた改革を何といいますか？',
    hintText: '版籍奉還（1869年）の2年後に断行された4文字の改革だよ！',
    answerPath: { steps: ['廃藩置県'], finalAnswerTex: '\\text{廃藩置県}' },
  },
  sample_soc_j2_modern_wars_kb: {
    problemText:
      '1895年の下関条約のあと、ロシア・ドイツ・フランスが遼東半島を清に返すよう要求した出来事は？',
    hintText: '3つの国が口を出してきた「三国〇〇」だよ！',
    answerPath: { steps: ['三国干渉'], finalAnswerTex: '\\text{三国干渉}' },
  },
  sample_soc_j2_modern_wars_ta: {
    problemText: '1925年の普通選挙法で、新しく選挙権が認められたのは何歳以上の人ですか？',
    hintText: '女性にはまだ認められていない、当時の年齢だよ！',
    answerPath: { steps: ['満25歳以上の男子'], finalAnswerTex: '\\text{満25歳以上の男性}' },
  },
  sample_soc_j3_showa_postwar_kb: {
    problemText:
      '戦後の労働民主化で整えられた「労働組合法・労働関係調整法・労働基準法」をまとめて何といいますか？',
    hintText: '3つ合わせて「労働〇〇」だよ！',
    answerPath: { steps: ['労働三法'], finalAnswerTex: '\\text{労働三法}' },
  },
  sample_soc_j3_showa_postwar_ta: {
    problemText: '日本国憲法が実際に施行された「5月3日」は何という祝日ですか？',
    hintText: '11月3日の文化の日（公布）に対して、施行の日だよ！',
    answerPath: { steps: ['憲法記念日'], finalAnswerTex: '\\text{憲法記念日}' },
  },
  sample_soc_j3_constitution_kb: {
    problemText: '日本国憲法で「天皇」はどのように位置づけられていますか？',
    hintText: '「日本国の〇〇」と1条に書かれているよ！',
    answerPath: {
      steps: ['日本国および日本国民統合の象徴'],
      finalAnswerTex: '\\text{象徴（象徴天皇）}',
    },
  },
  sample_soc_j3_constitution_ta: {
    problemText: '「表現の自由」や「職業選択の自由」は自由権と社会権のどちらに含まれますか？',
    hintText: '国の干渉を排除して自由に活動できる方だよ！',
    answerPath: { steps: ['自由権'], finalAnswerTex: '\\text{自由権}' },
  },
  sample_soc_j3_three_powers_kb: {
    problemText:
      '衆議院が法律案で参議院と異なる決定をして再可決するには、出席議員の何分のいくつ以上の賛成が必要？',
    hintText: '過半数よりずっと重い、3を分母にする割合だよ！',
    answerPath: { steps: ['出席議員の 3 分の 2 以上'], finalAnswerTex: '\\frac{2}{3}\\text{以上}' },
  },
  sample_soc_j3_three_powers_ta: {
    problemText:
      '衆議院で「内閣不信任決議」が可決されたとき、内閣が10日以内に選ぶべき2つの道は何ですか？',
    hintText: '全員で辞めるか、国民に選挙で問い直すかだよ！',
    answerPath: {
      steps: ['総辞職 または 衆議院の解散'],
      finalAnswerTex: '\\text{総辞職か衆議院解散}',
    },
  },
  sample_soc_j3_market_economy_kb: {
    problemText: '市場で売れ残りが出て「供給 ＞ 需要」になったとき、価格はどう動きやすいですか？',
    hintText: '在庫を減らすためにお店は値段をどうするかな？',
    answerPath: { steps: ['下がりやすくなる'], finalAnswerTex: '\\text{下がりやすくなる}' },
  },
  sample_soc_j3_market_economy_ta: {
    problemText:
      'テレビで紹介されて人気が急上昇（需要増）した商品の「均衡価格」と「取引量」はどう動きますか？',
    hintText: '不作（供給減）とは違って、たくさん売れて値段も上がるよ！',
    answerPath: { steps: ['価格上昇・取引量増加'], finalAnswerTex: '\\text{価格上昇・取引量増加}' },
  },
  sample_soc_j1_world_regions_kb: {
    problemText:
      'アフリカや中南米で、輸出用の特定の商品作物を大規模に育てる大農園を何といいますか？',
    hintText: 'モノカルチャー経済とセットで出てくるカタカナ語だよ！',
    answerPath: { steps: ['プランテーション'], finalAnswerTex: '\\text{プランテーション}' },
  },
  sample_soc_j1_world_regions_ta: {
    problemText: 'EU の多くの加盟国で使われている共通通貨の名前は何ですか？',
    hintText: '両替の手間をなくすための通貨だよ！',
    answerPath: { steps: ['ユーロ'], finalAnswerTex: '\\text{ユーロ}' },
  },
  sample_soc_j1_jomon_yayoi_kofun_kb: {
    problemText: '縄文時代に人々が暮らした、地面を掘り下げて柱と屋根を建てた住居を何といいますか？',
    hintText: '「〇〇住居」の漢字2文字だよ！',
    answerPath: { steps: ['竪穴住居'], finalAnswerTex: '\\text{竪穴住居}' },
  },
  sample_soc_j1_jomon_yayoi_kofun_ta: {
    problemText: '古墳時代に各地の有力豪族をまとめて近畿地方を中心に広がった政権を何といいますか？',
    hintText: '大王（のちの天皇）を中心とするカタカナ＋漢字の政権名だよ！',
    answerPath: { steps: ['ヤマト政権'], finalAnswerTex: '\\text{ヤマト政権}' },
  },
  sample_soc_j2_japanese_industry_kb: {
    problemText: '京浜・中京・阪神と並び、鉄鋼や化学が盛んな九州北部の工業地域は何ですか？',
    hintText: '八幡製鉄所が生まれた北九州市周辺の工業地域だよ！',
    answerPath: { steps: ['北九州工業地域'], finalAnswerTex: '\\text{北九州工業地域}' },
  },
  sample_soc_j2_japanese_industry_ta: {
    problemText:
      '「若者が流出して高齢者ばかり増え、病院や交通網が維持しにくい」課題は何といいますか？',
    hintText: '過密の反対の漢字2文字だよ！',
    answerPath: { steps: ['過疎問題（過疎化）'], finalAnswerTex: '\\text{過疎問題}' },
  },
  sample_soc_j2_popular_rights_kb: {
    problemText: '1945年の選挙法改正で、初めて参政権が認められたのはどんな人々ですか？',
    hintText: 'それまでは男性のみに限られていたよ！',
    answerPath: { steps: ['女性（満20歳以上の男女普通選挙）'], finalAnswerTex: '\\text{女性}' },
  },
  sample_soc_j2_popular_rights_ta: {
    problemText: '日本国憲法と大日本帝国憲法のうち、「国民主権」を採用しているのはどちらですか？',
    hintText: '戦後（1946年公布・1947年施行）の憲法だよ！',
    answerPath: { steps: ['日本国憲法'], finalAnswerTex: '\\text{日本国憲法}' },
  },
  sample_soc_j3_finance_local_gov_kb: {
    problemText: '日本銀行の3つの役割は「発券銀行」「政府の銀行」と、あともう1つは何ですか？',
    hintText: '民間の銀行にお金を貸したり預かったりする役割だよ！',
    answerPath: { steps: ['銀行の銀行'], finalAnswerTex: '\\text{銀行の銀行}' },
  },
  sample_soc_j3_finance_local_gov_ta: {
    problemText:
      '住民が新しい「条例」の制定や改廃を直接請求するとき、有権者の何分の 1 以上の署名が必要ですか？',
    hintText: '解散・解職（1/3、有権者40万人超は緩和規定あり）よりずっと低いハードルだよ！',
    answerPath: { steps: ['50 分の 1 以上'], finalAnswerTex: '\\frac{1}{50}\\text{以上}' },
  },
};
