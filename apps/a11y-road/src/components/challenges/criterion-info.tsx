import criteria from '@/data/wcag-criteria.json';
import { CriterionInfoDialog } from './criterion-info-dialog';

export const CriterionInfo = ({ id }: { id: string }) => {
  const criterion = criteria.find((entry) => entry.id === id);
  return criterion ? <CriterionInfoDialog criterion={criterion} /> : <span>{id}</span>;
};
