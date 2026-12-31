import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import type { Content, TDocumentDefinitions, TableCell } from 'pdfmake/interfaces';
import {
  ARCHITECTURE_PILLARS,
  ARCHITECTURE_SECTION,
  BRIEF_META,
  CLOSING_SECTION,
  COMPARISON_DATA,
  CREDENTIALS,
  CREDENTIALS_NOTE,
  CREDENTIALS_TITLE,
  EVIDENCE_CASES,
  EVIDENCE_SECTION,
  GATE_STEPS,
  HERO_IMAGE,
  HERO_METRICS,
  ROADMAP_SECTION,
  SECTORS_SECTION,
  SECTOR_PACKAGES,
  THESIS_SECTION,
  TRAINING_LAYERS,
  type LanguageMode,
  type LocalizedText,
} from '../data/briefContent';

const INK = '#0F172A';
const FOREST = '#0F5132';
const BODY = '#1E293B';
const MUTED = '#64748B';
const LINE = '#CBD5E1';
const LINE_SOFT = '#E2E8F0';
const SURFACE = '#F3F5F6';

let fontsRegistered = false;

function ensurePdfFonts() {
  if (fontsRegistered) return;
  const fontsObj = pdfFonts as unknown as Record<string, unknown>;
  const vfs =
    fontsObj && 'pdfMake' in fontsObj
      ? (fontsObj.pdfMake as { vfs: Record<string, string> }).vfs
      : (fontsObj as Record<string, string>);
  pdfMake.addVirtualFileSystem(vfs);
  fontsRegistered = true;
}

async function fetchImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function t(text: LocalizedText, mode: LanguageMode): string {
  return mode === 'en' ? text.en : text.tr;
}

function biParagraph(
  text: LocalizedText,
  mode: LanguageMode,
  marginBottom = 8,
): Content {
  if (mode !== 'both') {
    return {
      text: mode === 'en' ? text.en : text.tr,
      style: 'body',
      margin: [0, 0, 0, marginBottom],
    };
  }
  return {
    columns: [
      {
        width: '48.5%',
        stack: [
          { text: 'TR', style: 'langTag' },
          { text: text.tr, style: 'body' },
        ],
      },
      { width: '3%', text: '' },
      {
        width: '48.5%',
        stack: [
          { text: 'EN', style: 'langTag' },
          { text: text.en, style: 'bodyMuted' },
        ],
      },
    ],
    margin: [0, 0, 0, marginBottom],
  };
}

function sectionHeader(
  heading: LocalizedText,
  subheading: LocalizedText,
  mode: LanguageMode,
  marginTop = 14,
): Content {
  const stack: Content[] = [
    {
      canvas: [
        { type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.75, lineColor: INK },
      ],
      margin: [0, marginTop, 0, 8],
    },
    { text: t(heading, mode), style: 'h2' },
  ];
  if (mode === 'both') {
    stack.push({ text: heading.en, style: 'h2En' });
  }
  stack.push({ text: t(subheading, mode), style: 'leadSmall', margin: [0, 3, 0, 10] });
  return { stack };
}

export function getPdfFilename(mode: LanguageMode): string {
  if (mode === 'tr') return 'Banglades-Donusumu-Yonetici-Ozeti-TR.pdf';
  if (mode === 'en') return 'Bangladesh-Transformation-Executive-Summary-EN.pdf';
  return 'Banglades-Donusumu-Yonetici-Ozeti-TR-EN.pdf';
}

