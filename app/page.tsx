"use client";

import { useState, useCallback, useEffect } from "react";

export default function Home() {
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const videos = [
    { id: "wYxfuv76ypg" },
    { id: "AJVCnluYTOs" },
  ];

  const photos = [
    {
      src: "https://res.cloudinary.com/legacy-cloud/image/upload/v1773518516/smaller_dad_and_mom_tx0sjr.jpg",
      alt: "Dad and Mom",
    },
  ];

  const closeLightbox = useCallback(() => setLightboxPhoto(null), []);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto, closeLightbox]);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <header className="mb-16 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Antonio Forever
          </h1>
        </header>

        <section className="mb-16 space-y-8">
          <h2 className="text-xl font-medium text-zinc-700 dark:text-zinc-300">
            Photos
          </h2>
          <div className="grid gap-6 sm:grid-cols-1">
            {photos.map((photo) => (
              <div
                key={photo.src}
                className="overflow-hidden rounded-lg bg-zinc-200/50 dark:bg-zinc-800/50 sm:max-w-2xl sm:mx-auto"
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="block w-full focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 rounded-lg text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-auto w-full max-w-full object-contain"
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <h2 className="text-xl font-medium text-zinc-700 dark:text-zinc-300">
            Videos
          </h2>
          <div className="grid gap-8 sm:grid-cols-1">
            {videos.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-lg bg-zinc-200/50 dark:bg-zinc-800/50"
              >
                <div className="relative aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title="Memorial video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="View full size photo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 rounded-md px-3 py-1.5 text-sm font-medium text-white/90 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            Close
          </button>
          <div
            className="relative max-h-full max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="max-h-[90vh] max-w-full object-contain"
              draggable={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}
