/**
 * Grants eligibility logic (MVP).
 * GUIDANCE ONLY: Use wording "may qualify".
 *
 * Inputs (normalized):
 * age_group: UNDER_18 | AGE_18_59 | AGE_60_PLUS
 * employed: YES | NO | INFORMAL
 * income_band: NONE | LT_1000 | 1000_2000 | GT_2000
 * children_count: 0 | 1 | 3 (3 represents 3+)
 * disabled_confirmed: true | false
 * status: SA_CITIZEN | PR_REFUGEE | OTHER
 */
function evaluateGrants(input) {
  const ageGroup = input.age_group || '';
  const employed = input.employed || '';
  const incomeBand = input.income_band || '';
  const kids = Number.isFinite(input.children_count) ? input.children_count : parseInt(String(input.children_count || '0'), 10);
  const disabled = Boolean(input.disabled_confirmed);
  const status = input.status || '';

  const hasValidStatus = (status === 'SA_CITIZEN' || status === 'PR_REFUGEE');
  const isHighIncome = (incomeBand === 'GT_2000');

  const results = [];

  // Child Support Grant (CSG)
  if (hasValidStatus && !isHighIncome && kids > 0) {
    results.push({
      code: 'CSG',
      title: 'Child Support Grant',
      why: 'You indicated you have children under 18 in your care and your income is low.',
      checklist: [
        'ID / residency documents for caregiver',
        'Birth certificate(s) for the child(ren)',
        'Proof of income (if applicable)',
        'Banking details (if required by the channel used)',
      ],
      applyLinks: [
        { label: 'SASSA Official Website', href: 'https://www.sassa.gov.za/' },
        { label: 'Gov.za Portal', href: 'https://www.gov.za/' },
      ],
    });
  }

  // Older Persons Grant (Old Age)
  if (hasValidStatus && !isHighIncome && ageGroup === 'AGE_60_PLUS') {
    results.push({
      code: 'OAG',
      title: 'Older Persons Grant (Old Age Grant)',
      why: 'You indicated you are 60 or older and your income is low.',
      checklist: [
        'ID / residency documents',
        'Proof of address (if requested)',
        'Proof of income/assets (means test may apply)',
      ],
      applyLinks: [
        { label: 'SASSA Official Website', href: 'https://www.sassa.gov.za/' },
        { label: 'Gov.za Portal', href: 'https://www.gov.za/' },
      ],
    });
  }

  // Disability Grant
  if (hasValidStatus && !isHighIncome && ageGroup === 'AGE_18_59' && disabled) {
    results.push({
      code: 'DG',
      title: 'Disability Grant',
      why: 'You indicated a confirmed disability, you are 18–59, and your income is low.',
      checklist: [
        'Medical assessment / proof of disability (as required by SASSA)',
        'ID / residency documents',
        'Proof of income/assets (means test may apply)',
      ],
      applyLinks: [
        { label: 'SASSA Official Website', href: 'https://www.sassa.gov.za/' },
        { label: 'Gov.za Portal', href: 'https://www.gov.za/' },
      ],
    });
  }

  // SRD (R350) — MVP: 18–59, not formally employed, low-ish income, valid status
  if (hasValidStatus && !isHighIncome && ageGroup === 'AGE_18_59' && employed !== 'YES') {
    results.push({
      code: 'SRD',
      title: 'SRD Grant (R350)',
      why: 'You indicated you are 18–59, not formally employed, and have low or no income.',
      checklist: [
        'Not formally employed',
        'Valid ID / residency documents',
        'Follow the current SRD process (official portal)',
      ],
      applyLinks: [
        { label: 'SRD Portal', href: 'https://srd.sassa.gov.za/' },
        { label: 'SASSA Official Website', href: 'https://www.sassa.gov.za/' },
      ],
    });
  }

  if (results.length === 0) {
    const reason = (!hasValidStatus)
      ? 'This tool currently supports South African citizens and permanent residents/refugees only.'
      : 'Based on the information you provided, we could not match you to one of the grants included in this tool.';
    results.push({
      code: 'NONE',
      title: 'No grant matched your answers',
      why: reason,
      checklist: [
        'Double-check your answers and try again',
        'Confirm requirements on official channels (SASSA / Gov.za)',
        'Rules can change; official channels will confirm the latest criteria',
      ],
      applyLinks: [
        { label: 'SASSA Official Website', href: 'https://www.sassa.gov.za/' },
        { label: 'Gov.za Portal', href: 'https://www.gov.za/' },
      ],
    });
  }

  return results;
}
