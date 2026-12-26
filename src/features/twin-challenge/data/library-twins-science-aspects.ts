import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 34 Science aspect problems.
 */
export const LIBRARY_SCIENCE_ASPECTS_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  sample_sci_j1_density_kb: {
    problemText: '質量 $36$ g、体積 $4$ cm³ の物質の密度は何 g/cm³ ですか？',
    hintText: '単位 g/cm³ のまま、質量 ÷ 体積 で割ろう！',
    answerPath: { steps: ['$36 \\div 4 = 9$'], finalAnswerTex: '9\\text{ g/cm}^3' },
  },
  sample_sci_j1_density_ta: {
    problemText: '密度 $2.7$ g/cm³ のアルミの棒を 3 等分しました。1 本の密度は何 g/cm³ ですか？',
    hintText: '質量も体積も 1/3 になるから、割り算の結果はどうなるかな？',
    answerPath: { steps: ['密度は物質固有の値なので不変'], finalAnswerTex: '2.7\\text{ g/cm}^3' },
  },
  sample_sci_j1_plants_kb: {
    problemText:
      '植物が光合成をするときに気孔から取り込む気体と、放出する気体をそれぞれ答えなさい。',
    hintText: '「吸うのは人間と逆、出すのは人間が欲しい気体」だよ！',
    answerPath: {
      steps: ['取り込む＝二酸化炭素、放出＝酸素'],
      finalAnswerTex: '\\text{吸う：CO}_2\\text{／出す：O}_2',
    },
  },
  sample_sci_j1_plants_ta: {
    problemText:
      '緑色のBTB溶液にオオカナダモを入れて**十分光を当てる**と、溶液は何色に変化しますか？',
    hintText: '光合成が呼吸を上回り、CO₂ が減ってアルカリ性に傾くよ！',
    answerPath: { steps: ['CO₂ 減少でアルカリ性＝青色'], finalAnswerTex: '\\text{青色}' },
  },
  sample_sci_j1_light_sound_kb: {
    problemText: '光が鏡の面に対して $40^\\circ$ の角度で当たったとき、反射角は何度ですか？',
    hintText: 'まず法線との角（$90^\\circ - 40^\\circ$）へ直そう！',
    answerPath: { steps: ['入射角 $50^\\circ$ ＝ 反射角'], finalAnswerTex: '50^{\\circ}' },
  },
  sample_sci_j1_light_sound_ta: {
    problemText: '同じ大きさのまま、1秒間の振動数（Hz）だけ 2 倍にすると、音はどう変わりますか？',
    hintText: '振動数は音の「大きさ」と「高さ」のどちらを決めるかな？',
    answerPath: { steps: ['振動数が増えると音が高くなる'], finalAnswerTex: '\\text{音が高くなる}' },
  },
  sample_sci_j1_pressure_kb: {
    problemText: '$4$ N の力が $0.02$ m² の面に垂直にはたらくときの圧力は何 Pa ですか？',
    hintText: '力（N） ÷ 面積（m²）で計算しよう！',
    answerPath: { steps: ['$4 \\div 0.02 = 200$ Pa'], finalAnswerTex: '200\\text{ Pa}' },
  },
  sample_sci_j1_pressure_ta: {
    problemText: '同じ重さのスノーシューを履くと雪に沈みにくくなる理由を一言で説明しなさい。',
    hintText: '接地面積が広がると、単位面積あたりの圧力はどうなるかな？',
    answerPath: {
      steps: ['接地面積が広がり圧力が小さくなるため'],
      finalAnswerTex: '\\text{面積が広く圧力が小さいため}',
    },
  },
  sample_sci_j2_chemical_reaction_kb: {
    problemText:
      '次の化学反応式の空欄の係数を答えなさい。\n$\\text{2H}_2 + \\text{O}_2 \\to (\\;\\;)\\text{H}_2\\text{O}$',
    hintText: '左辺にある水素原子と酸素原子の合計個数に合わせて右の係数を決めよう！',
    answerPath: { steps: ['H:4=4、O:2=2 になるのは 2'], finalAnswerTex: '2' },
  },
  sample_sci_j2_chemical_reaction_ta: {
    problemText:
      '「酸素を受け取る化学変化」と「酸素をうばわれる化学変化」はそれぞれ何といいますか？',
    hintText: '元の金属に戻る（還る）方が還元だよ！',
    answerPath: {
      steps: ['受け取る＝酸化、うばわれる＝還元'],
      finalAnswerTex: '\\text{受け取る：酸化／失う：還元}',
    },
  },
  sample_sci_j2_cells_body_kb: {
    problemText:
      '「核」「細胞壁」「細胞膜」のうち、動物細胞にも植物細胞にも共通してあるのはどれですか？',
    hintText: '骨の代わりに体を支える硬いパーツだけ植物専用だよ！',
    answerPath: { steps: ['核と細胞膜が共通'], finalAnswerTex: '\\text{核・細胞膜}' },
  },
  sample_sci_j2_cells_body_ta: {
    problemText:
      '肺で酸素を受け取って心臓へ戻る血管（肺静脈）に流れる血液は動脈血と静脈血のどちら？',
    hintText: '酸素を受け取った「直後」なので酸素たっぷりだよ！',
    answerPath: { steps: ['酸素が豊富なので動脈血'], finalAnswerTex: '\\text{動脈血}' },
  },
  sample_sci_j2_ohms_law_kb: {
    problemText: '抵抗 $10\\;\\Omega$ に $500$ mA の電流が流れています。電圧は何 V ですか？',
    hintText: '最初に $500$ mA を A（アンペア）へ直してから掛けよう！',
    answerPath: {
      steps: ['$500$ mA $= 0.5$ A、$10 \\times 0.5 = 5$ V'],
      finalAnswerTex: '5\\text{ V}',
    },
  },
  sample_sci_j2_ohms_law_ta: {
    problemText:
      '$10\\;\\Omega$ の抵抗を 2 個 **直列** につないだときの全体抵抗は何 $\\Omega$ ですか？',
    hintText: '一本道が長くなる直列は、抵抗どうしをそのまま足し算だよ！',
    answerPath: { steps: ['$10 + 10 = 20\\;\\Omega$'], finalAnswerTex: '20\\;\\Omega' },
  },
  sample_sci_j2_weather_kb: {
    problemText:
      '水蒸気量が $15$ g/m³、その気温の飽和水蒸気量が $30$ g/m³ のとき湿度は何 % ですか？',
    hintText: '今 ÷ 満タン上限 × 100 で出そう！',
    answerPath: { steps: ['$15 \\div 30 \\times 100 = 50\\%$'], finalAnswerTex: '50\\%' },
  },
  sample_sci_j2_weather_ta: {
    problemText: '「広い範囲で穏やかな雨が長く続く」のは温暖前線と寒冷前線のどちらですか？',
    hintText: '暖気がゆるやかに上がって横に広い乱層雲ができる方を選ぼう！',
    answerPath: { steps: ['温暖前線'], finalAnswerTex: '\\text{温暖前線}' },
  },
  sample_sci_j3_ions_acids_kb: {
    problemText:
      '水酸化ナトリウム（$\\text{NaOH}$）が電離したときに生じる、アルカリ性の原因となるイオン式は？',
    hintText: '酸は $\\text{H}^+$、アルカリは酸素と水素が組んだ陰イオンだよ！',
    answerPath: { steps: ['水酸化物イオン OH⁻'], finalAnswerTex: '\\text{OH}^-' },
  },
  sample_sci_j3_ions_acids_ta: {
    problemText:
      '中和の実験で BTB 溶液が**青色**になってしまったとき、溶液中に過剰に残っているイオンはどれですか？',
    hintText: '青色はアルカリ性のサインだよ！',
    answerPath: { steps: ['水酸化物イオン OH⁻ が過剰'], finalAnswerTex: '\\text{OH}^-' },
  },
  sample_sci_j3_genetics_kb: {
    problemText:
      '植物が成長するときに行う「体細胞分裂」では、染色体の数は元の細胞と比べてどうなりますか？',
    hintText: '普通の体のコピーなので、減る必要はないよ！',
    answerPath: { steps: ['変わらない（同じ数）'], finalAnswerTex: '\\text{変わらない（同じ）}' },
  },
  sample_sci_j3_genetics_ta: {
    problemText:
      '丸（A）・しわ（a）で純系の丸（AA）としわ（aa）を掛け合わせた**子の世代**の見た目はどうなりますか？',
    hintText: 'すべて Aa になり、顕性の形質が表に出るよ！',
    answerPath: { steps: ['すべて Aa → すべて丸'], finalAnswerTex: '\\text{すべて丸}' },
  },
  sample_sci_j3_motion_energy_kb: {
    problemText:
      '$50$ Hz の記録タイマーで 5 打点ぶんの長さが $6.0$ cm でした。速さは何 cm/s ですか？',
    hintText: '5打点＝$0.1$ 秒で割る（＝$10$ 倍する）だけだよ！',
    answerPath: { steps: ['$6.0 \\div 0.1 = 60$ cm/s'], finalAnswerTex: '60\\text{ cm/s}' },
  },
  sample_sci_j3_motion_energy_ta: {
    problemText:
      '振り子が「一番高い位置で一瞬止まった」瞬間、位置と運動のうち最大になるエネルギーはどちら？',
    hintText: '止まっていて速さが 0 なのに、高さは最大だよ！',
    answerPath: {
      steps: ['高さ最大の最高点では位置エネルギー最大'],
      finalAnswerTex: '\\text{位置エネルギー}',
    },
  },
  sample_sci_j3_astronomy_kb: {
    problemText: '星は 3 時間で約何度動いて見えますか？',
    hintText: '1時間あたり $15^\\circ$ のペースだよ！',
    answerPath: { steps: ['$15^\\circ \\times 3 = 45^\\circ$'], finalAnswerTex: '45^{\\circ}' },
  },
  sample_sci_j3_astronomy_ta: {
    problemText:
      '太陽・月・地球の順に並んで月が太陽側と同じ方向にあるとき、月の形は何と呼ばれますか？',
    hintText: '地球側を向いている面が真っ暗で見えない月だよ！',
    answerPath: { steps: ['新月'], finalAnswerTex: '\\text{新月}' },
  },
  sample_sci_j1_gases_changes_kb: {
    problemText: '「石灰水を白くにごらせる」性質で判別できる気体は何ですか？',
    hintText: '炭酸飲料にも溶けているおなじみの気体だよ！',
    answerPath: { steps: ['二酸化炭素'], finalAnswerTex: '\\text{二酸化炭素}' },
  },
  sample_sci_j1_gases_changes_ta: {
    problemText: '水を凍らせて氷にするとき、体積は少し増えますが、質量はどうなりますか？',
    hintText: '粒子のすき間が変わるだけで、粒子の数と種類は同じだよ！',
    answerPath: { steps: ['質量は変わらない'], finalAnswerTex: '\\text{変わらない}' },
  },
  sample_sci_j1_earthquakes_strata_kb: {
    problemText: 'アンモナイトとサンゴのうち、当時の「環境」を調べる**示相化石**はどちらですか？',
    hintText: '暖かく浅い海に今も生きている方を選ぼう！',
    answerPath: {
      steps: ['サンゴは示相化石（アンモナイトは示準化石）'],
      finalAnswerTex: '\\text{サンゴ}',
    },
  },
  sample_sci_j1_earthquakes_strata_ta: {
    problemText:
      '「れき・砂・泥」のうち、川の流れが弱まっても**いちばん沖（遠く）まで**運ばれやすいのはどれ？',
    hintText: 'いちばん粒が小さくて軽いものを選ぼう！',
    answerPath: { steps: ['最も粒が細かい泥'], finalAnswerTex: '\\text{泥}' },
  },
  sample_sci_j2_circuits_power_kb: {
    problemText: '回路のどの点でも**電流の大きさ**が同じになるつなぎ方は直列と並列のどちらですか？',
    hintText: '流れが枝分かれしない「一本道」の方を選ぼう！',
    answerPath: { steps: ['直列回路'], finalAnswerTex: '\\text{直列回路}' },
  },
  sample_sci_j2_circuits_power_ta: {
    problemText: '$100$ W の電球を $1$ 分間つけたときの電力量は何 J ですか？',
    hintText: '$1$ 分を秒（$60$ 秒）に直してから掛けよう！',
    answerPath: { steps: ['$100 \\times 60 = 6000$ J'], finalAnswerTex: '6000\\text{ J}' },
  },
  sample_sci_j2_mass_conservation_kb: {
    problemText: '銅：酸化銅 ＝ 4：5 のとき、銅 $8$ g を完全に酸化すると酸化銅は何 g できますか？',
    hintText: '銅が $4$ g → $8$ g で 2 倍になったよ！',
    answerPath: { steps: ['$5 \\times 2 = 10$ g'], finalAnswerTex: '10\\text{ g}' },
  },
  sample_sci_j2_mass_conservation_ta: {
    problemText:
      '金属を十分加熱して酸化が完全に終わったあと、さらに加熱しても質量が増えなくなるのはなぜ？',
    hintText: '結びつく相手の金属原子がまだ残っているかな？',
    answerPath: {
      steps: ['すべての金属が酸素と結びつき切ったため'],
      finalAnswerTex: '\\text{すべて反応し終えたため}',
    },
  },
  sample_sci_j3_work_buoyancy_kb: {
    problemText: '$200$ J の仕事を $5$ 秒間で行ったときの仕事率は何 W ですか？',
    hintText: '仕事（J） ÷ 時間（秒）で求めよう！',
    answerPath: { steps: ['$200 \\div 5 = 40$ W'], finalAnswerTex: '40\\text{ W}' },
  },
  sample_sci_j3_work_buoyancy_ta: {
    problemText:
      '同じおもりを水深 $20$ cm の所からさらに $50$ cm へ深く沈めました。**水圧**はどう変わりますか？',
    hintText: '浮力は一定だけど、水の重みを受ける圧力自体は深さでどうなるかな？',
    answerPath: { steps: ['深くなるほど水圧は大きくなる'], finalAnswerTex: '\\text{大きくなる}' },
  },
};
