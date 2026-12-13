import Image from 'next/image';
import type { TeamMember } from '@/data/team-members';

export const TeamCard = ({
  name,
  role,
  specialty,
  location,
  education,
  clinicalInterests,
  personalInterests,
  photoUrl,
}: TeamMember) => {
  const roleLabel = role === 'physician' ? 'Physician' : 'Nurse';

  return (
    <div className="bg-gray-50 dark:bg-background rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
      <div className="relative h-56 w-full bg-gray-200 lg:h-60 dark:bg-gray-700">
        <Image
          src={photoUrl}
          alt={`Photo of ${name}`}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div>
          <h3
            data-a11y-name={`${name} card`}
            className="text-lg font-semibold text-gray-900 dark:text-gray-100"
          >
            {name}
          </h3>
          <p className="text-sm text-teal-700 dark:text-teal-300 font-medium">{roleLabel}</p>
        </div>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{specialty}</p>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{location}</p>

        <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-200">Education</p>
            <p>{education}</p>
          </div>
          {clinicalInterests && (
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-200">Clinical Interests</p>
              <p>{clinicalInterests}</p>
            </div>
          )}
          {personalInterests && (
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-200">Personal Interests</p>
              <p>{personalInterests}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
