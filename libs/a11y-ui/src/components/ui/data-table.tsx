import type { ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

export interface DataTableRow {
  id: string;
  label: ReactNode;
  value: ReactNode;
}

export interface DataTableProps {
  id?: string;
  caption: string;
  labelHeader: string;
  valueHeader: string;
  data: readonly DataTableRow[];
  className?: string;
}

export const DataTable = ({
  id,
  caption,
  labelHeader,
  valueHeader,
  data,
  className,
}: DataTableProps) => {
  return (
    <Table id={id} className={className}>
      <TableCaption className="caption-top mt-0 pb-2 text-left text-lg font-semibold text-foreground">
        {caption}
      </TableCaption>
      <TableHeader className="bg-gray-100 dark:bg-gray-800">
        <TableRow className="border-gray-600">
          <TableHead scope="col" className="h-auto p-2 font-semibold text-foreground">
            {labelHeader}
          </TableHead>
          <TableHead scope="col" className="h-auto p-2 font-semibold text-foreground">
            {valueHeader}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map(({ id: rowId, label, value }) => (
          <TableRow key={rowId} className="border-gray-300">
            <TableHead scope="row" className="h-auto p-2 text-foreground">
              {label}
            </TableHead>
            <TableCell className="p-2">{value}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
