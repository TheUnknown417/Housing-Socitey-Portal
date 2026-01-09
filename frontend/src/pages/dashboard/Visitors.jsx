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

const Visitors = () => {
  // Sample data - replace with real data from API
  const visitors = [
    {
      id: 1,
      name: 'John Smith',
      phone: '9876543210',
      houseNumber: 'A-101',
      purpose: 'Delivery',
      entryTime: '2024-01-12 10:30',
      exitTime: '2024-01-12 11:00',
      status: 'completed',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      phone: '9876543211',
      houseNumber: 'B-205',
      purpose: 'Guest',
      entryTime: '2024-01-12 14:00',
      exitTime: null,
      status: 'active',
    },
    {
      id: 3,
      name: 'Mike Davis',
      phone: '9876543212',
      houseNumber: 'C-301',
      purpose: 'Service',
      entryTime: '2024-01-12 09:00',
      exitTime: '2024-01-12 10:30',
      status: 'completed',
    },
  ];

  const getStatusBadge = (status) => {
    if (status === 'active') {
      return (
        <Badge className="bg-blue-500 hover:bg-blue-600">Active</Badge>
      );
    }
    return (
      <Badge className="bg-emerald-500 hover:bg-emerald-600">
        Completed
      </Badge>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Visitors"
        description="Manage visitor entries and exits"
        actionLabel="Register Visitor"
        onAction={() => console.log('Register visitor')}
      />

      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>House Number</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Entry Time</TableHead>
                <TableHead>Exit Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visitors.map((visitor) => (
                <TableRow key={visitor.id}>
                  <TableCell className="font-medium">{visitor.name}</TableCell>
                  <TableCell>{visitor.phone}</TableCell>
                  <TableCell>{visitor.houseNumber}</TableCell>
                  <TableCell>{visitor.purpose}</TableCell>
                  <TableCell>{visitor.entryTime}</TableCell>
                  <TableCell>{visitor.exitTime || '-'}</TableCell>
                  <TableCell>{getStatusBadge(visitor.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
};

export default Visitors;








