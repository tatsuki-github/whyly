import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 48 Batch 3 Social Studies problems.
 */
export const LIBRARY_BATCH3_SOCIAL_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  // 1. soc_j1_map_scale_contours
  sample_soc_j1_map_scale_contours_kb: {
    problemText:
      '地形図の地図記号で、「卍（まんじ）」と「丸のない『文』」は、それぞれ何を表しますか？',
    hintText: '仏教の施設と、義務教育で通う学校の2つを思い浮かべよう！',
    answerPath: {
      steps: ['卍は仏教のお寺を表す', '丸のない「文」は小学校・中学校を表す'],
      finalAnswerTex: '\\text{寺院・小中学校}',
    },
  },
  sample_soc_j1_map_scale_contours_core: {
    problemText:
      '縮尺 $\\frac{1}{25000}$ の地形図で、等高線のうち細い「主曲線」と太い「計曲線」はそれぞれ何 m ごとに引かれていますか？',
    hintText: '計曲線は主曲線5本分ごとに入るよ。まずは主曲線の間隔から考えよう！',
    answerPath: {
      steps: ['1/25000 図の主曲線は 10 m ごと', '計曲線はその5本分で 50 m ごと'],
      finalAnswerTex: '\\text{10m・50m}',
    },
  },
  sample_soc_j1_map_scale_contours_ta: {
    problemText:
      '縮尺 $\\frac{1}{50000}$ の地形図上で、港から灯台までが $4\\text{cm}$ でした。実際の距離は何 km ですか？',
    hintText: 'この縮尺では 1 cm が 500 m あたり。m で出してから 1000 で割ろう！',
    answerPath: {
      steps: ['$1\\text{cm} = 500\\text{m}$', '$4 \\times 500 = 2000\\text{m} = 2\\text{km}$'],
      finalAnswerTex: '2\\text{km}',
    },
  },

  // 2. soc_j1_world_religions_life
  sample_soc_j1_world_religions_life_kb: {
    problemText:
      '釈迦（シャカ）を開祖とし、インドで生まれて東アジアや東南アジアへ広く伝わった三大宗教の1つは何ですか？',
    hintText: 'お経や仏像、お寺と深いつながりがある宗教だよ！',
    answerPath: {
      steps: ['釈迦を開祖としアジア東部・東南部に広まったのは仏教'],
      finalAnswerTex: '\\text{仏教}',
    },
  },
  sample_soc_j1_world_religions_life_core: {
    problemText:
      '寒帯の永久凍土の上に建てられる伝統的な家で、床を地面から高く離す主な理由は何ですか？',
    hintText: '家の暖房の熱が下の地面に伝わると、どんな困ったことが起きるかな？',
    answerPath: {
      steps: [
        '生活の熱が地面へ伝わって永久凍土がとけるのを防ぐため',
        '地盤がゆるんで家が傾くのを防げる',
      ],
      finalAnswerTex: '\\text{永久凍土がとけて家が傾くのを防ぐため}',
    },
  },
  sample_soc_j1_world_religions_life_ta: {
    problemText:
      'インドで多くの人に信仰され、牛を神聖視して牛肉を食べないことが多い宗教（三大宗教以外の民族宗教）は何ですか？',
    hintText: 'ガンジス川での沐浴とも結びつく、カタカナ6文字の宗教だよ！',
    answerPath: {
      steps: ['インドの生活や食文化と深く結びつく民族宗教はヒンドゥー教'],
      finalAnswerTex: '\\text{ヒンドゥー教}',
    },
  },

  // 3. soc_j1_ancient_civilizations
  sample_soc_j1_ancient_civilizations_kb: {
    problemText:
      '四大文明のうち、ナイル川の流域で栄え、象形文字やピラミッド、太陽暦を生んだ文明は何ですか？',
    hintText: 'アフリカ北東部の大河のほとりで発展した有名な文明だよ！',
    answerPath: {
      steps: ['ナイル川流域・象形文字・ピラミッド・太陽暦はエジプト文明'],
      finalAnswerTex: '\\text{エジプト文明}',
    },
  },
  sample_soc_j1_ancient_civilizations_core: {
    problemText:
      '古代エジプトの太陽暦やメソポタミアの太陰暦が発達した共通の理由を、農業と結びつけて答えなさい。',
    hintText: '季節の移り変わりや川の増水を正確に知ることは、何の作業に必要かな？',
    answerPath: {
      steps: ['定期的な川の増水や種まき・収穫などの農作業の時期を正確に知るため'],
      finalAnswerTex: '\\text{増水や農作業の時期を正確に知るため}',
    },
  },
  sample_soc_j1_ancient_civilizations_ta: {
    problemText:
      '古代ローマで、王を置かずに貴族や平民が参加する元老院・民会などによって運営された政治の仕組みを何といいますか？',
    hintText: '王政のあとに始まった、漢字3文字の政治形態だよ！',
    answerPath: {
      steps: ['王を置かず市民・元老院の合意で政治を行う仕組みは共和政'],
      finalAnswerTex: '\\text{共和政}',
    },
  },

  // 4. soc_j1_nara_heian_culture
  sample_soc_j1_nara_heian_culture_kb: {
    problemText:
      '奈良時代にまとめられた現存する日本最古の和歌集で、防人（さきもり）の歌なども収められている書物は何ですか？',
    hintText: '天皇から庶民まで約4500首がおさめられた漢字3文字の書物だよ！',
    answerPath: {
      steps: ['現存日本最古の和歌集は万葉集'],
      finalAnswerTex: '\\text{万葉集}',
    },
  },
  sample_soc_j1_nara_heian_culture_core: {
    problemText:
      '平安時代の国風文化で、随筆『枕草子』を書いた人物と、長編物語『源氏物語』を書いた人物を順に答えなさい。',
    hintText: '宮廷の女性作家2人。「枕」の方が清、「源氏」の方が紫から始まるよ！',
    answerPath: {
      steps: ['『枕草子』は清少納言', '『源氏物語』は紫式部'],
      finalAnswerTex: '\\text{清少納言・紫式部}',
    },
  },
  sample_soc_j1_nara_heian_culture_ta: {
    problemText:
      '平安時代後期に浄土信仰が広まる中で、藤原頼通が京都の宇治に建てた阿弥陀堂を何といいますか？',
    hintText: '10円硬貨の表側にも描かれている有名な建物だよ！',
    answerPath: {
      steps: ['藤原頼通が宇治に建てた浄土信仰の象徴は平等院鳳凰堂'],
      finalAnswerTex: '\\text{平等院鳳凰堂}',
    },
  },

  // 5. soc_j1_muromachi_trade_culture
  sample_soc_j1_muromachi_trade_culture_kb: {
    problemText: '室町時代に、朝鮮半島や明の沿岸を荒らした海賊集団を何といいますか？',
    hintText: '足利義満が割り符を使って見分けようとした海賊だよ。漢字2文字！',
    answerPath: {
      steps: ['東アジアの沿岸を荒らした海賊集団は倭寇'],
      finalAnswerTex: '\\text{倭寇}',
    },
  },
  sample_soc_j1_muromachi_trade_culture_core: {
    problemText:
      '室町時代の1467年に京都で始まり、幕府の力が衰えて戦国時代（下克上）へ入るきっかけとなった戦乱を何といいますか？',
    hintText: '「人の世むなしい（1467）」で有名な4文字の戦乱だよ！',
    answerPath: {
      steps: ['1467年に細川氏・山名氏の対立から京都を戦場としたのは応仁の乱'],
      finalAnswerTex: '\\text{応仁の乱}',
    },
  },
  sample_soc_j1_muromachi_trade_culture_ta: {
    problemText:
      '室町時代の北山文化のころ、観阿弥・世阿弥の親子によって大成された伝統芸能は何ですか？',
    hintText: 'お面を付けて舞う、現在のユネスコ無形文化遺産にも登録されている芸能だよ！',
    answerPath: {
      steps: ['観阿弥・世阿弥が大成した室町時代の舞台芸能は能（能楽）'],
      finalAnswerTex: '\\text{能（能楽）}',
    },
  },

  // 6. soc_j2_kyushu_chugoku_kinki
  sample_soc_j2_kyushu_chugoku_kinki_kb: {
    problemText:
      '九州地方で、空港や高速道路の近くに半導体（IC）工場が多く集まっていることから呼ばれる名前は何ですか？',
    hintText: 'アメリカの「シリコンバレー」にちなんだカタカナの呼び名だよ！',
    answerPath: {
      steps: ['IC工場が集まる九州の別称はシリコンアイランド'],
      finalAnswerTex: '\\text{シリコンアイランド}',
    },
  },
  sample_soc_j2_kyushu_chugoku_kinki_core: {
    problemText:
      '瀬戸内地方の岡山県や香川県などで、古くから「ため池」が多く作られた主な理由は何ですか？',
    hintText: '北と南の2つの山地に挟まれたことで、年間降水量がどうなりやすいかな？',
    answerPath: {
      steps: [
        '中国山地と四国山地に季節風がさえぎられる',
        '一年を通して雨が少なく水を蓄える必要があるため',
      ],
      finalAnswerTex: '\\text{山地に挟まれ一年を通して雨が少ないから}',
    },
  },
  sample_soc_j2_kyushu_chugoku_kinki_ta: {
    problemText:
      '阪神工業地帯などの臨海部で発達した、海外から原料を輸入して国内で製品にし、輸出する工業のやり方を何といいますか？',
    hintText: '原料を「加工」して「貿易」で売り買いする漢字4文字だよ！',
    answerPath: {
      steps: ['原料を輸入し製品に加工して輸出する方式を加工貿易という'],
      finalAnswerTex: '\\text{加工貿易}',
    },
  },

  // 7. soc_j2_chubu_kanto_tohoku_hokkaido
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_kb: {
    problemText:
      '北海道東部の「根釧台地」で、冷涼な気候と霧の多さを背景に稲作ではなく盛んに行われている農業は何ですか？',
    hintText: '牛を育てて牛乳やバターなどを生産する漢字2文字の産業だよ！',
    answerPath: {
      steps: ['霧が多く冷涼で稲作に不向きな根釧台地では酪農が盛ん'],
      finalAnswerTex: '\\text{酪農}',
    },
  },
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_core: {
    problemText:
      '東北地方の太平洋側に夏に吹き、稲の冷害を引き起こす冷たく湿った北東の風を何といいますか？',
    hintText: 'オホーツク海高気圧から吹く、ひらがな3文字の風だよ！',
    answerPath: {
      steps: ['東北太平洋側に夏に吹き冷害を招く冷湿な北東風はやませ'],
      finalAnswerTex: '\\text{やませ}',
    },
  },
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_ta: {
    problemText:
      '東京に政治・経済・情報・文化の機能が過度に集まり、通勤ラッシュや災害時のリスクなどが課題となっている現象を何といいますか？',
    hintText: '「東京〇〇集中」の真ん中に漢字2文字が入るよ！',
    answerPath: {
      steps: ['都市機能が東京だけに過度に集まる現象を東京一極集中という'],
      finalAnswerTex: '\\text{東京一極集中}',
    },
  },

  // 8. soc_j2_edo_reforms_culture
  sample_soc_j2_edo_reforms_culture_kb: {
    problemText:
      '天保の改革（1841年〜）で、株仲間の解散や「人返しの法」などを進めた老中は誰ですか？',
    hintText: '漢字4文字の名前で、最初は「水」から始まるよ！',
    answerPath: {
      steps: ['天保の改革を主導した老中は水野忠邦'],
      finalAnswerTex: '\\text{水野忠邦}',
    },
  },
  sample_soc_j2_edo_reforms_culture_core: {
    problemText:
      '享保の改革と寛政の改革の間に、株仲間を奨励して商業の税で幕府の財政を立て直そうとした老中は誰ですか？',
    hintText: 'のちの松平定信が方針を覆した、漢字4文字の政治家だよ！',
    answerPath: {
      steps: ['株仲間の奨励や蝦夷地の調査など商業重視の政治を進めたのは田沼意次'],
      finalAnswerTex: '\\text{田沼意次}',
    },
  },
  sample_soc_j2_edo_reforms_culture_ta: {
    problemText:
      '杉田玄白・前野良沢らがオランダの医学書を苦心して翻訳し、1774年に出版した書物は何ですか？',
    hintText: '人間の体のつくりを解き明かした漢字4文字の翻訳書だよ！',
    answerPath: {
      steps: ['杉田玄白らが『ターヘル・アナトミア』を訳して出版したのは解体新書'],
      finalAnswerTex: '\\text{解体新書}',
    },
  },

  // 9. soc_j2_industrial_revolutions
  sample_soc_j2_industrial_revolutions_kb: {
    problemText:
      '1789年のフランス革命で、自由・平等や国民主権、所有権の尊重などをうたった宣言を何といいますか？',
    hintText: '基本的人権の土台になった、国名＋「人権宣言」だよ！',
    answerPath: {
      steps: ['1789年に国民議会が採択したのはフランス人権宣言'],
      finalAnswerTex: '\\text{フランス人権宣言}',
    },
  },
  sample_soc_j2_industrial_revolutions_core: {
    problemText:
      '1840年にイギリスが清に対して起こした、アヘンの密貿易取り締まりをきっかけとする戦争は何ですか？',
    hintText: '敗れた清が南京条約で香港島をゆずり渡すことになった戦争だよ！',
    answerPath: {
      steps: ['1840〜42年にイギリスが清に仕掛けた戦争はアヘン戦争'],
      finalAnswerTex: '\\text{アヘン戦争}',
    },
  },
  sample_soc_j2_industrial_revolutions_ta: {
    problemText:
      '1853年にアメリカの東インド艦隊を率いて浦賀に来航し、日本に開国を求めた人物は誰ですか？',
    hintText: '「黒船」4隻を率いた提督で、カタカナ3文字だよ！',
    answerPath: {
      steps: ['1853年に浦賀へ来航したアメリカの提督はペリー'],
      finalAnswerTex: '\\text{ペリー}',
    },
  },

  // 10. soc_j2_treaty_revision_economy
  sample_soc_j2_treaty_revision_economy_kb: {
    problemText:
      '1894年の日英通商航海条約により、日本が初めて領事裁判権の撤廃を達成した相手国はどこですか？',
    hintText: '条約の名前の2文字目の漢字を見るとすぐ分かるよ！',
    answerPath: {
      steps: ['1894年に陸奥宗光が日英通商航海条約を結んだ相手国はイギリス'],
      finalAnswerTex: '\\text{イギリス}',
    },
  },
  sample_soc_j2_treaty_revision_economy_core: {
    problemText:
      '明治時代に、政府が育てた官営工場の払い下げなどを受けて多角経営へ広がった三井・三菱・住友などの大企業集団を何といいますか？',
    hintText: '戦後のGHQによる経済民主化で解体された漢字2文字の集団だよ！',
    answerPath: {
      steps: ['銀行や鉱山・商社などを傘下に持つ大企業集団は財閥'],
      finalAnswerTex: '\\text{財閥}',
    },
  },
  sample_soc_j2_treaty_revision_economy_ta: {
    problemText:
      '不平等条約で「領事裁判権」が認められていたため、日本で罪を犯した外国人はどこの法律で裁かれましたか？',
    hintText: '日本ではなく、その罪を犯した相手側の国のルールで裁かれたよ。',
    answerPath: {
      steps: ['領事裁判権の下では、日本の裁判所や法律ではなくその外国人の本国の法律で裁かれた'],
      finalAnswerTex: '\\text{その外国人の本国の法律}',
    },
  },

  // 11. soc_j3_ww1_depression
  sample_soc_j3_ww1_depression_kb: {
    problemText:
      '第一次世界大戦後、アメリカ大統領ウィルソンの提案をもとに1920年に発足した国際平和機関は何ですか？',
    hintText: '戦後の「国際連合」の前身となった漢字4文字の機関だよ！',
    answerPath: {
      steps: ['1920年に発足した戦間期の国際平和機関は国際連盟'],
      finalAnswerTex: '\\text{国際連盟}',
    },
  },
  sample_soc_j3_ww1_depression_core: {
    problemText:
      '1929年の世界恐慌のあと、ドイツでナチスを率いて独裁体制を築き、再軍備と侵略を進めた指導者は誰ですか？',
    hintText: '1933年に首相に就任した、カタカナ4文字の指導者だよ！',
    answerPath: {
      steps: ['ナチスを率いてドイツで独裁体制を敷いたのはヒトラー'],
      finalAnswerTex: '\\text{ヒトラー}',
    },
  },
  sample_soc_j3_ww1_depression_ta: {
    problemText:
      '第一次世界大戦中、ヨーロッパ諸国が戦場になったことで日本が「大戦景気」を迎えた理由を簡潔に答えなさい。',
    hintText: 'アジアへのヨーロッパ製品の輸出が減った結果、日本に何が集中したかな？',
    answerPath: {
      steps: ['欧州からの輸出が減り、アジア向けや軍需品で日本製品への注文が集中したため'],
      finalAnswerTex: '\\text{日本製品への輸出注文が集中したから}',
    },
  },

  // 12. soc_j3_cold_war_modern_japan
  sample_soc_j3_cold_war_modern_japan_kb: {
    problemText:
      '1956年に日本とソ連が国交を回復するために結んだ宣言と、同年12月に実現した国際機関への加盟は何ですか？',
    hintText: '鳩山一郎首相のときに結んだ宣言と、ニューヨークに本部がある国際機関だよ！',
    answerPath: {
      steps: ['1956年10月に日ソ共同宣言に調印', '同年12月に国際連合への加盟が承認された'],
      finalAnswerTex: '\\text{日ソ共同宣言・国際連合加盟}',
    },
  },
  sample_soc_j3_cold_war_modern_japan_core: {
    problemText:
      '高度経済成長期の急速な工業化の中で発生した、水俣病・新潟水俣病・イタイイタイ病・四日市ぜんそくをまとめて何といいますか？',
    hintText: '4つの代表的な病気をまとめた「〇〇公害病」だよ！',
    answerPath: {
      steps: ['これら4つの公害による深刻な健康被害をまとめて四大公害病という'],
      finalAnswerTex: '\\text{四大公害病}',
    },
  },
  sample_soc_j3_cold_war_modern_japan_ta: {
    problemText:
      '1989年12月にアメリカのブッシュ大統領とソ連のゴルバチョフ書記長が冷戦の終結を宣言した会談は何といいますか？',
    hintText: '地中海の島国の名前がついた「〇〇会談」だよ！',
    answerPath: {
      steps: ['1989年12月に冷戦終結が宣言されたのはマルタ会談'],
      finalAnswerTex: '\\text{マルタ会談}',
    },
  },

  // 13. soc_j3_elections_parties
  sample_soc_j3_elections_parties_kb: {
    problemText:
      '日本の選挙の4原則は「普通選挙」「直接選挙」「秘密選挙」と、あともう1つ（1人1票の価値を等しくする原則）は何ですか？',
    hintText: 'だれでも等しく1票を持つという意味の漢字2文字＋「選挙」だよ！',
    answerPath: {
      steps: ['1人1票で価値が同じになる原則は平等選挙'],
      finalAnswerTex: '\\text{平等選挙}',
    },
  },
  sample_soc_j3_elections_parties_core: {
    problemText:
      '選挙で政策や考え方の近い人々が集まった組織どうしが議席を争い、中心となって政治を運営する仕組みを何といいますか？',
    hintText: '「〇〇政治」の〇〇に漢字2文字の組織種別が入るよ！',
    answerPath: {
      steps: ['政党が政策を掲げて議席を争い政権を担う仕組みを政党政治という'],
      finalAnswerTex: '\\text{政党政治}',
    },
  },
  sample_soc_j3_elections_parties_ta: {
    problemText:
      '比例代表選挙のドント式で、定数が $3$ 議席あり、X党 $100$ 票・Y党 $60$ 票・Z党 $30$ 票を得ました。各党は何議席になりますか？',
    hintText: '各党を 1 と 2 で割って、大きい順に3つだけ拾おう！',
    answerPath: {
      steps: [
        '÷1：X=100, Y=60, Z=30',
        '÷2：X=50, Y=30, Z=15',
        '上位3つ：1位 X(100)、2位 Y(60)、3位 X(50) で X党2・Y党1・Z党0',
      ],
      finalAnswerTex: '\\text{X党2・Y党1・Z党0}',
    },
  },

  // 14. soc_j3_taxes_fiscal_policy
  sample_soc_j3_taxes_fiscal_policy_kb: {
    problemText:
      '日本の社会保障制度の4つの柱のうち、健康保険や年金のようにみんなでお金を出し合って病気や老後に備える仕組みを何といいますか？',
    hintText: '生活保護は「公的扶助」。助け合いの保険制度の方を思い出そう！',
    answerPath: {
      steps: ['保険料を出し合ってリスクに備える柱は社会保険'],
      finalAnswerTex: '\\text{社会保険}',
    },
  },
  sample_soc_j3_taxes_fiscal_policy_core: {
    problemText:
      '税金を納めて収入の差を縮め、社会保障や公共サービスを通じて国民の暮らしの格差を和らげる財政の働きを何といいますか？',
    hintText: '集めた所得を社会全体で「もう一度分け直す」という意味の漢字5文字だよ！',
    answerPath: {
      steps: ['税制と社会保障で格差を縮小する働きを所得再分配という'],
      finalAnswerTex: '\\text{所得再分配}',
    },
  },
  sample_soc_j3_taxes_fiscal_policy_ta: {
    problemText:
      '国の税収だけで支出をまかなえないときに、国がお金を借りるために発行する債券を何といいますか？',
    hintText: '「国」の「債」券なのでそのまま漢字2文字だよ！',
    answerPath: {
      steps: ['国が不足財源を補うために発行する債券は国債（公債）'],
      finalAnswerTex: '\\text{国債}',
    },
  },

  // 15. soc_j3_labor_consumer_rights
  sample_soc_j3_labor_consumer_rights_kb: {
    problemText:
      '労働時間の原則（1日8時間・週40時間）や最低限守るべき労働条件を定めた、労働三法の1つは何ですか？',
    hintText: '働く条件の「基準」を定めた法律だよ！',
    answerPath: {
      steps: ['労働条件の最低基準を定める法律は労働基準法'],
      finalAnswerTex: '\\text{労働基準法}',
    },
  },
  sample_soc_j3_labor_consumer_rights_core: {
    problemText:
      '株式会社で、決算の承認や取締役の選任などの重要事項を決定する最高意思決定機関は何ですか？',
    hintText: '株を持っている人たち（株主）が集まって開く会議だよ！',
    answerPath: {
      steps: ['株式会社の最高意思決定機関は株主総会'],
      finalAnswerTex: '\\text{株主総会}',
    },
  },
  sample_soc_j3_labor_consumer_rights_ta: {
    problemText:
      'うそや誤解を招く不当な勧誘で消費者が不利な契約を結んでしまったとき、契約を取り消せるように定めた法律は何ですか？',
    hintText: '商品の欠陥はPL法。契約そのもののトラブルを扱う法律だよ！',
    answerPath: {
      steps: ['不当な勧誘による不利な契約の取り消しなどを定めるのは消費者契約法'],
      finalAnswerTex: '\\text{消費者契約法}',
    },
  },

  // 16. soc_j3_international_un_sdgs
  sample_soc_j3_international_un_sdgs_kb: {
    problemText:
      '国際連合の総会での表決では、人口や経済規模にかかわらず加盟国1か国につき何票ずつの投票権を持っていますか？',
    hintText: '主権平等の原則にもとづき、大国も小国も同じ数だよ！',
    answerPath: {
      steps: ['国連総会は主権平等の原則により全加盟国が1票ずつ持つ'],
      finalAnswerTex: '1\\text{票}',
    },
  },
  sample_soc_j3_international_un_sdgs_core: {
    problemText:
      '政府や国際機関ではなく、市民が自発的に参加して貧困・教育・環境問題に取り組む「非政府組織」の略称は何ですか？',
    hintText: 'Non-Governmental Organization の頭文字3文字だよ！',
    answerPath: {
      steps: ['非政府組織の略称はNGO'],
      finalAnswerTex: '\\text{NGO}',
    },
  },
  sample_soc_j3_international_un_sdgs_ta: {
    problemText:
      '2015年の国連サミットで採択され、2030年までに「誰一人取り残さない」社会の実現を目指す17の国際目標を何といいますか？',
    hintText: '「持続可能な開発目標」の英語の略称アルファベット4文字だよ！',
    answerPath: {
      steps: ['2015年に採択された2030年までの17の国際目標はSDGs（持続可能な開発目標）'],
      finalAnswerTex: '\\text{SDGs}',
    },
  },
};
