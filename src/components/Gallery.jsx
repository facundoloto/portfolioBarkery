
import bakeryItems from "../data/bakeryItems";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="mx-auto max-w-6xl px-6 pb-20"
    >
      {/* Título */}
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Nuestro trabajo
        </span>

        <h2 className="mt-3 text-4xl font-bold text-[var(--text)]">
          Mis creaciones
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-[var(--text-muted)]">
          Una selección de elaboraciones de panadería y
          pastelería realizadas con dedicación y pasión.
        </p>
      </div>

      {/* Galería */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {bakeryItems.map((item, index) => (
          <article
            key={item.id ?? index}
            className="
              group overflow-hidden
              rounded-3xl
              border border-[var(--border)]
              bg-[var(--surface)]
              shadow-[var(--shadow)]
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            {/* Imagen */}
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="
                  h-64 w-full object-cover
                  transition-transform duration-500
                  group-hover:scale-105
                "
              />
            </div>

            {/* Información */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-[var(--text)]">
                {item.title}
              </h3>

              <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
