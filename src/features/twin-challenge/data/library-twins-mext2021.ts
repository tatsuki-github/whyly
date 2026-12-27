import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

export const LIBRARY_MEXT2021_GAP_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  sample_j1_cumulative_freq_kb: {
    problemText:
      '度数分布表で、度数が小さい階級から順に $2, 6, 8, 4$（合計 $20$ 人）でした。2番目の階級までの累積度数と累積相対度数を求めなさい。',
    hintText: '最初の階級から2番目の階級までの度数を足し合わせて、全体の人数 $20$ 人で割ろう。',
    answerPath: {
      steps: [
        '1〜2番目の階級までの累積度数：$2 + 6 = 8$（人）',
        '累積相対度数：$8 \\div 20 = 0.4$',
      ],
      finalAnswerTex: '\\text{累積度数 } 8,\\; \\text{累積相対度数 } 0.4',
    },
  },
  sample_j1_cumulative_freq_core: {
    problemText:
      'あるクラスの通学時間で、$15$ 分未満の累積相対度数が $0.40$、$30$ 分未満の累積相対度数が $0.85$ でした。中央値はどの階級に入りますか？',
    hintText: '累積相対度数がはじめて $0.50$（$50\\%$）を超える階級を探してみよう。',
    answerPath: {
      steps: [
        '中央値は小さい方から $0.50$ の位置にある',
        '$15$ 分未満は $0.40$、$30$ 分未満で $0.85$ となり $0.50$ を超える',
      ],
      finalAnswerTex: '\\text{15分以上30分未満の階級}',
    },
  },
  sample_j1_cumulative_freq_ta: {
    problemText:
      '1組（$30$ 人）では $12$ 人、2組（$40$ 人）では $14$ 人が「毎日読書をする」と答えました。どちらの組の方が割合が高いですか？',
    hintText: '全体の人数が違うから、それぞれ「人数 ÷ 全体の人数」で小数に直して比べよう！',
    answerPath: {
      steps: [
        '1組：$12 \\div 30 = 0.40$',
        '2組：$14 \\div 40 = 0.35$',
        '$0.40 > 0.35$ より 1組の方が割合が高い',
      ],
      finalAnswerTex: '\\text{1組（0.40 ＞ 0.35）}',
    },
  },
  sample_j2_box_plot_kb: {
    problemText:
      '次の8個のデータの第1四分位数・中央値・第3四分位数・四分位範囲を求めなさい。\n$2, 4, 6, 8, 10, 12, 16, 20$',
    hintText: '左4個と右4個に分けてから、それぞれの中央値（真ん中2つの平均）を出してみよう。',
    answerPath: {
      steps: [
        '中央値（Q2）：$(8 + 10) \\div 2 = 9$',
        '第1四分位数（Q1）：$(4 + 6) \\div 2 = 5$',
        '第3四分位数（Q3）：$(12 + 16) \\div 2 = 14$',
        '四分位範囲：$14 - 5 = 9$',
      ],
      finalAnswerTex: 'Q_1=5,\\; Q_2=9,\\; Q_3=14,\\; \\text{四分位範囲}=9',
    },
  },
  sample_j2_box_plot_core: {
    problemText:
      'C組とD組の記録は最大値・最小値が同じですが、箱ひげ図の箱の長さ（四分位範囲）は C組が $15$、D組が $6$ でした。中央の約 $50\\%$ のデータがより集中しているのはどちらですか？',
    hintText: '箱の長さ（四分位範囲）が小さいほど、真ん中半分の散らばりはどうなるかな？',
    answerPath: {
      steps: [
        '四分位範囲は D組（$6$）の方が C組（$15$）より小さい',
        'D組の方が中央付近に集中している',
      ],
      finalAnswerTex: '\\text{D組}',
    },
  },
  sample_j2_box_plot_ta: {
    problemText:
      '箱ひげ図で箱の中に引かれている縦線は何を表していますか？（平均値か、中央値か、最頻値か）',
    hintText: '箱ひげ図を描くための「データを4等分する境目」のど真ん中を思い出そう。',
    answerPath: {
      steps: ['箱の中の縦線は第2四分位数＝中央値を表す（平均値や最頻値は読み取れない）'],
      finalAnswerTex: '\\text{中央値（第2四分位数）}',
    },
  },
  sample_sci_j3_daniell_cell_kb: {
    problemText:
      'ダニエル電池で電流を流し続けると、硫酸銅水溶液の青い色はどう変化しますか？理由も一言で答えなさい。',
    hintText:
      '青色の正体である銅イオン（$\\text{Cu}^{2+}$）が増えていくか、減っていくか考えてみよう！',
    answerPath: {
      steps: [
        '＋極の銅板で銅イオン（$\\text{Cu}^{2+}$）が電子を受け取って銅として析出する',
        '水溶液中の銅イオンが減るため、青色はしだいにうすくなる',
      ],
      finalAnswerTex: '\\text{青色がうすくなる（銅イオンが減るため）}',
    },
  },
  sample_sci_j3_daniell_cell_core: {
    problemText:
      'ダニエル電池の素焼き板のかわりに、水やイオンを通さないゴムシートを入れると電流はどうなりますか？',
    hintText: '回路全体の電気的な偏りを解消する「イオンの通り道」が残るか考えよう。',
    answerPath: {
      steps: ['イオンが通過できず電気的偏りが解消されないため、電流は流れなくなる'],
      finalAnswerTex: '\\text{電流は流れない}',
    },
  },
  sample_sci_j3_daniell_cell_ta: {
    problemText:
      'ボルタ型電池の＋極（銅板）で発生して、すぐ電流を弱めてしまう原因になる気体は何ですか？',
    hintText: 'うすい塩酸に入っている $\\text{H}^+$ が電子を受け取ると、何の気体の泡ができるかな？',
    answerPath: {
      steps: ['水素イオンが電子を受け取り、水素の気体（泡）が発生して銅板をおおうため'],
      finalAnswerTex: '\\text{水素}',
    },
  },
};
