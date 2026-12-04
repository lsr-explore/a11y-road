import Image from 'next/image';
import Link from 'next/link';

export const BrandLogo = () => (
  <>
    <Image
      src="/a11y-road-light.svg"
      alt=""
      width={47}
      height={32}
      className="shrink-0 dark:hidden"
    />
    <Image
      src="/a11y-road-dark.svg"
      alt=""
      width={47}
      height={32}
      className="hidden shrink-0 dark:block"
    />
  </>
);

export const BrandHomeLink = () => (
  <Link href="/" className="inline-flex shrink-0 items-center gap-2 rounded text-sm font-semibold">
    <BrandLogo />
    <span>A11y Road</span>
  </Link>
);
