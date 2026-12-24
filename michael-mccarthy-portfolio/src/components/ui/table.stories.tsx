import preview from '../../../.storybook/preview';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

const meta = preview.meta({
  component: Table,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  render: () => (
    <Table className="w-[36rem]">
      <TableCaption>Selected portfolio case studies</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Focus</TableHead>
          <TableHead className="text-right">Work type</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>iPayment</TableCell>
          <TableCell>Customer portal</TableCell>
          <TableCell className="text-right">Web</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Guitar Center</TableCell>
          <TableCell>Shopping experience</TableCell>
          <TableCell className="text-right">Mobile</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Five selected case studies</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
});