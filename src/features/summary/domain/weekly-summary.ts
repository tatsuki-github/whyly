import type { LookaheadAlertItem } from '@/features/summary/domain/lookahead';

export type SummaryWindowDays = 7 | 30 | 90;

export function clampSummaryWindowDays(raw: unknown): SummaryWindowDays {
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (n === 30) return 30;
  if (n === 90) return 90;
  return 7;
}

export interface WeeklyStumbleUnit {
  readonly unitId: string;
  readonly unitTitle: string;
  readonly gradeLevel: number;
  readonly domainCategory: string;
  readonly count: number;
  readonly resolvedCount: number;
}

export interface WeeklySummaryMetrics {
  readonly weeklySessionCount: number;
  readonly explainedCount: number;
  readonly masteredCount: number;
  readonly twinSolvedCount: number;
  readonly topStumbleUnits: readonly WeeklyStumbleUnit[];
}

export interface HomeEncouragementTip {
  readonly id: string;
  readonly label: string;
  readonly message: string;
}

export interface WeeklySummaryPayload extends WeeklySummaryMetrics {
  readonly windowStartIso: string;
  readonly windowEndIso: string;
  readonly windowDays?: SummaryWindowDays;
  readonly homeTips: readonly HomeEncouragementTip[];
  readonly lookaheadAlerts?: readonly LookaheadAlertItem[];
  readonly privacyGuarantee: string;
}

export const WEEKLY_PRIVACY_GUARANTEE =
  '問題文・途中式・お子さまが書いた説明文そのものは表示せず、学習のあゆみと声かけヒントのみをまとめています。';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getWeeklyWindow(
  now = new Date(),
  days: SummaryWindowDays = 7,
): {
  readonly windowStartIso: string;
  readonly windowEndIso: string;
} {
  return {
    windowStartIso: new Date(now.getTime() - days * ONE_DAY_MS).toISOString(),
    windowEndIso: now.toISOString(),
  };
}

function formatGradeShort(gradeLevel: number): string {
  if (gradeLevel >= 7 && gradeLevel <= 9) return `中${gradeLevel - 6}`;
  if (gradeLevel >= 4 && gradeLevel <= 6) return `小${gradeLevel}`;
  return `${gradeLevel}年`;
}

function buildCategoryTip(unit: WeeklyStumbleUnit): HomeEncouragementTip {
  const gradeLabel = formatGradeShort(unit.gradeLevel);
  const titleWithGrade = `${gradeLabel}「${unit.unitTitle}」`;

  if (unit.domainCategory === '関数') {
    return {
      id: `unit-${unit.unitId}`,
      label: 'グラフの話題で',
      message: `${titleWithGrade}が土台に出てきました。「1歩進んだらどれくらい増えるか」を日常の階段やチャージ残高にたとえて聞いてみると、会話が楽しく広がります。`,
    };
  }
  if (unit.domainCategory === '図形') {
    return {
      id: `unit-${unit.unitId}`,
      label: '図形の話題で',
      message: `${titleWithGrade}が土台に出てきました。答えを教えるより「もし紙に描くならどこに補助線を引く？」と聞くだけで、お子さま自身の気づきが引き出せます。`,
    };
  }
  if (unit.domainCategory === 'データの活用') {
    return {
      id: `unit-${unit.unitId}`,
      label: '確率・データの話題で',
      message: `${titleWithGrade}が土台に出てきました。天気予報やゲームの確率など身近な例で「全部で何通りあるかな？」と話してみると定着しやすいです。`,
    };
  }
  if (unit.domainCategory === '文法' || unit.domainCategory === '読解・表現') {
    return {
      id: `unit-${unit.unitId}`,
      label: '英語の話題で',
      message: `${titleWithGrade}が土台に出てきました。暗記テストにするより「この文って今のこと？昔のこと？」とイメージで話してみると記憶に残りやすいです。`,
    };
  }
  if (['物理', '化学', '生物', '地学'].includes(unit.domainCategory)) {
    return {
      id: `unit-${unit.unitId}`,
      label: '理科の話題で',
      message: `${titleWithGrade}が土台に出てきました。「身近な家電や料理・空で見るとどれに近いかな？」と一緒にたとえを探すと楽しく定着します。`,
    };
  }
  if (['地理', '歴史', '公民'].includes(unit.domainCategory)) {
    return {
      id: `unit-${unit.unitId}`,
      label: '社会の話題で',
      message: `${titleWithGrade}が土台に出てきました。年号や用語を問うより「どうしてそうする必要があったんだろうね？」とニュースや物語のように話すのがおすすめです。`,
    };
  }
  if (['文法・語句', '読解', '古典'].includes(unit.domainCategory)) {
    return {
      id: `unit-${unit.unitId}`,
      label: '国語の話題で',
      message: `${titleWithGrade}が土台に出てきました。「この文で動いているのは誰かな？」と主語や言い切りを一緒に確認するだけでも読みやすくなります。`,
    };
  }
  return {
    id: `unit-${unit.unitId}`,
    label: '計算の土台で',
    message: `${titleWithGrade}に立ち返って確認できました。「前の単元まで戻って確かめられたのはすごいね」と、戻れた行動そのものをほめるのがおすすめです。`,
  };
}

