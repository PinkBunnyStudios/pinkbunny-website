import { Badge, Button, Carousel, Modal } from '@pinkbunny/design-system'
import useTranslations from '~/shared/hooks/useTranslations'
import usePortfolio from '../hooks/usePortfolio'

const PortfolioModule = () => {
  const t = useTranslations().portfolio
  const { items, selectedItem, onSelect, onClose } = usePortfolio()

  return (
    <section className="flex w-full flex-1 flex-col justify-center bg-transparent px-6 py-8 font-sans">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <h2 className="m-0 text-center font-title text-2xl font-extrabold tracking-tight text-[var(--color-primary)] md:text-3xl">
          {t.heading}
        </h2>

        {/* Texto sobre foto: mismo velo oscuro en los dos temas. */}
        <div data-theme="dark">
          <Carousel
            variant="hero"
            elements={items}
            actionLabel={t.actionLabel}
            ariaLabel={t.ariaLabel}
            onSelectElement={onSelect}
          />
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={onClose}
        title={selectedItem?.title ?? ''}
        description={selectedItem?.subtitle}
        size="md"
        footer={
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={onClose}>
              {t.closeLabel}
            </Button>
          </div>
        }
      >
        {selectedItem && (
          <div className="flex flex-col gap-4">
            <p className="m-0 text-sm text-[var(--color-text-secondary)]">
              {selectedItem.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <Badge key={tag} variant="pink" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}

export default PortfolioModule
