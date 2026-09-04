import Image from'next/image';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section
      className="relative w-full overflow-hidden -mt-12 sm:-mt-16 md:-mt-20 h-[calc(50dvh+3rem)] sm:h-[calc(50dvh+4rem)] md:h-[calc(50dvh+5rem)] min-h-[320px]"
    >
      <Image
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/45 flex items-center justify-center pt-12 sm:pt-16 md:pt-20">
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
