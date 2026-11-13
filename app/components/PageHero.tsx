import { getImageProps } from 'next/image';

interface PageHeroProps {
  title?: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
  isFullHeight?: boolean;
  hideImage?: boolean;
}

export default function PageHero({ title, subtitle, image, mobileImage, isFullHeight = false, hideImage = false }: PageHeroProps) {
  const hasContent = title || subtitle;
  const alt = title || "Page hero image";

  let mobileImgProps: ReturnType<typeof getImageProps>['props'] | null = null;
  let desktopImgProps: ReturnType<typeof getImageProps>['props'] | null = null;

  if (!hideImage) {
    const common = { alt, fill: true, sizes: '100vw', priority: true } as const;
    mobileImgProps = getImageProps({ ...common, src: mobileImage || image }).props;
    desktopImgProps = getImageProps({ ...common, src: image }).props;
  }

  return (
    <section
      className={`relative w-full overflow-hidden ${
        isFullHeight
          ? 'h-[calc(100dvh-3.5rem)]'
          : 'h-[50dvh] sm:h-[50dvh] md:h-[50dvh]'
      } min-h-[320px]`}
      style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}
    >
      {!hideImage && mobileImgProps && desktopImgProps && (
        <div className="absolute inset-0">
          <picture>
            <source
              media="(max-width: 639.98px)"
              srcSet={mobileImgProps.srcSet}
              sizes={mobileImgProps.sizes}
            />
            <img
              {...desktopImgProps}
              alt={alt}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </picture>
        </div>
      )}
      <div className={`absolute inset-0 bg-black/45 flex items-center justify-center ${
          isFullHeight ? '' : ''
        }`}>
          {hasContent && (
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
          )}
        </div>
    </section>
  );
}
