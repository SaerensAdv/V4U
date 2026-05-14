import { z } from 'zod';

export const FOCUS_OPTIONS = [
  { value: 'mentaal', label: 'Mentaal — stress, focus, mindset' },
  { value: 'fysiek', label: 'Fysiek — beweging, kracht, herstel' },
  { value: 'voeding', label: 'Voeding — schema, gewoontes' },
  { value: 'sport', label: 'Sport & doelen' },
  { value: 'slaap', label: 'Slaap & herstel' },
  { value: 'longevity', label: 'Longevity — lange duur' },
] as const;

export const FORMAT_OPTIONS = [
  { value: 'online', label: 'Online (videogesprek)' },
  { value: 'in-persoon', label: 'In persoon' },
  { value: 'mix', label: 'Combinatie / nog te bekijken' },
] as const;

export const intakeSchema = z.object({
  naam: z.string().trim().min(2, 'Vul je naam in.').max(100),
  email: z.string().trim().email('Geen geldig e-mailadres.').max(200),
  telefoon: z.string().trim().max(40).optional().or(z.literal('')),
  focus: z
    .array(z.enum(FOCUS_OPTIONS.map((o) => o.value) as [string, ...string[]]))
    .min(1, 'Kies minstens één focusgebied.'),
  situatie: z.string().trim().min(10, 'Geef wat meer context (min. 10 tekens).').max(2000),
  doel: z.string().trim().min(10, 'Geef wat meer context (min. 10 tekens).').max(2000),
  format: z.enum(FORMAT_OPTIONS.map((o) => o.value) as [string, ...string[]]),
  bericht: z.string().trim().max(2000).optional().or(z.literal('')),
  consent: z.literal(true, { message: 'Bevestig dat we contact mogen opnemen.' }),
});

export type IntakeInput = z.infer<typeof intakeSchema>;