export async function downloadExecutiveSummaryPdf(mode: LanguageMode): Promise<void> {
  ensurePdfFonts();
  const single = mode === 'en' ? 'en' : 'tr';
  const heroDataUrl = await fetchImageAsDataUrl(HERO_IMAGE);

  const metricsCells: TableCell[] = HERO_METRICS.map((m) => ({
    stack: [
      { text: t(m.value, mode), fontSize: 13.5, bold: true, color: FOREST, margin: [0, 0, 0, 2] },
      { text: t(m.label, mode), fontSize: 8.5, bold: true, color: INK, margin: [0, 0, 0, 1] },
      { text: t(m.context, mode), fontSize: 7.5, color: MUTED },
    ],
    margin: [6, 8, 6, 8],
  }));

  const comparisonRows: TableCell[][] = [
    [
      { text: single === 'en' ? 'Dimension' : 'Boyut', style: 'tableHeader' },
      { text: t(COMPARISON_DATA.traditionalLabel, mode), style: 'tableHeader' },
      { text: t(COMPARISON_DATA.adaptiveLabel, mode), style: 'tableHeaderForest' },
    ],
    [
      {
        text: single === 'en' ? 'Total Duration' : 'Toplam Süre',
        style: 'cellBold',
      },
      {
        text: single === 'en' ? '36 months (sequential)' : '36 ay (ardışık)',
        style: 'cell',
      },
      {
        text: single === 'en' ? '6 months (-83%, parallel)' : '6 ay (-%83, paralel)',
        style: 'cellForest',
      },
    ],
    [
      {
        text: single === 'en' ? 'Requirements Budget' : 'Gereksinim Analizi Payı',
        style: 'cellBold',
      },
      {
        text: single === 'en' ? 'Underfunded → late rework' : 'Düşük → geç revizyon maliyeti',
        style: 'cell',
      },
      {
        text: single === 'en' ? '~30% upfront discipline' : 'Önceden ayrılan ~%30 bütçe disiplini',
        style: 'cellForest',
      },
    ],
    [
      {
        text: single === 'en' ? 'Design Approach' : 'Tasarım Yaklaşımı',
        style: 'cellBold',
      },
      {
        text: single === 'en' ? 'Blank-slate, HW-first silos' : 'Sıfırdan tasarım, donanım odaklı',
        style: 'cell',
      },
      {
        text:
          single === 'en'
            ? 'ArchEvolve + HW-SW co-design + templates'
            : 'ArchEvolve + donanım-yazılım eş tasarım',
        style: 'cellForest',
      },
    ],
    [
      {
        text: single === 'en' ? 'Contract & Handover' : 'Sözleşme ve Devir',
        style: 'cellBold',
      },
      {
        text: single === 'en' ? 'Report delivery only' : 'Rapor teslimiyle sınırlı',
        style: 'cell',
      },
      {
        text:
          single === 'en'
            ? 'Milestone payments + verified autonomy'
            : 'Onaylı teslimat ödemesi + bağımsız işletme',
        style: 'cellForest',
      },
    ],
  ];

  const pillarBlocks: Content[] = ARCHITECTURE_PILLARS.map((pillar) => ({
    table: {
      widths: ['*'],
      body: [
        [
          {
            fillColor: SURFACE,
            margin: [8, 8, 8, 8],
            stack: [
              { text: `${pillar.index} · ${t(pillar.subtitle, mode)}`, style: 'kicker' },
              { text: t(pillar.title, mode), style: 'cardTitle' },
              ...(mode === 'both' ? [{ text: pillar.title.en, style: 'cardSubtitleEn' }] : []),
              { text: t(pillar.summary, mode), style: 'bodySmall', margin: [0, 4, 0, 4] },
              ...(mode === 'both'
                ? [{ text: pillar.summary.en, style: 'bodySmallMuted', margin: [0, 0, 0, 4] as [number, number, number, number] }]
                : []),
              { text: t(pillar.highlight, mode), fontSize: 8, bold: true, color: FOREST },
            ],
          },
        ],
      ],
    },
    layout: 'noBorders',
  }));

  const credentialRows: TableCell[][] = [
    [
      { text: single === 'en' ? 'Organization' : 'Kurum', style: 'tableHeader' },
      { text: single === 'en' ? 'Domain' : 'Alan', style: 'tableHeader' },
      { text: single === 'en' ? 'Summary & Relevance' : 'Deneyim ve Bangladeş Karşılığı', style: 'tableHeader' },
    ],
    ...CREDENTIALS.map((cred) => [
      { text: cred.organization, style: 'cellBold' },
      { text: t(cred.domain, mode), style: 'cellMuted' },
      {
        stack: [
          { text: t(cred.summary, mode), style: 'cell' },
          ...(mode === 'both'
            ? [{ text: cred.summary.en, fontSize: 7.5, color: MUTED, margin: [0, 2, 0, 0] as [number, number, number, number] }]
            : []),
          { text: t(cred.relevance, mode), fontSize: 7.5, bold: true, color: FOREST, margin: [0, 2, 0, 0] as [number, number, number, number] },
        ],
      },
    ]),
  ];

  const sectorBlocks: Content[] = SECTOR_PACKAGES.map((sector) => ({
    unbreakable: true,
    margin: [0, 0, 0, 12],
    stack: [
      {
        canvas: [
          { type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: LINE },
        ],
        margin: [0, 0, 0, 6],
      },
      {
        columns: [
          {
            width: '65%',
            stack: [
              { text: `${sector.index} · ${t(sector.framework, mode)}`, style: 'kicker' },
              { text: t(sector.name, mode), style: 'h3' },
              ...(mode === 'both' ? [{ text: sector.name.en, style: 'cardSubtitleEn' }] : []),
            ],
          },
          {
            width: '35%',
            alignment: 'right',
            text: sector.metrics.map((m) => `${m.value} (${t(m.label, mode)})`).join('\n'),
            fontSize: 7.5,
            bold: true,
            color: FOREST,
            lineHeight: 1.35,
          },
        ],
        margin: [0, 0, 0, 5],
      },
      {
        text: [
          { text: `${t(SECTORS_SECTION.challengeLabel, mode)}: `, bold: true, color: INK },
          t(sector.challenge, mode),
        ],
        style: 'bodySmall',
        margin: [0, 0, 0, 3],
      },
      ...(mode === 'both'
        ? [
            {
              text: sector.challenge.en,
              style: 'bodySmallMuted',
              margin: [0, 0, 0, 4] as [number, number, number, number],
            },
          ]
        : []),
      {
        ul: sector.deliverables.map((d) =>
          mode === 'both' ? `${d.tr}  —  ${d.en}` : t(d, mode),
        ),
        fontSize: 8.1,
        color: BODY,
        lineHeight: 1.32,
        margin: [0, 2, 0, 4],
      },
      {
        text: [
          { text: `${t(SECTORS_SECTION.proofLabel, mode)}: `, bold: true, color: FOREST },
          t(sector.proofAnchor, mode),
        ],
        fontSize: 8,
        color: BODY,
      },
    ],
  }));

  const evidenceRows: TableCell[][] = [
    [
      { text: t(EVIDENCE_SECTION.columns.example, mode), style: 'tableHeader' },
      { text: t(EVIDENCE_SECTION.columns.area, mode), style: 'tableHeader' },
      { text: t(EVIDENCE_SECTION.columns.outcome, mode), style: 'tableHeader' },
    ],
    ...EVIDENCE_CASES.map((row) => [
      {
        stack: [
          { text: row.example, style: 'cellBold' },
          { text: t(row.pattern, mode), fontSize: 7, color: FOREST, margin: [0, 1, 0, 0] as [number, number, number, number] },
        ],
      },
      { text: t(row.area, mode), style: 'cellMuted' },
      {
        stack: [
          { text: t(row.outcome, mode), style: 'cell' },
          ...(mode === 'both'
            ? [{ text: row.outcome.en, fontSize: 7.4, color: MUTED, margin: [0, 1.5, 0, 0] as [number, number, number, number] }]
            : []),
        ],
      },
    ]),
  ];

  const gateRows: TableCell[][] = [
    [
      { text: single === 'en' ? 'Month' : 'Ay', style: 'tableHeader' },
      { text: single === 'en' ? 'Gate & Title' : 'Kapı ve Başlık', style: 'tableHeader' },
      { text: t(ROADMAP_SECTION.detailLabels.deliverable, mode), style: 'tableHeader' },
      { text: t(ROADMAP_SECTION.detailLabels.payment, mode), style: 'tableHeaderForest' },
    ],
    ...GATE_STEPS.map((g) => [
      { text: t(g.month, mode), fontSize: 8, bold: true, color: FOREST },
      {
        stack: [
          { text: `0${g.gate}. ${t(g.title, mode)}`, style: 'cellBold' },
          ...(mode === 'both'
            ? [{ text: g.title.en, fontSize: 7.2, color: MUTED }]
            : []),
        ],
      },
      {
        stack: [
          { text: t(g.deliverable, mode), style: 'cell' },
          ...(mode === 'both'
            ? [{ text: g.deliverable.en, fontSize: 7.1, color: MUTED, margin: [0, 1, 0, 0] as [number, number, number, number] }]
            : []),
        ],
      },
      { text: t(g.paymentTrigger, mode), style: 'cellForest' },
    ]),
  ];

  const trainingBlocks: Content[] = TRAINING_LAYERS.map((layer) => ({
    table: {
      widths: ['*'],
      body: [
        [
          {
            fillColor: SURFACE,
            margin: [7, 7, 7, 7],
            stack: [
              { text: `${layer.index} · ${t(layer.phase, mode)}`, style: 'kicker' },
              { text: t(layer.title, mode), style: 'cardTitle' },
              { text: t(layer.summary, mode), style: 'bodySmall', margin: [0, 3, 0, 3] },
              { text: t(layer.outcome, mode), fontSize: 7.8, bold: true, color: FOREST },
            ],
          },
        ],
      ],
    },
    layout: 'noBorders',
  }));

  const docDefinition: TDocumentDefinitions = {
    pageSize: 'A4',
    pageMargins: [40, 52, 40, 44],
    info: {
      title:
        mode === 'en'
          ? 'Bangladesh Transformation — Executive Summary'
          : 'Bangladeş Dönüşümü — Yönetici Özeti',
      author: 'Dr. Ali Cem Başarır / ArchEvolve',
      subject: 'Adaptive Transformation Architecture & 6-Month Structuring Model',
    },
    header: (currentPage: number) => {
      if (currentPage === 1) return null;
      return {
        margin: [40, 20, 40, 0],
        columns: [
          {
            text:
              single === 'en'
                ? 'BANGLADESH 2030 · EXECUTIVE SUMMARY'
                : 'BANGLADEŞ 2030 · YÖNETİCİ ÖZETİ',
            fontSize: 7.5,
            bold: true,
            color: MUTED,
            characterSpacing: 0.6,
          },
          {
            text: mode === 'both' ? 'TR · EN' : mode.toUpperCase(),
            fontSize: 7.5,
            color: MUTED,
            alignment: 'right',
          },
        ],
      };
    },
    footer: (currentPage: number, pageCount: number) => ({
      margin: [40, 12, 40, 0],
      columns: [
        {
          text: 'Dr. Ali Cem Başarır · ArchEvolve · Strategic Brief (2026)',
          fontSize: 7.5,
          color: MUTED,
        },
        {
          text: `${currentPage} / ${pageCount}`,
          fontSize: 7.5,
          color: MUTED,
          alignment: 'right',
        },
      ],
    }),
    content: [
      // Page 1 Cover Header
      {
        text: t(BRIEF_META.kicker, mode).toUpperCase(),
        fontSize: 8,
        bold: true,
        color: FOREST,
        characterSpacing: 0.7,
        margin: [0, 0, 0, 8],
      },
      {
        text: t(BRIEF_META.title, mode),
        fontSize: 22,
        bold: true,
        color: INK,
        lineHeight: 1.15,
        margin: [0, 0, 0, mode === 'both' ? 4 : 10],
      },
      ...(mode === 'both'
        ? [
            {
              text: BRIEF_META.title.en,
              fontSize: 13.5,
              italics: true,
              color: MUTED,
              lineHeight: 1.2,
              margin: [0, 0, 0, 12] as [number, number, number, number],
            },
          ]
        : []),
      biParagraph(BRIEF_META.lead, mode, 12),

      ...(heroDataUrl
        ? [
            {
              image: heroDataUrl,
              width: 515,
              margin: [0, 2, 0, 4] as [number, number, number, number],
            },
            {
              text:
                mode === 'both'
                  ? `${BRIEF_META.heroCaption.tr} — ${BRIEF_META.heroCaption.en}`
                  : t(BRIEF_META.heroCaption, mode),
              fontSize: 7.5,
              italics: true,
              color: MUTED,
              margin: [0, 0, 0, 12] as [number, number, number, number],
            },
          ]
        : []),

      // 4-Column Key Metrics Table
      {
        table: {
          widths: ['25%', '25%', '25%', '25%'],
          body: [metricsCells],
        },
        layout: {
          hLineWidth: (i: number) => (i === 0 || i === 1 ? 0.75 : 0),
          vLineWidth: (i: number) => (i > 0 && i < 4 ? 0.5 : 0),
          hLineColor: () => INK,
          vLineColor: () => LINE_SOFT,
        },
        margin: [0, 0, 0, 12],
      },

      // Section 01: Core Thesis
      sectionHeader(THESIS_SECTION.heading, THESIS_SECTION.subheading, mode, 6),
      biParagraph(THESIS_SECTION.paragraph1, mode, 8),
      biParagraph(THESIS_SECTION.paragraph2, mode, 10),

      // Pull quote
      {
        table: {
          widths: ['*'],
          body: [
            [
              {
                stack: [
                  {
                    text: t(THESIS_SECTION.pullQuote, mode),
                    fontSize: 11,
                    italics: true,
                    color: INK,
                    alignment: 'center',
                    lineHeight: 1.35,
                  },
                  ...(mode === 'both'
                    ? [
                        {
                          text: THESIS_SECTION.pullQuote.en,
                          fontSize: 9.2,
                          italics: true,
                          color: MUTED,
                          alignment: 'center' as const,
                          margin: [0, 4, 0, 0] as [number, number, number, number],
                        },
                      ]
                    : []),
                  {
                    text: t(THESIS_SECTION.pullQuoteMeta, mode).toUpperCase(),
                    fontSize: 7,
                    color: MUTED,
                    alignment: 'center',
                    margin: [0, 6, 0, 0],
                  },
                ],
                margin: [18, 10, 18, 10],
              },
            ],
          ],
        },
        layout: {
          hLineWidth: () => 0.75,
          vLineWidth: () => 0,
          hLineColor: () => LINE,
        },
        margin: [0, 2, 0, 12],
      },

      // Timeline Comparison Table
      {
        pageBreak: 'before',
        text: t(COMPARISON_DATA.title, mode),
        style: 'h3',
        margin: [0, 0, 0, 4],
      },
      {
        text: t(COMPARISON_DATA.subtitle, mode),
        style: 'leadSmall',
        margin: [0, 0, 0, 8],
      },
      {
        table: {
          headerRows: 1,
          widths: ['24%', '36%', '40%'],
          body: comparisonRows,
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0,
          hLineColor: (i: number) => (i <= 1 ? INK : LINE_SOFT),
          fillColor: (i: number) => (i === 0 ? SURFACE : null),
          paddingTop: () => 6,
          paddingBottom: () => 6,
          paddingLeft: () => 6,
          paddingRight: () => 6,
        },
        margin: [0, 0, 0, 14],
      },

      // Section 02: Architecture & Credentials
      sectionHeader(ARCHITECTURE_SECTION.heading, ARCHITECTURE_SECTION.subheading, mode, 4),
      {
        columns: [
          { width: '32%', stack: [pillarBlocks[0]] },
          { width: '2%', text: '' },
          { width: '32%', stack: [pillarBlocks[1]] },
          { width: '2%', text: '' },
          { width: '32%', stack: [pillarBlocks[2]] },
        ],
        margin: [0, 0, 0, 14],
      },
      {
        text: t(CREDENTIALS_TITLE, mode),
        style: 'h3',
        margin: [0, 4, 0, 2],
      },
      {
        text: t(CREDENTIALS_NOTE, mode),
        style: 'bodySmallMuted',
        margin: [0, 0, 0, 8],
      },
      {
        table: {
          headerRows: 1,
          widths: ['22%', '20%', '58%'],
          body: credentialRows,
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0,
          hLineColor: (i: number) => (i <= 1 ? INK : LINE_SOFT),
          fillColor: (i: number) => (i === 0 ? SURFACE : null),
          paddingTop: () => 6,
          paddingBottom: () => 6,
          paddingLeft: () => 6,
          paddingRight: () => 6,
        },
      },

      // Section 03: Sectoral Packages (New Page)
      {
        pageBreak: 'before',
        stack: [
          sectionHeader(SECTORS_SECTION.heading, SECTORS_SECTION.subheading, mode, 0),
          ...sectorBlocks,
        ],
      },

      // Section 04: Proven Turkish Evidence (New Page)
      {
        pageBreak: 'before',
        stack: [
          sectionHeader(EVIDENCE_SECTION.heading, EVIDENCE_SECTION.subheading, mode, 0),
          {
            table: {
              headerRows: 1,
              widths: ['24%', '20%', '56%'],
              body: evidenceRows,
            },
            layout: {
              hLineWidth: () => 0.5,
              vLineWidth: () => 0,
              hLineColor: (i: number) => (i <= 1 ? INK : LINE_SOFT),
              fillColor: (i: number) => (i === 0 ? SURFACE : null),
              paddingTop: () => 5.5,
              paddingBottom: () => 5.5,
              paddingLeft: () => 6,
              paddingRight: () => 6,
            },
            margin: [0, 0, 0, 14],
          },

          // Section 05: 6-Month Stage-Gate Model
          sectionHeader(ROADMAP_SECTION.heading, ROADMAP_SECTION.subheading, mode, 6),
          {
            table: {
              headerRows: 1,
              widths: ['10%', '26%', '36%', '28%'],
              body: gateRows,
            },
            layout: {
              hLineWidth: () => 0.5,
              vLineWidth: () => 0,
              hLineColor: (i: number) => (i <= 1 ? INK : LINE_SOFT),
              fillColor: (i: number) => (i === 0 ? SURFACE : null),
              paddingTop: () => 5,
              paddingBottom: () => 5,
              paddingLeft: () => 5,
              paddingRight: () => 5,
            },
            margin: [0, 0, 0, 12],
          },

          {
            text: t(ROADMAP_SECTION.trainingHeading, mode),
            style: 'h3',
            margin: [0, 2, 0, 6],
          },
          {
            columns: [
              { width: '32%', stack: [trainingBlocks[0]] },
              { width: '2%', text: '' },
              { width: '32%', stack: [trainingBlocks[1]] },
              { width: '2%', text: '' },
              { width: '32%', stack: [trainingBlocks[2]] },
            ],
            margin: [0, 0, 0, 12],
          },

          // Section 06: Closing Recommendation Dark Band
          {
            unbreakable: true,
            table: {
              widths: ['*'],
              body: [
                [
                  {
                    fillColor: INK,
                    margin: [14, 12, 14, 12],
                    stack: [
                      {
                        text: t(CLOSING_SECTION.heading, mode),
                        fontSize: 12.5,
                        bold: true,
                        color: '#FFFFFF',
                        margin: [0, 0, 0, 5],
                      },
                      {
                        text: t(CLOSING_SECTION.body, mode),
                        fontSize: 8.5,
                        color: '#E2E8F0',
                        lineHeight: 1.4,
                        margin: [0, 0, 0, mode === 'both' ? 4 : 6],
                      },
                      ...(mode === 'both'
                        ? [
                            {
                              text: CLOSING_SECTION.body.en,
                              fontSize: 7.8,
                              color: '#CBD5E1',
                              lineHeight: 1.38,
                              margin: [0, 0, 0, 6] as [number, number, number, number],
                            },
                          ]
                        : []),
                      {
                        text: t(CLOSING_SECTION.outcome, mode),
                        fontSize: 8.2,
                        bold: true,
                        color: '#A7F3D0',
                        margin: [0, 2, 0, 5],
                      },
                      {
                        text: `${t(CLOSING_SECTION.referencesLabel, mode)}: ${CLOSING_SECTION.references}`,
                        fontSize: 7.2,
                        color: '#94A3B8',
                      },
                    ],
                  },
                ],
              ],
            },
            layout: 'noBorders',
          },
        ],
      },
    ],
    defaultStyle: {
      font: 'Roboto',
      fontSize: 9,
      color: BODY,
      lineHeight: 1.35,
    },
    styles: {
      kicker: { fontSize: 7, bold: true, color: MUTED, margin: [0, 0, 0, 2] },
      langTag: { fontSize: 6.8, bold: true, color: FOREST, margin: [0, 0, 0, 2] },
      h2: { fontSize: 14, bold: true, color: INK, lineHeight: 1.2 },
      h2En: { fontSize: 10, italics: true, color: MUTED, margin: [0, 1, 0, 2] },
      h3: { fontSize: 11, bold: true, color: INK, lineHeight: 1.25 },
      leadSmall: { fontSize: 8.4, color: MUTED, lineHeight: 1.35 },
      body: { fontSize: 8.6, color: BODY, lineHeight: 1.42 },
      bodyMuted: { fontSize: 8.3, color: MUTED, lineHeight: 1.4 },
      bodySmall: { fontSize: 8, color: BODY, lineHeight: 1.36 },
      bodySmallMuted: { fontSize: 7.5, color: MUTED, lineHeight: 1.34 },
      cardTitle: { fontSize: 9.5, bold: true, color: INK, lineHeight: 1.25 },
      cardSubtitleEn: { fontSize: 7.8, italics: true, color: MUTED, margin: [0, 1, 0, 0] },
      tableHeader: { fontSize: 7.8, bold: true, color: INK },
      tableHeaderForest: { fontSize: 7.8, bold: true, color: FOREST },
      cell: { fontSize: 7.9, color: BODY, lineHeight: 1.32 },
      cellBold: { fontSize: 8, bold: true, color: INK, lineHeight: 1.3 },
      cellMuted: { fontSize: 7.8, color: MUTED, lineHeight: 1.3 },
      cellForest: { fontSize: 7.8, bold: true, color: FOREST, lineHeight: 1.3 },
    },
  };

  await pdfMake.createPdf(docDefinition).download(getPdfFilename(mode));
}
