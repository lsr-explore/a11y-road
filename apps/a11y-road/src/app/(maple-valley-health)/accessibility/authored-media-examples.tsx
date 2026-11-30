import type { ReactNode } from 'react';
import { SimulatedBroadcast } from './simulated-broadcast';

const mediaPath = '/media/clinic-check-in';
const linkStyle = 'text-teal-800 underline dark:text-teal-200';

const MediaExample = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-40 space-y-3 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
  >
    <h3 id={`${id}-heading`} className="text-xl font-semibold">
      {title}
    </h3>
    {children}
  </section>
);

export const AuthoredMediaExamples = () => (
  <>
    <MediaExample id="prerecorded-audio" title="Prerecorded audio only">
      <p>Listen to a short clinic check-in message or read the same information below.</p>
      {/* The audio-only message has its full transcript directly below the player. */}
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        src={`${mediaPath}/visit.wav`}
        controls
        preload="none"
        aria-label="Clinic check-in audio message"
        className="block max-w-full"
      />
      <p>
        <strong>Transcript.</strong> When you arrive, check in at the reception desk. Then take a
        seat in the waiting area.
      </p>
    </MediaExample>

    <MediaExample id="prerecorded-video" title="Prerecorded video only">
      <p>This silent clip shows two directional signs at the clinic entrance.</p>
      {/* The clip has no audio. Its equivalent text is directly below the player. */}
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        src={`${mediaPath}/silent.mp4`}
        controls
        playsInline
        preload="metadata"
        aria-label="Silent clinic directions"
        className="aspect-video w-full rounded-lg bg-slate-900"
      />
      <p>
        <strong>Text alternative.</strong> At Maple Valley Health, the first sign points left to
        check-in. The second sign points right to the waiting area.
      </p>
    </MediaExample>

    <MediaExample id="prerecorded-captions" title="Prerecorded video with captions">
      <p>Turn on English captions in the player to follow the spoken directions.</p>
      <video
        src={`${mediaPath}/captioned.mp4`}
        controls
        playsInline
        preload="metadata"
        aria-label="Clinic directions with captions"
        className="aspect-video w-full rounded-lg bg-slate-900"
      >
        <track kind="captions" src={`${mediaPath}/captioned.vtt`} srcLang="en" label="English" />
      </video>
      <a href="#complete-media-alternative" className={linkStyle}>
        Read the full media alternative
      </a>
    </MediaExample>

    <MediaExample id="audio-description" title="Prerecorded video with audio description">
      <p>
        Listen for the added narration in the pauses. It names the directions shown by the signs.
      </p>
      <video
        src={`${mediaPath}/described.mp4`}
        controls
        playsInline
        preload="metadata"
        aria-label="Clinic directions with audio description"
        className="aspect-video w-full rounded-lg bg-slate-900"
      >
        <track kind="captions" src={`${mediaPath}/described.vtt`} srcLang="en" label="English" />
      </video>
      <a href="#complete-media-alternative" className={linkStyle}>
        Read the full media alternative
      </a>
    </MediaExample>

    <MediaExample id="complete-media-alternative" title="Complete media alternative">
      <p>This text includes the spoken directions and the meaningful details shown in the video.</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          A sign at Maple Valley Health points left to check-in. The narrator says, “When you
          arrive, look for the check-in desk.”
        </li>
        <li>
          A second sign points right to the waiting area. The narrator says, “Then wait for your
          name to be called.”
        </li>
      </ol>
    </MediaExample>

    <MediaExample id="extended-description" title="Extended audio description storyboard">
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

    <MediaExample id="simulated-live-captions" title="Simulated live captions">
      <p>
        Advance through the scripted updates to see the picture and caption change together. Play
        the sound for each update to compare it with its caption.
      </p>
      <SimulatedBroadcast />
    </MediaExample>

    <MediaExample id="simulated-live-audio" title="Simulated live audio only">
      <p>
        Advance through the scripted audio updates. The text for each update is available at the
        same time.
      </p>
      <SimulatedBroadcast audioOnly />
    </MediaExample>
  </>
);
