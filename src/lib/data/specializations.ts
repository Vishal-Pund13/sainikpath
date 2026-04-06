export const SPECIALIZATIONS = [
  'Geopolitics',
  'Defence & Security',
  'SSB Prep',
  'Current Affairs & GK',
  'Psychology & PPDT',
  'Indian Military History',
  'Naval / Maritime Strategy',
  'Air Power & Aerospace',
  'Border Conflicts & Strategic Affairs',
  'Leadership & Personality Development',
] as const

export type Specialization = (typeof SPECIALIZATIONS)[number]

export const SPEC_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  'Geopolitics':                          { bg: '#EAF3DE', text: '#27500A', border: '#97C459' },
  'Defence & Security':                   { bg: '#FAECE7', text: '#712B13', border: '#F0997B' },
  'SSB Prep':                             { bg: '#E6F1FB', text: '#0C447C', border: '#85B7EB' },
  'Current Affairs & GK':                 { bg: '#FAEEDA', text: '#633806', border: '#EF9F27' },
  'Psychology & PPDT':                    { bg: '#EEEDFE', text: '#3C3489', border: '#AFA9EC' },
  'Indian Military History':              { bg: '#F1EFE8', text: '#444441', border: '#B4B2A9' },
  'Naval / Maritime Strategy':            { bg: '#E1F5EE', text: '#085041', border: '#5DCAA5' },
  'Air Power & Aerospace':                { bg: '#EAF0FC', text: '#1A3A7C', border: '#7AAAE8' },
  'Border Conflicts & Strategic Affairs': { bg: '#FAECE7', text: '#712B13', border: '#F0997B' },
  'Leadership & Personality Development': { bg: '#FBEAF0', text: '#72243E', border: '#ED93B1' },
}

/** Inline pill style for a given specialization */
export function specStyle(name: string) {
  const c = SPEC_COLORS[name] ?? { bg: '#F1EFE8', text: '#444441', border: '#B4B2A9' }
  return {
    backgroundColor: c.bg,
    color: c.text,
    border: `1px solid ${c.border}`,
  }
}
