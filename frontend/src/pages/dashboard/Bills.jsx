import { motion } from 'framer-motion';
import PageHeader from '../../components/PageHeader';
import { Card } from '../../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { formatPKR } from '../../utils/format';

const Bills = () => {
  const bills = [];

  const getStatusBadge = (status) => {
    if (status === 'paid') {
      return (
        <Badge className="bg-emerald-500 hover:bg-emerald-600">
          Paid
        </Badge>
      );
    }
    return (
      <Badge variant="destructive">Pending</Badge>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Bills"
        description="Manage and track all society bills"
        actionLabel="New Bill"
        onAction={() => console.log('New bill')}
      />

      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bill Number</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>House Number</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-sm text-gray-500">
                    No bills available yet.
                  </TableCell>
                </TableRow>
              ) : (
                bills.map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell className="font-medium">
                      {bill.billNumber}
                    </TableCell>
                    <TableCell>{bill.type}</TableCell>
                    <TableCell>{bill.houseNumber}</TableCell>
                    <TableCell>{formatPKR(bill.amount)}</TableCell>
                    <TableCell>{bill.dueDate}</TableCell>
                    <TableCell>{getStatusBadge(bill.status)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
};

export default Bills;






