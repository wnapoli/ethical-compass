// 32 questions, 8 per axis, balanced 4 (+1) / 4 (-1) to control acquiescence bias.
// direction: +1 = agreement pulls toward poleB, -1 = agreement pulls toward poleA.
// Written to minimise repetition: each item varies its framing (concrete case,
// principle, or challenge) rather than restating the pole in different words.
export const QUESTIONS = [
  // ── consequence_duty  (poleA: Consequence, poleB: Duty) ──
  { id: 'q01', axisId: 'consequence_duty', direction: 1, text: 'A doctor should not quietly let one healthy patient die to transplant their organs into five who would otherwise perish.' },
  { id: 'q02', axisId: 'consequence_duty', direction: 1, text: 'If you gave someone your word, you should keep it even when something more useful comes up.' },
  { id: 'q03', axisId: 'consequence_duty', direction: 1, text: 'Betraying a person who trusted you is wrong even if the betrayal would help a great many strangers.' },
  { id: 'q04', axisId: 'consequence_duty', direction: 1, text: 'In judging an act, the principle behind it counts for more than the luck of how it turned out.' },
  { id: 'q05', axisId: 'consequence_duty', direction: -1, text: 'When the result is good enough, the methods used to reach it stop mattering very much.' },
  { id: 'q06', axisId: 'consequence_duty', direction: -1, text: 'Lying to a would-be attacker about where their victim is hiding is clearly the right thing to do.' },
  { id: 'q07', axisId: 'consequence_duty', direction: -1, text: 'A policy should be judged by the results it actually produces, not by the rules it happens to follow.' },
  { id: 'q08', axisId: 'consequence_duty', direction: -1, text: 'Faced with a hard decision, you should simply do whatever brings about the most overall good.' },

  // ── individual_community  (poleA: Individual, poleB: Community) ──
  { id: 'q09', axisId: 'individual_community', direction: 1, text: 'We inherit real obligations to family, country, and community that we never actually chose.' },
  { id: 'q10', axisId: 'individual_community', direction: 1, text: 'Someone who cuts all ties with their roots to "find themselves" usually loses something valuable.' },
  { id: 'q11', axisId: 'individual_community', direction: 1, text: 'People become who they are mainly through the communities that raise and shape them.' },
  { id: 'q12', axisId: 'individual_community', direction: 1, text: 'When personal freedom and the common good genuinely collide, the common good should sometimes win.' },
  { id: 'q13', axisId: 'individual_community', direction: -1, text: 'The central job of a just society is to protect each person’s freedom to live as they choose.' },
  { id: 'q14', axisId: 'individual_community', direction: -1, text: 'No one else — not your family, not society — gets to decide what counts as a good life for you.' },
  { id: 'q15', axisId: 'individual_community', direction: -1, text: 'When your conscience clashes with what your community expects, you should follow your conscience.' },
  { id: 'q16', axisId: 'individual_community', direction: -1, text: 'Staying true to yourself matters more than fitting neatly into any group.' },

  // ── realist_relativist  (poleA: Realist, poleB: Relativist) ──
  { id: 'q17', axisId: 'realist_relativist', direction: 1, text: 'A practice that strikes us as wrong may be genuinely right for a culture that embraces it.' },
  { id: 'q18', axisId: 'realist_relativist', direction: 1, text: '"Right" and "wrong" are labels human societies invent, not features built into the world.' },
  { id: 'q19', axisId: 'realist_relativist', direction: 1, text: 'When people disagree deeply about morality, often no fact of the matter settles who is correct.' },
  { id: 'q20', axisId: 'realist_relativist', direction: 1, text: 'Calling an action immoral really just voices how you feel about it.' },
  { id: 'q21', axisId: 'realist_relativist', direction: -1, text: 'Slavery was wrong even in the eras and places that saw nothing wrong with it.' },
  { id: 'q22', axisId: 'realist_relativist', direction: -1, text: 'Some moral claims are simply true, in much the way ordinary facts about the world are true.' },
  { id: 'q23', axisId: 'realist_relativist', direction: -1, text: 'If two cultures flatly contradict each other on a moral question, they cannot both be right.' },
  { id: 'q24', axisId: 'realist_relativist', direction: -1, text: 'Cruelty for its own sake would still be wrong even if the whole world came to applaud it.' },

  // ── reason_tradition  (poleA: Reason, poleB: Tradition) ──
  { id: 'q25', axisId: 'reason_tradition', direction: 1, text: 'Customs that have survived for centuries usually carry wisdom we would be rash to throw away.' },
  { id: 'q26', axisId: 'reason_tradition', direction: 1, text: 'On moral questions, the accumulated judgment of past generations deserves real deference.' },
  { id: 'q27', axisId: 'reason_tradition', direction: 1, text: 'When your own reasoning clashes with a long-standing moral teaching, it is wiser to doubt the reasoning first.' },
  { id: 'q28', axisId: 'reason_tradition', direction: 1, text: 'Sacred texts and inherited teachings are a trustworthy guide to how we ought to live.' },
  { id: 'q29', axisId: 'reason_tradition', direction: -1, text: 'A moral rule is only worth keeping if it can survive honest, open questioning.' },
  { id: 'q30', axisId: 'reason_tradition', direction: -1, text: '"We have always done it this way" is never, on its own, a good moral reason.' },
  { id: 'q31', axisId: 'reason_tradition', direction: -1, text: 'We should be willing to overturn any inherited custom once clear thinking shows it to be unjust.' },
  { id: 'q32', axisId: 'reason_tradition', direction: -1, text: 'An ordinary person can reason their own way to sound moral conclusions without relying on authority.' }
]
