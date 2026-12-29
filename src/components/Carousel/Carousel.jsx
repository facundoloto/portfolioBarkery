
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Carousel({ title, items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const { t, i18n } = useTranslation();

  const language = i18n.language;

  function nextSlide() {
    setCurrentIndex((prev) =>
      prev === items.length - 1 ? 0 : prev + 1
    );
    setImageIndex(0);
  }

  function previousSlide() {
    setCurrentIndex((prev) =>
      prev === 0 ? items.length - 1 : prev - 1
    );
    setImageIndex(0);
  }

  if (!items || items.length === 0) return null;

  const currentItem = items[currentIndex];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">

      {/* Section Title */}
      <div className="mb-10 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Elaboraciones artesanales
        </span>

        <h2 className="mt-3 text-4xl font-bold text-[var(--text)] md:text-5xl">
          {title}
        </h2>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[var(--secondary)]" />
      </div>

      {/* Main Card */}
      <div
        className="
          overflow-hidden
          rounded-3xl
          border border-[var(--border)]
          bg-[var(--surface)]
          text-[var(--text)]
          shadow-[var(--shadow)]
          transition-colors duration-300
        "
      >

        {/* Main Image */}
        <div className="relative overflow-hidden">
          <img
            src={currentItem.images[imageIndex]}
            alt={currentItem.title[language]}
            className="
              h-[400px] w-full object-cover
              md:h-[550px]
            "
          />

          {/* Overlay */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-t
              from-black/80
              via-black/20
              to-transparent
            "
          />

          {/* Text Over Image */}
          <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
            <h3 className="text-3xl font-bold md:text-4xl">
              {currentItem.title[language]}
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-200 md:text-lg">
              {currentItem.description[language]}
            </p>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-4 overflow-x-auto border-b border-[var(--border)] p-6">
          {currentItem.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setImageIndex(index)}
              aria-label={`Ver fotografía ${index + 1}`}
              aria-pressed={imageIndex === index}
              className={`
                relative h-20 w-20 shrink-0
                overflow-hidden rounded-xl border-4
                transition-all duration-300
                md:h-24 md:w-24
                ${
                  imageIndex === index
                    ? "border-[var(--accent)] scale-105"
                    : "border-transparent opacity-70 hover:opacity-100"
                }
              `}
            >
              <img
                src={image}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between gap-3 p-6">

          <button
            onClick={previousSlide}
            className="
              rounded-xl
              bg-[var(--primary)]
              px-4 py-3
              text-sm font-semibold
              text-[var(--background)]
              transition-all duration-300
              hover:bg-[var(--accent)]
              hover:scale-105
              md:px-6
            "
          >
            ← {t("buttons.previous")}
          </button>

          {/* Counter */}
          <div className="text-base font-semibold text-[var(--text-muted)] md:text-lg">
            {currentIndex + 1} / {items.length}
          </div>

          <button
            onClick={nextSlide}
            className="
              rounded-xl
              bg-[var(--primary)]
              px-4 py-3
              text-sm font-semibold
              text-[var(--background)]
              transition-all duration-300
              hover:bg-[var(--accent)]
              hover:scale-105
              md:px-6
            "
          >
            {t("buttons.next")} →
          </button>

        </div>
      </div>
    </section>
  );
}
