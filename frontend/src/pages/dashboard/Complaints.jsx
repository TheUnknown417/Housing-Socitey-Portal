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

const Complaints = () => {
  // Sample data - replace with real data from API
  const complaints = [
    {
      id: 1,
      complaintNumber: 'CP-2024-001',
      title: 'Water leakage in parking',
      houseNumber: 'A-101',
      status: 'open',
      priority: 'high',
      createdAt: '2024-01-10',
    },
    {
      id: 2,
      complaintNumber: 'CP-2024-002',
      title: 'Elevator not working',
      houseNumber: 'B-205',
      status: 'in-progress',
      priority: 'high',
      createdAt: '2024-01-09',
    },
    {
      id: 3,
      complaintNumber: 'CP-2024-003',
      title: 'Garbage not collected',
      houseNumber: 'C-301',
      status: 'resolved',
      priority: 'medium',
      createdAt: '2024-01-08',
    },
  ];

  const getStatusBadge = (status) => {
    const variants = {
      open: 'bg-yellow-500 hover:bg-yellow-600',
      'in-progress': 'bg-blue-500 hover:bg-blue-600',
      resolved: 'bg-emerald-500 hover:bg-emerald-600',
    };
    return (
      <Badge className={variants[status] || ''}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getPriorityBadge = (priority) => {
    const variants = {
      high: 'destructive',
      medium: 'default',
      low: 'secondary',
    };
    return (
      <Badge variant={variants[priority] || 'default'}>
        {priority.toUpperCase()}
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
        title="Complaints"
        description="Track and manage resident complaints"
        actionLabel="New Complaint"
        onAction={() => console.log('New complaint')}
      />

      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Complaint Number</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>House Number</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">
                    {complaint.complaintNumber}
                  </TableCell>
                  <TableCell>{complaint.title}</TableCell>
                  <TableCell>{complaint.houseNumber}</TableCell>
                  <TableCell>{getPriorityBadge(complaint.priority)}</TableCell>
                  <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                  <TableCell>{complaint.createdAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
};

export default Complaints;








