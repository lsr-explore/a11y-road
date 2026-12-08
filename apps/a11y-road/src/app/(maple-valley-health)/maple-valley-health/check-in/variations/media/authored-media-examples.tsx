'use client';

import type { ReactNode } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';
import { type MediaSidebarExampleId, mediaSidebarExamples } from '@/data/media-sidebar-examples';
import { SimulatedBroadcast } from './simulated-broadcast';

const mediaPath = '/media/clinic-check-in';
const linkStyle = 'text-teal-800 underline dark:text-teal-200';

const MediaExample = ({ id, children }: { id: MediaSidebarExampleId; children: ReactNode }) => (
  <section
    id={id}
    data-a11y-name={mediaSidebarExamples[id].label}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-40 space-y-3 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
  >
    <h3 id={`${id}-heading`} className="text-xl font-semibold">
      {mediaSidebarExamples[id].label}
    </h3>
    {children}
  </section>
);

export const AuthoredMediaExamples = () => {
  const { isAccessible } = useA11yMode();
  const describedClip = isAccessible ? 'described' : 'captioned';

  return (
    <>
      <MediaExample id="prerecorded-audio">
        <p>A short clinic check-in message.</p>
        {/* The corrected audio-only example provides a transcript below the player. */}
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
        <audio
          src={`${mediaPath}/visit.wav`}
          controls
          preload="none"
          aria-label="Clinic check-in audio message"
          className="block max-w-full"
        />
        {isAccessible && (
          <p>
            <strong>Transcript.</strong> When you arrive, check in at the reception desk. Then take
            a seat in the waiting area.
          </p>
        )}
      </MediaExample>

      <MediaExample id="prerecorded-video">
        <p>This silent clip shows two directional signs at the clinic entrance.</p>
        {/* The clip has no audio. Accessible mode provides equivalent text below. */}
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          src={`${mediaPath}/silent.mp4`}
          controls
          playsInline
          preload="metadata"
          aria-label="Silent clinic directions"
          className="aspect-video w-full rounded-lg bg-slate-900"
        />
        {isAccessible && (
          <p>
            <strong>Text alternative.</strong> At Maple Valley Health, the first sign points left to
            check-in. The second sign points right to the waiting area.
          </p>
        )}
      </MediaExample>

      <MediaExample id="prerecorded-captions">
        <p>Play the clinic directions and check the player for English captions.</p>
        {/* Broken mode deliberately omits captions from this comparison. */}
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          key={String(isAccessible)}
          src={`${mediaPath}/captioned.mp4`}
          controls
          playsInline
          preload="metadata"
          aria-label="Clinic directions"
          className="aspect-video w-full rounded-lg bg-slate-900"
        >
          {isAccessible && (
            <track
              kind="captions"
              src={`${mediaPath}/captioned.vtt`}
              srcLang="en"
              label="English"
            />
          )}
        </video>
        <a href="#complete-media-alternative" className={linkStyle}>
          {isAccessible ? 'Read the full media alternative' : 'Read the transcript'}
        </a>
      </MediaExample>

      <MediaExample id="audio-description">
        <p>Listen for narration describing the directions shown by the signs.</p>
        <video
          key={describedClip}
          src={`${mediaPath}/${describedClip}.mp4`}
          controls
          playsInline
          preload="metadata"
          aria-label="Clinic directions, audio description example"
          className="aspect-video w-full rounded-lg bg-slate-900"
        >
          <track
            kind="captions"
            src={`${mediaPath}/${describedClip}.vtt`}
            srcLang="en"
            label="English"
          />
        </video>
        <a href="#complete-media-alternative" className={linkStyle}>
          {isAccessible ? 'Read the full media alternative' : 'Read the transcript'}
        </a>
      </MediaExample>

      <MediaExample id="complete-media-alternative">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            {isAccessible && 'A sign at Maple Valley Health points left to check-in. '}
            The narrator says, “When you arrive, look for the check-in desk.”
          </li>
          <li>
            {isAccessible && 'A second sign points right to the waiting area. '}
            The narrator says, “Then wait for your name to be called.”
          </li>
        </ol>
      </MediaExample>

      <MediaExample id="extended-description">
        <p>
          Imagine the directions are spoken without a long enough pause to describe the second sign.
          This storyboard shows where extended description would fit.
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>The waiting-area sign appears while the narrator is still speaking.</li>
          <li>
            The video pauses after the sentence. Added narration says, “The sign points right to the
            waiting area.”
          </li>
          <li>Playback resumes after the added description.</li>
        </ol>
      </MediaExample>

      <MediaExample id="simulated-live-captions">
        <p>Step through the simulated audiovisual broadcast. Play the sound for each update.</p>
        <SimulatedBroadcast textAvailable={isAccessible} />
      </MediaExample>

      <MediaExample id="simulated-live-audio">
        <p>
          Step through the simulated audio briefing and check for equivalent text for each update.
        </p>
        <SimulatedBroadcast audioOnly textAvailable={isAccessible} />
      </MediaExample>
    </>
  );
};
