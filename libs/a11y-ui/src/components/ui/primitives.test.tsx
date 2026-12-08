import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import {
  Badge,
  BarChart,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DataTable,
  Input,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  cn,
} from '../../index';

it('keeps native form semantics, merges classes, and supports a slotted button', () => {
  const submit = vi.fn();
  render(
    <>
      <Input type="email" aria-label="Email" required className="px-8" />
      <Textarea aria-label="Notes" defaultValue="Follow up" />
      <Button onClick={submit}>Save</Button>
      <Button asChild>
        <a href="#help">Help</a>
      </Button>
      <Badge variant="outline">Draft</Badge>
    </>,
  );

  const email = screen.getByRole<HTMLInputElement>('textbox', { name: 'Email' });
  expect(email.type).toBe('email');
  expect(email.required).toBe(true);
  expect(email.classList.contains('px-8')).toBe(true);
  expect(email.classList.contains('px-3')).toBe(false);
  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Notes' }).value).toBe(
    'Follow up',
  );
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(submit).toHaveBeenCalledOnce();
  expect(screen.getByRole('link', { name: 'Help' }).getAttribute('href')).toBe('#help');
  expect(screen.getByText('Draft').classList.contains('rounded-full')).toBe(true);
  expect(cn('px-2', false, { 'px-4': true })).toBe('px-4');
});

it('renders named charts with a scale that fits the data', () => {
  render(
    <>
      <p id="chart-detail">Weekly totals</p>
      <BarChart
        label="Visits"
        describedBy="chart-detail"
        unit="visits"
        maximum={20}
        data={[
          { id: 'mon', label: 'Monday', value: 25 },
          { id: 'tue', label: 'Tuesday', value: 5 },
        ]}
      />
      <BarChart label="Empty chart" data={[]} />
    </>,
  );
  const chart = screen.getByRole('img', { name: 'Visits', description: 'Weekly totals' });
  expect(within(chart).getByText('25 visits')).toBeTruthy();
  expect(within(chart).getByText('5').parentElement?.style.width).toBe('20%');
  expect(within(screen.getByRole('img', { name: 'Empty chart' })).getByText('1')).toBeTruthy();
});

it('provides a caption and scoped headers for data and supports table footers', () => {
  render(
    <>
      <DataTable
        caption="Visit totals"
        labelHeader="Day"
        valueHeader="Visits"
        data={[{ id: 'mon', label: 'Monday', value: 25 }]}
      />
      <Table aria-label="Summary">
        <TableBody>
          <TableRow>
            <TableCell>Monday</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </>,
  );
  const table = within(screen.getByRole('table', { name: 'Visit totals' }));
  expect(table.getByRole('columnheader', { name: 'Visits' }).getAttribute('scope')).toBe('col');
  expect(table.getByRole('rowheader', { name: 'Monday' }).getAttribute('scope')).toBe('row');
  expect(table.getByRole('cell', { name: '25' })).toBeTruthy();
  expect(
    within(screen.getByRole('table', { name: 'Summary' }))
      .getByRole('cell', { name: 'Total' })
      .closest('tfoot'),
  ).not.toBeNull();
});

it('opens a collapsible section and exposes only semantic separators', () => {
  render(
    <Collapsible>
      <CollapsibleTrigger>Details</CollapsibleTrigger>
      <CollapsibleContent>More information</CollapsibleContent>
      <Separator />
      <Separator decorative={false} orientation="vertical" />
    </Collapsible>,
  );
  const trigger = screen.getByRole('button', { name: 'Details' });
  expect(trigger.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(trigger);
  expect(trigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText('More information')).toBeTruthy();
  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('vertical');
});

it('changes the selected tab and its visible panel', () => {
  render(
    <Tabs defaultValue="overview">
      <TabsList aria-label="Visit details">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Visit overview</TabsContent>
      <TabsContent value="notes">Visit notes</TabsContent>
    </Tabs>,
  );
  expect(screen.getByRole('tabpanel', { name: 'Overview' }).textContent).toBe('Visit overview');
  const notes = screen.getByRole('tab', { name: 'Notes' });
  fireEvent.mouseDown(notes, { button: 0, ctrlKey: false });
  expect(notes.getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('tabpanel', { name: 'Notes' }).textContent).toBe('Visit notes');
});

it('opens a named sheet and dismisses it from its close button', () => {
  render(
    <Sheet>
      <SheetTrigger>Open settings</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Set your preferences</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button>Save preferences</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Open settings' }));
  const sheet = within(
    screen.getByRole('dialog', { name: 'Settings', description: 'Set your preferences' }),
  );
  expect(sheet.getByRole('button', { name: 'Save preferences' })).toBeTruthy();
  fireEvent.click(sheet.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('associates tooltip content with its trigger', () => {
  render(
    <TooltipProvider>
      <Tooltip defaultOpen>
        <TooltipTrigger>Help</TooltipTrigger>
        <TooltipContent>Contact support</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
  expect(screen.getByRole('tooltip').textContent).toBe('Contact support');
  expect(screen.getByRole('button', { name: 'Help', description: 'Contact support' })).toBeTruthy();
});
