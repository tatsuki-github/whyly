export const WHYLY_EXPLANATION_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: [
    'isOutOfScope',
    'outOfScopeMessage',
    'identifiedUnitId',
    'misconceptionDiagnosis',
    'keyFocusPoints',
    'whyExplanations',
    'nextStepHint',
    'miniTeacherPromptHint',
    'answerPath',
  ],
  properties: {
    isOutOfScope: { type: 'boolean' },
    outOfScopeMessage: { type: ['string', 'null'] },
    identifiedUnitId: { type: 'string' },
    misconceptionDiagnosis: {
      type: 'object',
      additionalProperties: false,
      required: ['empathyMessage', 'gapSummary'],
      properties: {
        empathyMessage: { type: 'string' },
        gapSummary: { type: 'string' },
      },
    },
    keyFocusPoints: {
      type: 'array',
      minItems: 1,
      maxItems: 2,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'explanation'],
        properties: {
          title: { type: 'string' },
          explanation: { type: 'string' },
        },
      },
    },
    whyExplanations: {
      type: 'object',
      additionalProperties: false,
      required: ['analogy', 'visual', 'textbook'],
      properties: {
        analogy: {
          type: 'object',
          additionalProperties: false,
          required: ['title', 'body'],
          properties: {
            title: { type: 'string' },
            body: { type: 'string' },
          },
        },
        visual: {
          type: 'object',
          additionalProperties: false,
          required: ['title', 'body', 'diagram'],
          properties: {
            title: { type: 'string' },
            body: { type: 'string' },
            diagram: {
              anyOf: [
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'leftSideTex', 'rightSideTex', 'operationNote'],
                  properties: {
                    kind: { type: 'string', enum: ['balance_scale'] },
                    caption: { type: 'string' },
                    leftSideTex: { type: 'string' },
                    rightSideTex: { type: 'string' },
                    operationNote: { type: 'string' },
                  },
                },
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'steps'],
                  properties: {
                    kind: { type: 'string', enum: ['step_flow'] },
                    caption: { type: 'string' },
                    steps: {
                      type: 'array',
                      minItems: 2,
                      maxItems: 4,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['title', 'detail'],
                        properties: {
                          title: { type: 'string' },
                          detail: { type: 'string' },
                        },
                      },
                    },
                  },
                },
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'min', 'max', 'points', 'arrows'],
                  properties: {
                    kind: { type: 'string', enum: ['number_line'] },
                    caption: { type: 'string' },
                    min: { type: 'number' },
                    max: { type: 'number' },
                    points: {
                      type: 'array',
                      minItems: 1,
                      maxItems: 6,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['value', 'label'],
                        properties: {
                          value: { type: 'number' },
                          label: { type: 'string' },
                        },
                      },
                    },
                    arrows: {
                      type: 'array',
                      maxItems: 3,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['from', 'to', 'label'],
                        properties: {
                          from: { type: 'number' },
                          to: { type: 'number' },
                          label: { type: 'string' },
                        },
                      },
                    },
                  },
                },
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'slope', 'intercept', 'highlightPoints'],
                  properties: {
                    kind: { type: 'string', enum: ['coordinate_plane'] },
                    caption: { type: 'string' },
                    slope: { type: 'number' },
                    intercept: { type: 'number' },
                    highlightPoints: {
                      type: 'array',
                      maxItems: 4,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['x', 'y', 'label'],
                        properties: {
                          x: { type: 'number' },
                          y: { type: 'number' },
                          label: { type: 'string' },
                        },
                      },
                    },
                  },
                },
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'columns', 'rows'],
                  properties: {
                    kind: { type: 'string', enum: ['compare_table'] },
                    caption: { type: 'string' },
                    columns: { type: 'array', minItems: 2, maxItems: 3, items: { type: 'string' } },
                    rows: {
                      type: 'array',
                      minItems: 2,
                      maxItems: 4,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['label', 'values'],
                        properties: {
                          label: { type: 'string' },
                          values: {
                            type: 'array',
                            minItems: 2,
                            maxItems: 3,
                            items: { type: 'string' },
                          },
                        },
                      },
                    },
                  },
                },
                {
                  type: 'object',
                  additionalProperties: false,
                  required: ['kind', 'caption', 'events'],
                  properties: {
                    kind: { type: 'string', enum: ['timeline'] },
                    caption: { type: 'string' },
                    events: {
                      type: 'array',
                      minItems: 2,
                      maxItems: 5,
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['marker', 'title', 'detail'],
                        properties: {
                          marker: { type: 'string' },
                          title: { type: 'string' },
                          detail: { type: 'string' },
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        textbook: {
          type: 'object',
          additionalProperties: false,
          required: ['title', 'body', 'formulaTex'],
          properties: {
            title: { type: 'string' },
            body: { type: 'string' },
            formulaTex: { type: ['string', 'null'] },
          },
        },
      },
    },
    nextStepHint: {
      type: 'object',
      additionalProperties: false,
      required: ['firstAction', 'checkQuestion'],
      properties: {
        firstAction: { type: 'string' },
        checkQuestion: { type: 'string' },
      },
    },
    miniTeacherPromptHint: { type: 'string' },
    answerPath: {
      type: 'object',
      additionalProperties: false,
      required: ['steps', 'finalAnswerTex'],
      properties: {
        steps: { type: 'array', minItems: 1, maxItems: 5, items: { type: 'string' } },
        finalAnswerTex: { type: 'string' },
      },
    },
  },
} as const;

export const MINI_TEACHER_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['understandingLevel', 'praise', 'gentleTip', 'summaryNote'],
  properties: {
    understandingLevel: { type: 'string', enum: ['mastered', 'almost', 'needs_review'] },
    praise: { type: 'string' },
    gentleTip: { type: ['string', 'null'] },
    summaryNote: { type: 'string' },
  },
} as const;

export const IMAGE_EXTRACTION_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: [
    'extractedProblemText',
    'extractedLearnerAttempt',
    'hasDiagram',
    'confidence',
    'containsPersonalInfoWarning',
  ],
  properties: {
    extractedProblemText: { type: 'string' },
    extractedLearnerAttempt: { type: ['string', 'null'] },
    hasDiagram: { type: 'boolean' },
    confidence: { type: 'number' },
    containsPersonalInfoWarning: { type: 'boolean' },
  },
} as const;

export const TWIN_CHALLENGE_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['problemText', 'hintText', 'answerPath'],
  properties: {
    problemText: { type: 'string' },
    hintText: { type: 'string' },
    answerPath: {
      type: 'object',
      additionalProperties: false,
      required: ['steps', 'finalAnswerTex'],
      properties: {
        steps: { type: 'array', minItems: 1, maxItems: 5, items: { type: 'string' } },
        finalAnswerTex: { type: 'string' },
      },
    },
  },
} as const;
