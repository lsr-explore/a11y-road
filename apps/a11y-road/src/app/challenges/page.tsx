import Link from 'next/link';

export const metadata = { title: 'Challenges' };

export default function ChallengesPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-5 py-12"
    >
      <h1 className="text-3xl font-bold">Challenges</h1>
      <ul>
        <li className="space-y-2 rounded-xl border border-gray-300 p-5 dark:border-gray-600">
          <h2 className="text-xl font-semibold">
            <Link href="/challenges/booking" className="text-teal-800 underline dark:text-teal-200">
              Book an appointment
            </Link>
          </h2>
          <p>
            Plan accessibility requirements, test color contrast, and compare two versions of a
            fictional clinic’s booking form.
          </p>
        </li>
      </ul>
    </main>
  );
}
