// Reference profiles, 0-100 per axis (poleB-ward). DRAFT ESTIMATES — flagged in the
// PRD as needing philosophical review before treating as ground truth.
// Axis poles: consequence_duty (Consequence→Duty), individual_community (Individual→Community),
//             realist_relativist (Realist→Relativist), reason_tradition (Reason→Tradition)
export const TRADITIONS = [
  {
    id: 'thomistic_natural_law',
    name: 'Thomistic Natural Law',
    description:
      'Rooted in Aquinas: morality is grounded in a rational, God-given natural order that human reason can discern. Objective, duty-laden, and deeply communal and traditional.',
    profile: { consequence_duty: 75, individual_community: 75, realist_relativist: 15, reason_tradition: 70 }
  },
  {
    id: 'kantian_deontology',
    name: 'Kantian Deontology',
    description:
      'Morality flows from universal duties derived by reason. An act is right if its principle could be willed as a universal law — regardless of consequences.',
    profile: { consequence_duty: 90, individual_community: 25, realist_relativist: 20, reason_tradition: 10 }
  },
  {
    id: 'act_utilitarianism',
    name: 'Act Utilitarianism',
    description:
      'The right act is whichever produces the greatest overall wellbeing in the specific situation. Consequences are everything.',
    profile: { consequence_duty: 5, individual_community: 20, realist_relativist: 30, reason_tradition: 15 }
  },
  {
    id: 'rule_utilitarianism',
    name: 'Rule Utilitarianism',
    description:
      'Right action follows the rules that, if generally adopted, produce the greatest overall wellbeing. Outcome-focused, but mediated by rules.',
    profile: { consequence_duty: 30, individual_community: 30, realist_relativist: 35, reason_tradition: 20 }
  },
  {
    id: 'divine_command',
    name: 'Divine Command Theory',
    description:
      'What is right is what God commands. Moral authority rests in divine revelation and tradition rather than independent human reason.',
    profile: { consequence_duty: 70, individual_community: 65, realist_relativist: 5, reason_tradition: 90 }
  },
  {
    id: 'humean_sentimentalism',
    name: 'Humean Sentimentalism',
    description:
      'Moral distinctions arise from feeling and sympathy rather than reason alone — “reason is, and ought only to be, the slave of the passions.”',
    profile: { consequence_duty: 25, individual_community: 35, realist_relativist: 80, reason_tradition: 30 }
  },
  {
    id: 'communitarian_virtue',
    name: 'Communitarian Virtue Ethics',
    description:
      'Morality is cultivated within communities and traditions through the virtues. The good life is bound up with shared practices, narratives, and roles.',
    profile: { consequence_duty: 55, individual_community: 85, realist_relativist: 25, reason_tradition: 65 }
  },
  {
    id: 'existentialist',
    name: 'Existentialist Ethics',
    description:
      'With no pre-given values, each individual must create meaning and take radical responsibility for their own freely chosen commitments.',
    profile: { consequence_duty: 40, individual_community: 10, realist_relativist: 85, reason_tradition: 5 }
  },
  {
    id: 'social_contract_liberalism',
    name: 'Social Contract Liberalism',
    description:
      'Moral and political norms derive from the agreements free, rational individuals would make to secure mutual benefit and protect liberty.',
    profile: { consequence_duty: 45, individual_community: 15, realist_relativist: 25, reason_tradition: 15 }
  }
]
