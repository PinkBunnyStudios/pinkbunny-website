import useTranslations from '~/shared/hooks/useTranslations'
import CaseCard from '../components/CaseCard'
import usePortfolio, { type LocalizedCase } from '../hooks/usePortfolio'

const PortfolioModule = () => {
  const t = useTranslations().portfolio
  const { products, experience } = usePortfolio()
  const groups: { title: string; note: string; items: LocalizedCase[] }[] = [
    { title: t.productsHeading, note: t.productsNote, items: products },
    { title: t.experienceHeading, note: t.experienceNote, items: experience },
  ]

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-10">
      <h1 className="m-0 text-center font-title text-3xl font-extrabold normal-case text-text-primary md:text-4xl">
        {t.heading}
      </h1>

      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="m-0 mb-1 text-left font-code text-xl font-extrabold normal-case text-primary">
            {group.title}
          </h2>
          <p className="m-0 mb-5 text-left text-sm text-text-secondary">
            {group.note}
          </p>
          <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {group.items.map((item) => (
              <CaseCard
                key={item.slug}
                item={item}
                statusLabel={t.status[item.status]}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default PortfolioModule
