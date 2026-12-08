const videos = [
  { id: 'FWvRs9nqGt0', label: 'Video example for exploring captions and transcripts' },
  { id: 'MRy2-eheMGw', label: 'Video example for exploring sign-language interpretation' },
];

export const metadata = { title: 'Time-based media | Accessibility Playbook' };

export default function TimeBasedMediaPage() {
  return (
    <article className="space-y-6">
      <h1 className="text-3xl font-bold">Time-based media</h1>
      <p>Use these videos to review captions, transcripts, and sign-language interpretation.</p>
      <p>
        Compare captions and transcripts with the spoken content. Check that captions are
        synchronized and include sounds that matter. For interpretation, identify the sign language
        and check which parts of the spoken content it covers.
      </p>
      {videos.map(({ id, label }) => (
        <div key={id} id={id} className="scroll-mt-40 space-y-2">
          <h2 className="font-semibold">{label}</h2>
          <iframe
            title={label}
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            className="aspect-video w-full"
            loading="lazy"
            allowFullScreen
          />
          <a
            href={`https://www.youtube.com/watch?v=${id}`}
            className="text-teal-800 dark:text-teal-200 underline"
          >
            Watch on YouTube: {label}
          </a>
        </div>
      ))}
    </article>
  );
}
