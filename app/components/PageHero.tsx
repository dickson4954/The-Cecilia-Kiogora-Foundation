import Image from'next/image';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
}

export default function PageHero({ title, subtitle, image, mobileImage }: PageHeroProps) {
  return (
    <section
      className="relative w-full overflow-hidden -mt-12 sm:-mt-16 md:-mt-20 h-[calc(50dvh+3rem)] sm:h-[calc(50dvh+4rem)] md:h-[calc(50dvh+5rem)] min-h-[320px]"
      style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}
    >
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
      <div className="absolute inset-0 flex items-center justify-center pt-12 sm:pt-16 md:pt-20" style={{ backgroundColor: '#73818c', opacity: 0.85 }}>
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
    </section>
  );
}
