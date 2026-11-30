import { notFound } from 'next/navigation';
import { editSections, isEditSection } from '@/data/booking-examples';
import { BookingForm } from '../../booking-form';

type EditPageProps = { params: Promise<{ section: string }> };

export const generateStaticParams = () => Object.keys(editSections).map((section) => ({ section }));

export const generateMetadata = async ({ params }: EditPageProps) => {
  const { section } = await params;
  if (!isEditSection(section)) notFound();
  return { title: `Edit ${editSections[section]} | Maple Valley Health` };
};

export default async function EditPage({ params }: EditPageProps) {
  const { section } = await params;
  if (!isEditSection(section)) notFound();
  return <BookingForm key={section} step={section} />;
}
