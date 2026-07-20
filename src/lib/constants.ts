import { globalContent } from '@/content/global';

export const SITE_NAME = globalContent.siteName;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bloom.therapy';

/** Calendly/Cal.com/Acuity inline-embed URL. Unset → SchedulingWidget shows its placeholder. */
export const SCHEDULING_EMBED_URL = process.env.NEXT_PUBLIC_SCHEDULING_EMBED_URL ?? '';
