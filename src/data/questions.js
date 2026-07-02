// 32 questions, 8 per axis, balanced 4 (+1) / 4 (-1) to control acquiescence bias.
// direction: +1 = agreement pulls toward poleB, -1 = agreement pulls toward poleA.
export const QUESTIONS = [
  // ── consequence_duty  (poleA: Consequence, poleB: Duty) ──
  { id: 'q01', axisId: 'consequence_duty', direction: 1, text: 'Some actions are simply wrong, no matter how much good might come from them.' },
  { id: 'q02', axisId: 'consequence_duty', direction: 1, text: 'Keeping a promise matters even when breaking it would produce a better result.' },
  { id: 'q03', axisId: 'consequence_duty', direction: 1, text: 'There are moral rules that should never be broken, whatever the consequences.' },
  { id: 'q04', axisId: 'consequence_duty', direction: 1, text: 'The intention behind an act matters more than how it happens to turn out.' },
  { id: 'q05', axisId: 'consequence_duty', direction: -1, text: 'Whether an action is right depends entirely on its results.' },
  { id: 'q06', axisId: 'consequence_duty', direction: -1, text: 'A lie that prevents serious harm is the right thing to do.' },
  { id: 'q07', axisId: 'consequence_duty', direction: -1, text: 'Any rule should be broken when doing so leads to a clearly better outcome.' },
  { id: 'q08', axisId: 'consequence_duty', direction: -1, text: 'The morality of an act is measured by how much wellbeing it produces.' },

  // ── individual_community  (poleA: Individual, poleB: Community) ──
  { id: 'q09', axisId: 'individual_community', direction: 1, text: 'A person’s duties to their community can rightly outweigh their personal desires.' },
  { id: 'q10', axisId: 'individual_community', direction: 1, text: 'We owe real loyalty to the groups and traditions that shaped us.' },
  { id: 'q11', axisId: 'individual_community', direction: 1, text: 'Moral values are best understood as belonging to communities, not lone individuals.' },
  { id: 'q12', axisId: 'individual_community', direction: 1, text: 'The good of the group should sometimes take priority over individual freedom.' },
  { id: 'q13', axisId: 'individual_community', direction: -1, text: 'Individual liberty is the highest moral and political value.' },
  { id: 'q14', axisId: 'individual_community', direction: -1, text: 'Each person should be free to define the good life for themselves.' },
  { id: 'q15', axisId: 'individual_community', direction: -1, text: 'No community has the right to override an individual’s conscience.' },
  { id: 'q16', axisId: 'individual_community', direction: -1, text: 'My primary moral responsibility is to live authentically as myself.' },

  // ── realist_relativist  (poleA: Realist, poleB: Relativist) ──
  { id: 'q17', axisId: 'realist_relativist', direction: 1, text: 'Moral truths are relative to culture rather than universal.' },
  { id: 'q18', axisId: 'realist_relativist', direction: 1, text: 'What is right in one society can be genuinely right for them and wrong for us.' },
  { id: 'q19', axisId: 'realist_relativist', direction: 1, text: 'Moral judgments are ultimately expressions of preference or feeling.' },
  { id: 'q20', axisId: 'realist_relativist', direction: 1, text: 'There are no moral facts that hold independently of what people believe.' },
  { id: 'q21', axisId: 'realist_relativist', direction: -1, text: 'Some things are objectively wrong regardless of what any culture believes.' },
  { id: 'q22', axisId: 'realist_relativist', direction: -1, text: 'Moral truths exist independently of human opinion.' },
  { id: 'q23', axisId: 'realist_relativist', direction: -1, text: 'If two cultures disagree about a moral question, at least one of them is mistaken.' },
  { id: 'q24', axisId: 'realist_relativist', direction: -1, text: 'Cruelty would still be wrong even if everyone came to approve of it.' },

  // ── reason_tradition  (poleA: Reason, poleB: Tradition) ──
  { id: 'q25', axisId: 'reason_tradition', direction: 1, text: 'Inherited traditions carry moral wisdom that reason alone cannot supply.' },
  { id: 'q26', axisId: 'reason_tradition', direction: 1, text: 'We should trust long-standing authority and custom on moral matters.' },
  { id: 'q27', axisId: 'reason_tradition', direction: 1, text: 'Received wisdom is a more reliable moral guide than individual reasoning.' },
  { id: 'q28', axisId: 'reason_tradition', direction: 1, text: 'Sacred or traditional teachings should guide our moral choices.' },
  { id: 'q29', axisId: 'reason_tradition', direction: -1, text: 'Moral questions should be settled by reason and evidence, not tradition.' },
  { id: 'q30', axisId: 'reason_tradition', direction: -1, text: 'No moral belief should be accepted on authority alone; it must withstand scrutiny.' },
  { id: 'q31', axisId: 'reason_tradition', direction: -1, text: 'We should revise inherited customs whenever reason shows them to be flawed.' },
  { id: 'q32', axisId: 'reason_tradition', direction: -1, text: 'Each person can work out right and wrong through careful thinking.' }
]
