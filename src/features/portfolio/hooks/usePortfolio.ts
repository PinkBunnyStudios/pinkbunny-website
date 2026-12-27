import { useOptionalI18n } from '@pinkbunny/design-system'
import { useMemo } from 'react'
import { useParams } from 'react-router'
import { CASES, getCaseBySlug } from '../data/cases.data'
import type { CaseStudy, CaseText } from '../interfaces/portfolio.interface'

export type LocalizedCase = CaseStudy & CaseText

export interface IUsePortfolio {
  products: LocalizedCase[]
  experience: LocalizedCase[]
  current: LocalizedCase | undefined
}

const usePortfolio = (): IUsePortfolio => {
  const { slug = '' } = useParams()
  const locale = useOptionalI18n()?.locale === 'es' ? 'es' : 'en'

  return useMemo(() => {
    const localize = (item: CaseStudy) => ({ ...item, ...item.text[locale] })
    const all = CASES.map(localize)
    const current = getCaseBySlug(slug)

    return {
      products: all.filter((item) => item.group === 'product'),
      experience: all.filter((item) => item.group === 'experience'),
      current: current && localize(current),
    }
  }, [slug, locale])
}

export default usePortfolio
