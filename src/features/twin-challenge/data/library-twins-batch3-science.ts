import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 48 Batch 3 Science problems.
 */
export const LIBRARY_BATCH3_SCIENCE_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  // 1. sci_j1_microscope_flowers
  sample_sci_j1_microscope_flowers_kb: {
    problemText:
      '顕微鏡の倍率を低倍率から高倍率に変えたとき、見える範囲（視野）と明るさはそれぞれどう変化しますか？',
    hintText: '虫めがねで一点を大きく拡大するとき、周りが見える広さと入る光の量を比べよう！',
    answerPath: {
      steps: ['拡大すると見える範囲は狭まり、入る光が減るため暗くなる'],
      finalAnswerTex: '\\text{視野は狭く、暗くなる}',
    },
  },
  sample_sci_j1_microscope_flowers_core: {
    problemText:
      '葉脈が平行脈で、根がひげ根の植物（トウモロコシなど）の茎の断面では、維管束はどのように並んでいますか？',
    hintText: '双子葉類の「輪の並び」とは逆で、単子葉類の特徴を思い出そう！',
    answerPath: {
      steps: ['単子葉類の茎では維管束がばらばらに散らばっている'],
      finalAnswerTex: '\\text{ばらばらに散らばっている}',
    },
  },
  sample_sci_j1_microscope_flowers_ta: {
    problemText: 'エンドウやサクラで、受粉したあとに「胚珠」と「子房」はそれぞれ何に変化しますか？',
    hintText: '中に入っている粒と、それを包んでいる外側の袋に分けて考えよう！',
    answerPath: {
      steps: ['胚珠が種子に、子房が果実に変化する'],
      finalAnswerTex: '\\text{胚珠：種子／子房：果実}',
    },
  },

  // 2. sci_j1_solutions_crystallization
  sample_sci_j1_solutions_crystallization_kb: {
    problemText:
      '水 $150$ g に砂糖 $50$ g をすべて溶かした水溶液の質量パーセント濃度は何 % ですか？',
    hintText: '分母は水だけでなく、砂糖も足した「水溶液全体の重さ」にしよう！',
    answerPath: {
      steps: ['全体は $150 + 50 = 200$ g', '$\\frac{50}{200} \\times 100 = 25$ %'],
      finalAnswerTex: '25\\%',
    },
  },
  sample_sci_j1_solutions_crystallization_core: {
    problemText:
      '温度による溶解度の変化がとても小さい塩化ナトリウム（食塩）の結晶をたくさん取り出すのに適しているのは、冷却法と蒸発法のどちらですか？',
    hintText: '冷やしても溶ける量がほぼ変わらないなら、溶媒の水を減らす方法を考えよう！',
    answerPath: {
      steps: ['溶解度の温度変化が小さいため水を蒸発させる方が効率的'],
      finalAnswerTex: '\\text{蒸発法（水を蒸発させる）}',
    },
  },
  sample_sci_j1_solutions_crystallization_ta: {
    problemText:
      '$60^{\\circ}\\text{C}$ で水 $100$ g に $110$ g、$20^{\\circ}\\text{C}$ で $30$ g 溶ける物質を、水 $50$ g に $40$ g 溶かして $20^{\\circ}\\text{C}$ まで冷やすと、何 g の結晶が出ますか？',
    hintText: '水 $50$ g は半分なので上限も $1/2$ 倍にして、実際に溶かした量 $40$ g から引こう！',
    answerPath: {
      steps: [
        '水 $50$ g の上限は $60^{\\circ}\\text{C}$ で $55$ g（$40$ g は全部溶ける）、$20^{\\circ}\\text{C}$ で $15$ g',
        '析出量は $40 - 15 = 25$ g',
      ],
      finalAnswerTex: '25\\text{ g}',
    },
  },

  // 3. sci_j1_lenses_images
  sample_sci_j1_lenses_images_kb: {
    problemText:
      '焦点距離 $15$ cm の凸レンズで、物体をレンズから $30$ cm の位置に置いたとき、実像はレンズの反対側でレンズから何 cm の位置にできますか？',
    hintText: '$30$ cm はちょうど焦点距離の $2$ 倍（$2f$）の位置だよ！',
    answerPath: {
      steps: ['物体が $2f$ の位置なら、同じ大きさの実像が反対側の $2f$ にできる'],
      finalAnswerTex: '30\\text{ cm}',
    },
  },
  sample_sci_j1_lenses_images_core: {
    problemText:
      '焦点距離 $10$ cm の凸レンズの、レンズから $25$ cm（$2f$ より外側）に物体を置いたとき、スクリーンに映る実像の大きさは物体と比べてどうなりますか？',
    hintText: '$2f$ のときが同じ大きさ。それよりさらに遠くへ離したらどうなるかな？',
    answerPath: {
      steps: ['$2f$ より外側に置くと、実像は物体より小さくなる'],
      finalAnswerTex: '\\text{物体より小さくなる}',
    },
  },
  sample_sci_j1_lenses_images_ta: {
    problemText:
      '焦点距離 $10$ cm の凸レンズで物体を $20$ cm の位置から $15$ cm（焦点と $2f$ の間）まで近づけたとき、実像の大きさはどう変わりますか？',
    hintText: '物体が焦点へ近づいていくと、スクリーンは遠ざかり像のサイズはどうなるかな？',
    answerPath: {
      steps: ['物体を $2f$ から焦点側へ近づけると実像は大きくなる'],
      finalAnswerTex: '\\text{大きくなる}',
    },
  },

  // 4. sci_j1_volcanoes_rocks
  sample_sci_j1_volcanoes_rocks_kb: {
    problemText:
      'マグマが地下深くでゆっくり冷えて固まった「深成岩」に見られる、ほぼ同じ大きさの結晶が組み合わさった組織を何といいますか？',
    hintText: '粒の大きさが「等しい」ことをそのまま表す漢字4文字だよ！',
    answerPath: {
      steps: ['深成岩はゆっくり冷えて同じ大きさの結晶が組み合わさる等粒状組織'],
      finalAnswerTex: '\\text{等粒状組織}',
    },
  },
  sample_sci_j1_volcanoes_rocks_core: {
    problemText:
      'マグマの粘り気が弱く、黒っぽい玄武岩質マグマが流れ出してできる火山は、傾斜がゆるやかで噴火はおだやか・爆発的のどちらですか？',
    hintText: 'サラサラでガスが抜けやすいと、爆発しにくくなるよ！',
    answerPath: {
      steps: ['粘り気が弱くガスが抜けやすいため、噴火はおだやかになりやすい'],
      finalAnswerTex: '\\text{おだやか}',
    },
  },
  sample_sci_j1_volcanoes_rocks_ta: {
    problemText:
      '同じ「白っぽい（無色鉱物が多い）」岩石でも、地表付近で急に冷えた火山岩は流紋岩と花こう岩のどちらですか？',
    hintText: '「流・安・玄」が火山岩、「花・せん緑・はんれい」が深成岩だよ！',
    answerPath: {
      steps: ['白っぽい火山岩は流紋岩（花こう岩は深成岩）'],
      finalAnswerTex: '\\text{流紋岩}',
    },
  },

  // 5. sci_j1_vertebrates_invertebrates
  sample_sci_j1_vertebrates_invertebrates_kb: {
    problemText: '両生類（カエルなど）は、子の時期と親（成体）の時期で呼吸器官がどう変化しますか？',
    hintText: 'オタマジャクシは水中で魚のように呼吸し、大人になると陸へ上がるよ！',
    answerPath: {
      steps: ['子の時期はえら呼吸、親になると肺と皮膚で呼吸する'],
      finalAnswerTex: '\\text{えらから肺・皮膚へ}',
    },
  },
  sample_sci_j1_vertebrates_invertebrates_core: {
    problemText:
      'バッタやエビのように、外骨格をもち体やあしに「節」がある無脊椎動物をまとめて何といいますか？',
    hintText: '「節のある足」を漢字2文字にして「動物」を付けよう！',
    answerPath: {
      steps: ['体やあしに節があり外骨格をもつ無脊椎動物は節足動物'],
      finalAnswerTex: '\\text{節足動物}',
    },
  },
  sample_sci_j1_vertebrates_invertebrates_ta: {
    problemText:
      '昆虫類はあしが $6$ 本で体が頭・胸・腹の $3$ つに分かれています。クモはあしが $8$ 本ですが、昆虫類とそれ以外の節足動物のどちらに分類されますか？',
    hintText: 'あしの本数が $6$ 本でなく、体も頭胸部と腹部の $2$ つに分かれているよ！',
    answerPath: {
      steps: ['あしが8本で体の区分も異なるため、クモは昆虫以外の節足動物'],
      finalAnswerTex: '\\text{それ以外の節足動物}',
    },
  },

  // 6. sci_j2_oxidation_reduction
  sample_sci_j2_oxidation_reduction_kb: {
    problemText: '金属の酸化物から酸素がうばわれ、もとの金属にもどる化学変化を何といいますか？',
    hintText: '酸化の逆で、「もとへ還（かえ）る」という漢字を使うよ！',
    answerPath: {
      steps: ['酸化物から酸素がうばわれる化学変化を還元という'],
      finalAnswerTex: '\\text{還元}',
    },
  },
  sample_sci_j2_oxidation_reduction_core: {
    problemText: '酸化銅と炭素の反応で、「酸化された物質」は酸化銅と炭素のどちらですか？',
    hintText: '反応の前後で、新しく酸素を受け取った側の物質を見つけよう！',
    answerPath: {
      steps: ['酸素を受け取って二酸化炭素になったのは炭素'],
      finalAnswerTex: '\\text{炭素}',
    },
  },
  sample_sci_j2_oxidation_reduction_ta: {
    problemText:
      '鉄粉・活性炭・食塩水を使った「使い捨てカイロ」が温かくなるのは、発熱反応と吸熱反応のどちらを利用していますか？',
    hintText: 'まわりの温度が上がるということは、熱が外へ出てきているよ！',
    answerPath: {
      steps: ['鉄が酸化するときに熱を放出する発熱反応を利用'],
      finalAnswerTex: '\\text{発熱反応}',
    },
  },

  // 7. sci_j2_blood_excretion
  sample_sci_j2_blood_excretion_kb: {
    problemText:
      '血液の成分のうち、体内に侵入した細菌などの異物をとらえて体を守るはたらきがあるのはどれですか？',
    hintText: '赤い血球は酸素運び、もう1つの「白い」名前をもつ血球が警備役だよ！',
    answerPath: {
      steps: ['病原体などの異物をとらえて分解するのは白血球'],
      finalAnswerTex: '\\text{白血球}',
    },
  },
  sample_sci_j2_blood_excretion_core: {
    problemText:
      'じん臓へ入る血管と、じん臓から出る血管を比べると、尿素が多く含まれているのはどちらですか？',
    hintText: 'じん臓はフィルターとして尿素をこし出すので、通ったあとはきれいになるよ！',
    answerPath: {
      steps: ['ろ過されて尿素が取り除かれる前の血管の方が尿素が多い'],
      finalAnswerTex: '\\text{じん臓へ入る血管}',
    },
  },
  sample_sci_j2_blood_excretion_ta: {
    problemText:
      '「心臓へもどる血管」である静脈のうち、酸素をたっぷり含んだ動脈血が流れている血管の名前は何ですか？',
    hintText: '肺で酸素を受け取った直後に、心臓へ戻る血管だよ！',
    answerPath: {
      steps: ['肺から心臓へ戻る肺静脈には酸素豊富な動脈血が流れる'],
      finalAnswerTex: '\\text{肺静脈}',
    },
  },

  // 8. sci_j2_nerves_reflex
  sample_sci_j2_nerves_reflex_kb: {
    problemText:
      '脳やせきずいから枝分かれして全身に広がる神経のうち、感覚器官の刺激を脳やせきずいへ伝える神経を何といいますか？',
    hintText: '目や皮膚などの情報を入力として届ける「〇〇神経」だよ！',
    answerPath: {
      steps: ['感覚器官から受けた刺激を中枢神経へ伝えるのは感覚神経'],
      finalAnswerTex: '\\text{感覚神経}',
    },
  },
  sample_sci_j2_nerves_reflex_core: {
    problemText:
      '熱いものに触って「意識してから」手を引くより、反射のほうが速いのは、信号がどの器官を通らずに折り返すからですか？',
    hintText: 'せきずいで即座にUターンするから、どこまで遠回りしなくて済むのかな？',
    answerPath: {
      steps: ['せきずいが命令を出すため脳を経由せず反応が速い'],
      finalAnswerTex: '\\text{脳}',
    },
  },
  sample_sci_j2_nerves_reflex_ta: {
    problemText:
      '熱いものに触って手を引く反射（せきずいが命令）のとき、「熱い」と感じるのと手が引っ込むのは、通常どちらが先ですか？',
    hintText: '手前のせきずいで折り返すルートと、遠くの脳まで届くルートの長さを比べよう！',
    answerPath: {
      steps: ['せきずいで折り返す方が脳へ届くより経路が短いため先'],
      finalAnswerTex: '\\text{手が引っ込むのが先}',
    },
  },

  // 9. sci_j2_magnetism_induction
  sample_sci_j2_magnetism_induction_kb: {
    problemText:
      'まっすぐな導線に下から上向きに電流を流したとき、右手の親指を電流の向きに合わせると、導線を上から見た磁界（残りの4本指）は時計回りと反時計回りのどちらですか？',
    hintText: '右手の親指を自分の顔の方（上）に向けて、残り4本指の巻き方向を上から見よう！',
    answerPath: {
      steps: ['親指を上に向けた右手の4本指は反時計回りに巻く'],
      finalAnswerTex: '\\text{反時計回り}',
    },
  },
  sample_sci_j2_magnetism_induction_core: {
    problemText:
      'コイルに磁石のN極を「近づけるとき」と「遠ざけるとき」を比べると、流れる誘導電流の向きはどうなりますか？',
    hintText: '磁界の変化が「強くなる」のと「弱くなる」のでは、変化の方向が反対だよ！',
    answerPath: {
      steps: ['磁界の変化が反対になるため誘導電流の向きも逆になる'],
      finalAnswerTex: '\\text{逆向きになる}',
    },
  },
  sample_sci_j2_magnetism_induction_ta: {
    problemText:
      '電磁誘導で発生する誘導電流を大きくするために、磁石を動かす速さは「速く」と「ゆっくり」のどちらにすればよいですか？',
    hintText: '単位時間あたりの磁界の変化が激しいほど、強い電流が起きるよ！',
    answerPath: {
      steps: ['磁界の変化を急にするため速く動かすと誘導電流が大きくなる'],
      finalAnswerTex: '\\text{速くする}',
    },
  },

  // 10. sci_j2_air_pressure_fronts
  sample_sci_j2_air_pressure_fronts_kb: {
    problemText: '等圧線の間隔がせまいところと広いところでは、風が強いのはどちらですか？',
    hintText: '短い距離で気圧が大きく変わるほど、空気が勢いよく押し流されるよ！',
    answerPath: {
      steps: ['等圧線の間隔がせまい場所ほど気圧の差が急で風が強い'],
      finalAnswerTex: '\\text{せまいところ}',
    },
  },
  sample_sci_j2_air_pressure_fronts_core: {
    problemText:
      '温帯低気圧に伴う「温暖前線」と「寒冷前線」のうち、ふつう移動する速さが速くて後から追いつくのはどちらですか？',
    hintText: '後ろから走って追いつき、やがて閉そく前線をつくる方の前線だよ！',
    answerPath: {
      steps: ['重く勢いの強い寒冷前線の方が移動速度が速い'],
      finalAnswerTex: '\\text{寒冷前線}',
    },
  },
  sample_sci_j2_air_pressure_fronts_ta: {
    problemText: '梅雨（つゆ）の時期に日本付近で長く動かず雨を降らせるのは、どの前線ですか？',
    hintText: '冷たいオホーツク海気団と暖かい小笠原気団が押し合ってその場に「留まる」前線だよ！',
    answerPath: {
      steps: ['勢力の等しい2つの気団が押し合って停滞する停滞前線（梅雨前線）'],
      finalAnswerTex: '\\text{停滞前線（梅雨前線）}',
    },
  },

  // 11. sci_j3_battery_electrolysis
  sample_sci_j3_battery_electrolysis_kb: {
    problemText:
      '塩化銅水溶液の電気分解で、電気を通し続けると水溶液の青色はだんだんどう変化しますか？',
    hintText: '青色の正体である銅イオン（$\\text{Cu}^{2+}$）が銅の固体になって減っていくよ！',
    answerPath: {
      steps: ['青色の原因である Cu²⁺ が陰極に銅として析出して減るためうすくなる'],
      finalAnswerTex: '\\text{青色がうすくなる}',
    },
  },
  sample_sci_j3_battery_electrolysis_core: {
    problemText:
      '亜鉛板と銅板を使った電池で、導線の中を流れる電子の向きと、電流の向きは、それぞれどちらからどちらですか？',
    hintText:
      '溶けて電子を出す金属（$-$ 極）から反対側へ電子が移動し、電流はその逆向きに流れるよ！',
    answerPath: {
      steps: ['電子は −極（亜鉛）から +極（銅）へ、電流は逆に銅から亜鉛へ'],
      finalAnswerTex: '\\text{電子：ZnからCu／電流：CuからZn}',
    },
  },
  sample_sci_j3_battery_electrolysis_ta: {
    problemText:
      '鉄（$\\text{Fe}$）と亜鉛（$\\text{Zn}$）を組み合わせてうすい塩酸にひたして電池を作ると（$\\text{Zn} > \\text{Fe}$）、プラス極になる金属はどちらですか？',
    hintText: '溶けやすい方（Zn）が $-$ 極になり、もう一方が $+$ 極になるよ！',
    answerPath: {
      steps: ['Zn が溶けて −極、イオンになりにくい鉄が +極になる'],
      finalAnswerTex: '\\text{鉄}',
    },
  },

  // 12. sci_j3_reproduction_evolution
  sample_sci_j3_reproduction_evolution_kb: {
    problemText:
      'ヒトの卵や精子などの生殖細胞が作られるときに、染色体の数が半分になる分裂を何といいますか？',
    hintText: '数が「減る」ことをそのまま漢字2文字にして「分裂」とつなげよう！',
    answerPath: {
      steps: ['生殖細胞をつくるとき染色体数が半分になるのは減数分裂'],
      finalAnswerTex: '\\text{減数分裂}',
    },
  },
  sample_sci_j3_reproduction_evolution_core: {
    problemText:
      '「うろこで覆われ、水中で暮らし、えら呼吸」の魚類から「陸上」へ進化する途中とされ、水陸両方の特徴をもつ脊椎動物はどれですか？',
    hintText: '子の時期はえら呼吸、親になると肺や皮膚で呼吸する仲間だよ！',
    answerPath: {
      steps: ['魚類と陸上動物の移行段階にあたるのが両生類'],
      finalAnswerTex: '\\text{両生類}',
    },
  },
  sample_sci_j3_reproduction_evolution_ta: {
    problemText:
      '環境が大きく変化したとき、無性生殖より有性生殖を行う生物のほうが生き残りやすい子孫を残しやすい理由を簡潔に答えなさい。',
    hintText: '両親の遺伝子が組み合わさると、全員同じではなくどんな違いが生まれるかな？',
    answerPath: {
      steps: ['両親の遺伝子が組み合わさり多様な形質の子が生まれるため適応しやすい'],
      finalAnswerTex: '\\text{多様な形質の子が生まれるため}',
    },
  },

  // 13. sci_j3_ecosystems_carbon
  sample_sci_j3_ecosystems_carbon_kb: {
    problemText:
      '光合成によって無機物（水と二酸化炭素）から有機物をつくり出す植物のことを、生態系では何といいますか？',
    hintText: 'すべての栄養のもとをゼロから「生み出す」役割の名前だよ！',
    answerPath: {
      steps: ['光合成で有機物を生み出す植物は生産者'],
      finalAnswerTex: '\\text{生産者}',
    },
  },
  sample_sci_j3_ecosystems_carbon_core: {
    problemText:
      '土の中の「分解者」を調べる実験で、デンプンを含む寒天の上に、焼いて滅菌した土と、そのままの土を置きました。数日後、ヨウ素液で青紫色に染まらない（デンプンが分解された）のはどちらですか？',
    hintText: '焼くと菌類や細菌類は死滅するから、生きた分解者が残っている方を選ぼう！',
    answerPath: {
      steps: ['生きた分解者が含まれるそのままの土の下ではデンプンが分解される'],
      finalAnswerTex: '\\text{そのままの土}',
    },
  },
  sample_sci_j3_ecosystems_carbon_ta: {
    problemText:
      '落ち葉や動物の死がいに含まれる「炭素」は、菌類や細菌類のはたらきによって、最終的にどんな気体となって大気中にもどりますか？',
    hintText: '呼吸で吐き出すときや有機物を燃やしたときに出る、おなじみの気体だよ！',
    answerPath: {
      steps: ['分解者の呼吸や分解により二酸化炭素となって大気中へもどる'],
      finalAnswerTex: '\\text{二酸化炭素}',
    },
  },

  // 14. sci_j3_force_composition_inertia
  sample_sci_j3_force_composition_inertia_kb: {
    problemText:
      '1 つの物体に、同じ向きに $4$ N と $7$ N の力がはたらいているとき、合力の大きさは何 N ですか？',
    hintText: '同じ向きの2力は打ち消し合わず、そのまま合計できるよ！',
    answerPath: {
      steps: ['$4 + 7 = 11$ N'],
      finalAnswerTex: '11\\text{ N}',
    },
  },
  sample_sci_j3_force_composition_inertia_core: {
    problemText:
      'だるま落としで下のコマだけを横にはじくと、上のコマが真下に落ちるのも何という性質によるものですか？',
    hintText: '止まっていた上のコマがその場に止まり続けようとする、漢字2文字の性質だよ！',
    answerPath: {
      steps: ['静止していた物体が静止を続けようとする慣性による'],
      finalAnswerTex: '\\text{慣性}',
    },
  },
  sample_sci_j3_force_composition_inertia_ta: {
    problemText:
      '壁を右向きに $20$ N の力で押したとき、壁があなたの手を押し返す力（反作用）の向きと大きさはどうなりますか？',
    hintText: '作用と反作用は「同じ大きさ・反対向き」になるルールだよ！',
    answerPath: {
      steps: ['右向き 20 N の反対向きで同じ大きさ'],
      finalAnswerTex: '\\text{左向き } 20\\text{ N}',
    },
  },

  // 15. sci_j3_uniform_accel_speed
  sample_sci_j3_uniform_accel_speed_kb: {
    problemText:
      '$50$ Hz の記録タイマーで、5打点ごとのテープを切ったとき、1 本分のテープは何秒間の運動を記録したものですか？',
    hintText: '1秒間に $50$ 回打つタイマーなので、$5 \\div 50$ を計算しよう！',
    answerPath: {
      steps: ['$\\frac{5}{50} = 0.1$ 秒'],
      finalAnswerTex: '0.1\\text{ 秒}',
    },
  },
  sample_sci_j3_uniform_accel_speed_core: {
    problemText:
      '等速直線運動をする物体の「時間と速さ」の関係をグラフ（横軸＝時間、縦軸＝速さ）にかくと、どんな直線になりますか？',
    hintText: '時間がたっても縦軸の値（速さ）がずっと上がったり下がったりしないよ！',
    answerPath: {
      steps: ['速さが常に一定のため、横軸（時間軸）に平行な直線になる'],
      finalAnswerTex: '\\text{横軸に平行な直線}',
    },
  },
  sample_sci_j3_uniform_accel_speed_ta: {
    problemText:
      '坂道を下る台車で、0秒から4秒までに $160$ cm 進んだとき、この4秒間の「平均の速さ」は何 cm/s ですか？',
    hintText: '平均の速さは、全体の移動距離をかかった時間でそのまま割るだけだよ！',
    answerPath: {
      steps: ['$160 \\div 4 = 40$ cm/s'],
      finalAnswerTex: '40\\text{ cm/s}',
    },
  },

  // 16. sci_j3_solar_system_eclipses
  sample_sci_j3_solar_system_eclipses_kb: {
    problemText:
      '「密度が小さく、主にガスや氷でできていて、とても大きい」木星型惑星に分類されるものを、火星・木星・地球の中から選びなさい。',
    hintText: '名前そのものにヒントがあるよ！地球型ではない大きな惑星を選ぼう！',
    answerPath: {
      steps: ['地球と火星は岩石が主体の地球型、木星はガス主体の木星型'],
      finalAnswerTex: '\\text{木星}',
    },
  },
  sample_sci_j3_solar_system_eclipses_core: {
    problemText: '金星が「明けの明星」として見えるのは、どの方角の空、どの時間帯ですか？',
    hintText: '太陽が昇ってくる前の、まだ薄暗い時間帯とその方角を思い浮かべよう！',
    answerPath: {
      steps: ['日の出前に太陽より東側（先）に見えるので明け方・東の空'],
      finalAnswerTex: '\\text{明け方・東の空}',
    },
  },
  sample_sci_j3_solar_system_eclipses_ta: {
    problemText:
      '月が地球の影に入って欠けて見える「月食」は、満月・新月・半月のうちどの月のときに起きますか？',
    hintText: '太陽・地球・月の順に並び、地球から見て月の全面に光が当たっている位置だよ！',
    answerPath: {
      steps: ['太陽・地球・月の順に一直線に並ぶ満月のときに起こる'],
      finalAnswerTex: '\\text{満月}',
    },
  },
};
