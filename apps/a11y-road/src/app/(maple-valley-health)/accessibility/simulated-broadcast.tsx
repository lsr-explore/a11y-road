'use client';

import { useState } from 'react';

const updates = [
  {
    transcript: 'When you arrive, look for the check-in desk.',
    sign: '← Check-in',
    audio: '/media/clinic-check-in/first.wav',
  },
  {
    transcript: 'Then wait for your name to be called.',
    sign: 'Waiting area →',
    audio: '/media/clinic-check-in/second.wav',
  },
];

export const SimulatedBroadcast = ({
  audioOnly = false,
  textAvailable,
}: {
  audioOnly?: boolean;
  textAvailable: boolean;
}) => {
  const [index, setIndex] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const update = updates[index];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scripted updates">
        {updates.map(({ audio }, position) => (
          <button
            key={audio}
            type="button"
            aria-pressed={index === position}
            onClick={() => setIndex(position)}
            className="rounded-md border border-teal-800 px-3 py-2 aria-pressed:bg-teal-800 aria-pressed:text-white dark:border-teal-200"
          >
            Update {position + 1}
          </button>
        ))}
      </div>
      {!audioOnly && (
        <>
          <p className="rounded-lg bg-slate-900 p-6 text-center text-lg font-semibold text-teal-200">
            {update.sign}
          </p>
          {textAvailable && (
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showCaptions}
                onChange={(event) => setShowCaptions(event.target.checked)}
              />
              Show simulated live captions
            </label>
          )}
        </>
      )}
      {/* Accessible mode supplies equivalent text for each simulated update. */}
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        key={update.audio}
        src={update.audio}
        controls
        preload="none"
        aria-label={`Play scripted update ${index + 1}`}
        className="block max-w-full"
      />
      {audioOnly && textAvailable && (
        <div className="space-y-1">
          <p className="font-semibold">Simulated live transcript</p>
          <p>{update.transcript}</p>
        </div>
      )}
      {!audioOnly && textAvailable && showCaptions && (
        <p className="rounded-md bg-slate-900 p-3 text-white">{update.transcript}</p>
      )}
    </div>
  );
};
