export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ssnap.io';

export const SITE_NAME = 'ServiceSnap';

/** Título e descrição da home; o layout e o JSON-LD usam os mesmos. */
export const SITE_TITLE =
  'ServiceSnap (ssnap.io): agende ou receba agendamentos';
export const SITE_DESCRIPTION =
  'ServiceSnap (ssnap.io): agende serviços perto de você ou use o sistema de agendamento no seu negócio, com agenda online e lembretes. Brasil e Portugal.';

/** Outros nomes da marca, para o Google nos distinguir de apps com o mesmo nome. */
export const SITE_ALTERNATE_NAMES = ['ssnap.io', 'ServiceSnap (ssnap.io)'];

export const ORGANIZATION_DESCRIPTION =
  'Plataforma de agendamento online no Brasil e em Portugal: clientes agendam serviços com hora marcada e negócios usam o ServiceSnap como sistema de agendamento.';

export const CONTACT_EMAIL = 'general@ssnap.io';

export const DEFAULT_OG_IMAGE = '/og-image.png';
export const THEME_COLOR = '#9810fa';
