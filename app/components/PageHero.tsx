import Image from'next/image';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
  isFullHeight?: boolean;
  hideImage?: boolean;
}

export default function PageHero({ title, subtitle, image, mobileImage, isFullHeight = false, hideImage = false }: PageHeroProps) {
  const hasContent = title || subtitle;

  return (
    <section
      className={`relative w-full overflow-hidden ${
        isFullHeight
          ? 'h-[calc(100dvh-3.5rem)]'
          : '-mt-12 sm:-mt-16 md:-mt-20 h-[calc(50dvh+3rem)] sm:h-[calc(50dvh+4rem)] md:h-[calc(50dvh+5rem)]'
      } min-h-[320px]`}
      style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}
    >
      {!hideImage && (
        <>
          <Image
            src={mobileImage || image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top sm:hidden"
          />
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top hidden sm:block"
          />
        </>
      )}
      {hasContent && (
        <div className={`absolute inset-0 bg-black/45 flex items-center justify-center ${
          isFullHeight ? '' : 'pt-12 sm:pt-16 md:pt-20'
        }`}>
          <div className="text-center px-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
              {title}
            </h1>
            {subtitle ? (
              <p className="text-base sm:text-lg md:text-xl text-white/90">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
