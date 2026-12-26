import { site } from '~/site/site'

const formatter = new Intl.DateTimeFormat(site.lang, { dateStyle: 'long', timeZone: 'UTC' })

export const formatDate = (date: string) => formatter.format(new Date(date))
