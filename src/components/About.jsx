
import profileImage from "../assets/img/header/profile.jpg";

export default function About() {
  const specialties = [
    {
      icon: "🥖",
      title: "Panadería artesanal",
      text: "Pan de campo, masa madre y panes especiales.",
    },
    {
      icon: "🥐",
      title: "Masas laminadas",
      text: "Medialunas, croissants y productos hojaldrados.",
    },
    {
      icon: "🍰",
      title: "Pastelería",
      text: "Cheesecakes, tartas, budines y otras elaboraciones.",
    },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      {/* Presentación */}
      <div
        className="
          grid gap-10 rounded-3xl
          border border-[var(--border)]
          bg-[var(--surface)] p-8
          shadow-[var(--shadow)]
          transition-colors duration-300
          md:grid-cols-2 md:items-center md:p-10
        "
      >
        <div className="mx-auto w-full max-w-[400px]">
          <img
            src={profileImage}
            alt="Facundo Loto"
            className="
              aspect-[4/5] w-full rounded-3xl
              object-cover object-center
              shadow-lg
            "
          />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Panadería & Pastelería artesanal
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[var(--text)] md:text-5xl">
            Hola, soy Facundo
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-[var(--text)]">
            Soy panadero y pastelero en formación, apasionado
            por la gastronomía, las masas y los procesos de
            elaboración artesanal.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">
            Me interesa especialmente la panadería de masa
            madre, los procesos de fermentación y las masas
            laminadas. Disfruto trabajar cada elaboración con
            paciencia, técnica y atención a los detalles.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">
            También desarrollo mi experiencia en pastelería,
            explorando nuevas recetas, técnicas y combinaciones
            para ampliar mis conocimientos.
          </p>

          <p className="mt-6 text-sm font-medium text-[var(--text-muted)]">
            📍 Garín, Escobar · Zona Norte
          </p>
        </div>
      </div>

      {/* Especialidades */}
      <div className="mt-20">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Lo que hago
          </span>

          <h3 className="mt-3 font-serif text-3xl font-bold text-[var(--text)]">
            Mis especialidades
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {specialties.map((item) => (
            <div
              key={item.title}
              className="
                rounded-2xl border border-[var(--border)]
                bg-[var(--surface)] p-7
                shadow-sm transition duration-300
                hover:-translate-y-1 hover:shadow-lg
              "
            >
              <span className="text-4xl">{item.icon}</span>

              <h4 className="mt-5 font-serif text-xl font-bold text-[var(--text)]">
                {item.title}
              </h4>

              <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
