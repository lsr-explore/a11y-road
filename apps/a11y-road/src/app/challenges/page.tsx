import Link from 'next/link';
import { challenges } from '@/data/challenges';

export const metadata = { title: 'Challenges' };

export default function ChallengesPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-5 py-12"
    >
      <h1 className="text-3xl font-bold">Challenges</h1>
      <p className="max-w-prose">
        Each challenge uses a fictional product example to show how accessibility fits into the
        work, from writing requirements and making design decisions to building and testing the
        experience. Try each step yourself, then compare your approach with the worked example.
      </p>
      <ul className="space-y-4">
        {challenges.map(({ href, title, description }) => (
          <li
            key={href}
            className="space-y-2 rounded-xl border border-gray-300 p-5 dark:border-gray-600"
          >
            <h2 className="text-xl font-semibold">
              <Link href={href} className="text-teal-800 underline dark:text-teal-200">
                {title}
              </Link>
            </h2>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