export function getSummaryPeriodLabel(windowDays: SummaryWindowDays = 7): string {
  if (windowDays === 30) return '直近30日';
  if (windowDays === 90) return '直近90日';
  return '今週';
}

export function buildHomeEncouragementTips(
  metrics: WeeklySummaryMetrics,
  windowDays: SummaryWindowDays = 7,
): readonly HomeEncouragementTip[] {
  const periodLabel = getSummaryPeriodLabel(windowDays);
  if (metrics.weeklySessionCount === 0) {
    return [
      {
        id: 'empty-start',
        label: 'はじめるきっかけ',
        message: `${periodLabel}はまだ学習記録がありません。「1分だけ図解カードを見てみる？」と、テスト前ではなく気楽なタイミングで声をかけてみてください。`,
      },
      {
        id: 'empty-stance',
        label: '見守りのコツ',
        message:
          'ワイリーは答えを写させず「なぜ？」を引き出すアプリです。正解数よりも「どこで気づけたか」を聞けると、学習が続きやすくなります。',
      },
    ];
  }

  const tips: HomeEncouragementTip[] = [];

  if (metrics.twinSolvedCount > 0) {
    tips.push({
      id: 'twin-win',
      label: `${periodLabel}の大きな前進`,
      message: `類題を自分の力で ${metrics.twinSolvedCount} 問クリアできました！「解説を見たあとにもう1問チャレンジできたね」と、ぜひそのまま伝えてみてください。`,
    });
  } else if (metrics.explainedCount > 0) {
    tips.push({
      id: 'explain-win',
      label: 'アウトプットを応援',
      message: `${periodLabel}は ${metrics.explainedCount} 問で「自分の言葉で説明する」ことに挑戦しました。「今日の問題、10秒だけ先生になって教えて？」と聞くと理解がさらに深まります。`,
    });
  } else {
    tips.push({
      id: 'started-win',
      label: 'まずは取り組めたこと',
      message: `${periodLabel}は ${metrics.weeklySessionCount} 回「なぜ？」に向き合えました。「わからない問題をそのままにしなかったね」と、最初の一歩を認めてあげてください。`,
    });
  }

  const topUnit = metrics.topStumbleUnits[0];
  if (topUnit) {
    tips.push(buildCategoryTip(topUnit));
  }

  if (metrics.masteredCount > 0) {
    tips.push({
      id: 'mastered-praise',
      label: '定着のサイン',
      message: `${metrics.masteredCount} 問で「友達に説明できるレベル」に到達しています。焦って次の単元を増やすより、自信がついた感覚を味わえる声かけが効果的です。`,
    });
  }

  return tips.slice(0, 3);
}
