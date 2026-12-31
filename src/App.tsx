import {ArrowUp} from 'lucide-react';
import {DisclosureRow} from './components/DisclosureRow';
import {Header} from './components/Header';
import {MediaFrame} from './components/MediaFrame';
import {PerspectiveGrid} from './components/PerspectiveGrid';
import {siteContent} from './content/siteContent';

function hasMediaSource(src: string): boolean {
  return src.trim().length > 0;
}

export default function App() {
  const {isDraft, brand, navigation, primaryCta, hero, showcase, work, services, studio, faq, fieldNotes, contact, footer, media} =
    siteContent;

  const currentYear = new Date().getFullYear();

  const showM01 = isDraft || hasMediaSource(media.M01.src);
  const showShowcase = isDraft || hasMediaSource(media[showcase.mediaId].src);

  const visibleWorkItems = isDraft
    ? work.items
    : work.items.filter((item) => hasMediaSource(media[item.mediaId].src));

  const visibleFieldNotes = isDraft
    ? fieldNotes.items
    : fieldNotes.items.filter(
        (note) =>
          note.status === 'Published' && hasMediaSource(media[note.mediaId].src),
      );

  const hasVerifiedEmail = contact.publicEmail.trim().length > 0;

  return (
    <div id="top" className="min-h-screen bg-[#181818] text-[#FFFFFF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:bg-[#FFFFFF] focus:text-[#181818] focus:text-[14px] focus:font-semibold"
      >
        Skip to content
      </a>

      <Header
        brandName={brand.name}
        navigation={navigation}
        primaryCta={primaryCta}
      />

      <main id="main-content">
        {/* 1. Hero with perspective grid and M01 */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden"
        >
          <PerspectiveGrid variant="hero" />

          <div className="relative z-10 site-container pt-12 pb-16 md:pt-14 md:pb-24 lg:pt-[72px] lg:pb-[120px] flex flex-col items-center text-center">
            {showM01 && (
              <div className="w-[min(320px,64vw)] mb-8 md:mb-10">
                <MediaFrame
                  media={media.M01}
                  isDraft={isDraft}
                  roundedVariant="small"
                  eager
                />
              </div>
            )}

            <h1
              id="hero-heading"
              className="type-display text-[#FFFFFF] max-w-[1040px]"
            >
              {hero.headlineLineOne}
              <br />
              {hero.headlineLineTwo}
            </h1>

            <p className="type-body text-[#C9C9C9] max-w-[540px] mt-6 md:mt-7">
              {hero.supportingCopy}
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <a
                href={hero.primaryAction.href}
                className="inline-flex items-center justify-center h-[52px] px-6 rounded-full bg-[#FFFFFF] text-[#181818] hover:bg-[#C9C9C9] transition-colors duration-[160ms] text-[15px] font-semibold leading-none whitespace-nowrap"
              >
                {hero.primaryAction.label}
              </a>

              <a
                href={hero.secondaryAction.href}
                className="inline-action-link inline-flex items-center min-h-[44px] text-[15px] font-medium text-[#FFFFFF] hover:text-[#C9C9C9] whitespace-nowrap"
              >
                {hero.secondaryAction.label}
              </a>
            </div>
          </div>
        </section>

        {/* 2. Campaign showcase (silent still frame until reel is supplied) */}
        {showShowcase && (
          <section
            aria-label={showcase.title}
            className="site-container pt-6 md:pt-8 lg:pt-12"
          >
            <figure>
              <MediaFrame media={media[showcase.mediaId]} isDraft={isDraft} />
              <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                <span className="type-label text-[#ABABAB]">
                  {showcase.title}
                </span>
                <span className="text-[14px] leading-[21px] text-[#C9C9C9]">
                  {showcase.caption}
                </span>
              </figcaption>
            </figure>
          </section>
        )}

        {/* 3. Selected work */}
        {visibleWorkItems.length > 0 && (
          <section
            id="work"
            aria-labelledby="work-heading"
            className="site-container section-gap scroll-mt-24"
          >
            <h2 id="work-heading" className="type-heading text-[#FFFFFF]">
              {work.heading}
            </h2>

            <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-4 md:gap-x-5 lg:gap-x-6 gap-y-10 md:gap-y-12 lg:gap-y-14">
              {visibleWorkItems.map((item) => (
                <article
                  key={item.id}
                  className={item.span === 'full' ? 'md:col-span-2' : ''}
                >
                  <figure>
                    <MediaFrame
                      media={media[item.mediaId]}
                      isDraft={isDraft}
                    />
                    <figcaption className="mt-4 flex flex-col gap-1">
                      <span className="type-label text-[#ABABAB]">
                        {item.kind}
                      </span>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                        <h3 className="type-title text-[#FFFFFF]">
                          {item.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="hidden sm:inline text-[#ABABAB]"
                        >
                          /
                        </span>
                        <span className="type-body text-[#C9C9C9]">
                          {item.deliverable}
                        </span>
                      </div>
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 4. Services */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="site-container section-gap scroll-mt-24"
        >
          <h2 id="services-heading" className="type-heading text-[#FFFFFF]">
            {services.heading}
          </h2>

          <div className="mt-8 md:mt-12 border-t border-[#424242]">
            {services.items.map((service) => (
              <DisclosureRow
                key={service.number}
                index={service.number}
                title={service.title}
                summaryLine={service.summary}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                  <div className="md:col-span-7">
                    <p className="type-label text-[#ABABAB] mb-3">
                      Deliverables
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((line) => (
                        <li
                          key={line}
                          className="type-body text-[#C9C9C9] flex items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#ABABAB] select-none"
                          >
                            –
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <p className="type-label text-[#ABABAB] mb-3">
                      Example question
                    </p>
                    <p className="type-body text-[#FFFFFF]">
                      {service.exampleQuestion}
                    </p>
                  </div>
                </div>
              </DisclosureRow>
            ))}
          </div>

          <p className="mt-10 md:mt-12 type-label text-[#C9C9C9] tracking-[0.06em] flex flex-wrap items-center gap-x-3 gap-y-2">
            {services.processSteps.map((step, index) => (
              <span key={step} className="inline-flex items-center gap-3">
                <span>{step}</span>
                {index < services.processSteps.length - 1 && (
                  <span aria-hidden="true" className="text-[#ABABAB]">
                    →
                  </span>
                )}
              </span>
            ))}
          </p>
        </section>

        {/* 5. Studio */}
        <section
          id="studio"
          aria-labelledby="studio-heading"
          className="site-container section-gap scroll-mt-24"
        >
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-4 md:gap-x-5 lg:gap-x-6 gap-y-8 items-center">
            <div className="col-span-4 md:col-span-4 lg:col-span-7">
              <MediaFrame media={media[studio.mediaId]} isDraft={isDraft} />
            </div>

            <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:pl-6">
              <h2 id="studio-heading" className="type-heading text-[#FFFFFF]">
                {studio.heading}
              </h2>
              <p className="type-body text-[#FFFFFF] mt-6 max-w-[42ch]">
                {studio.body}
              </p>
              <p className="type-body text-[#C9C9C9] mt-4 max-w-[42ch]">
                {studio.note}
              </p>
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="site-container section-gap scroll-mt-24"
        >
          <h2 id="faq-heading" className="type-heading text-[#FFFFFF]">
            {faq.heading}
          </h2>

          <div className="mt-8 md:mt-12 border-t border-[#424242]">
            {faq.items.map((item) => (
              <DisclosureRow key={item.id} title={item.question}>
                <p className="type-body text-[#C9C9C9] max-w-[66ch]">
                  {item.answer}
                </p>
              </DisclosureRow>
            ))}
          </div>
        </section>

        {/* 7. Field notes (hidden on launch until real articles exist) */}
        {visibleFieldNotes.length > 0 && (
          <section
            id="notes"
            aria-labelledby="notes-heading"
            className="site-container section-gap scroll-mt-24"
          >
            <h2 id="notes-heading" className="type-heading text-[#FFFFFF]">
              {fieldNotes.heading}
            </h2>

            <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-4 md:gap-x-5 lg:gap-x-6 gap-y-10 md:gap-y-12">
              {visibleFieldNotes.map((note) => {
                const content = (
                  <figure>
                    <MediaFrame
                      media={media[note.mediaId]}
                      isDraft={isDraft}
                    />
                    <figcaption className="mt-4 flex flex-col gap-1">
                      <span className="type-label text-[#ABABAB]">
                        {note.status}
                      </span>
                      <h3 className="type-title text-[#FFFFFF]">
                        {note.title}
                      </h3>
                    </figcaption>
                  </figure>
                );

                if (note.href) {
                  return (
                    <article key={note.id}>
                      <a href={note.href} className="block">
                        {content}
                      </a>
                    </article>
                  );
                }

                return <article key={note.id}>{content}</article>;
              })}
            </div>
          </section>
        )}

        {/* 8. Contact and footer with lower-opacity perspective grid */}
        <div
          id="contact"
          className="relative overflow-hidden section-gap border-t border-[#424242]/60 scroll-mt-20"
        >
          <PerspectiveGrid variant="contact" />

          <section
            aria-labelledby="contact-heading"
            className="relative z-10 site-container py-20 md:py-28 lg:py-36 flex flex-col items-center text-center"
          >
            <h2
              id="contact-heading"
              className="type-heading text-[#FFFFFF] max-w-[780px]"
            >
              {contact.heading}
            </h2>

            <p className="type-body text-[#C9C9C9] mt-5 max-w-[480px]">
              {contact.supportingCopy}
            </p>

            <div className="mt-8 md:mt-10">
              {hasVerifiedEmail ? (
                <a
                  href={`mailto:${contact.publicEmail}`}
                  className="inline-flex items-center justify-center h-[52px] px-6 rounded-full bg-[#FFFFFF] text-[#181818] hover:bg-[#C9C9C9] transition-colors duration-[160ms] text-[15px] font-semibold leading-none whitespace-nowrap"
                >
                  {contact.publicEmail}
                </a>
              ) : isDraft ? (
                <p
                  aria-label="Draft public email contact placeholder"
                  className="inline-flex items-center justify-center min-h-[52px] px-6 border border-dashed border-[#424242] bg-[#202020] text-[#C9C9C9] type-label select-all"
                >
                  {contact.draftEmailPlaceholder}
                </p>
              ) : null}
            </div>
          </section>

          <footer className="relative z-10 border-t border-[#424242]">
            <div className="site-container py-6 md:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-[14px] text-[#ABABAB]">
                <span className="tabular-nums">© {currentYear}</span>
                <span className="wordmark text-[15px] text-[#FFFFFF] leading-none">
                  {brand.name}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                {footer.verifiedLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    rel="noreferrer"
                    className="inline-action-link inline-flex items-center min-h-[44px] text-[14px] text-[#C9C9C9] hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                ))}

                <a
                  href="#top"
                  className="inline-action-link inline-flex items-center gap-2 min-h-[44px] text-[14px] text-[#C9C9C9] hover:text-[#FFFFFF] whitespace-nowrap"
                >
                  <span>{footer.backToTopLabel}</span>
                  <ArrowUp className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
