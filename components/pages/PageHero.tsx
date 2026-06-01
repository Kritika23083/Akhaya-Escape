interface PageHeroProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  image?: string;
}

export function PageHero({ title, subtitle, centered = true, image }: PageHeroProps) {
  if (image) {
    return (
      <section className={`relative pt-40 pb-24 px-6 z-10 overflow-hidden ${centered ? "text-center" : "text-left"}`}>
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-neutral-900/40 z-10" />
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-20">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-medium leading-tight mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className={`pt-32 pb-16 px-6 relative z-10 ${centered ? "text-center" : "text-left"}`}>
      <div className="container mx-auto max-w-4xl">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-medium leading-tight mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-neutral max-w-2xl leading-relaxed mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
