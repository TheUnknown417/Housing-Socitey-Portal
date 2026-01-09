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

const Properties = () => {
  // Sample data - replace with real data from API
  const properties = [
    {
      id: 1,
      houseNumber: 'A-101',
      owner: 'John Doe',
      resident: 'John Doe',
      type: 'Apartment',
      area: '1200 sqft',
      status: 'occupied',
    },
    {
      id: 2,
      houseNumber: 'B-205',
      owner: 'Jane Smith',
      resident: 'Jane Smith',
      type: 'Apartment',
      area: '1500 sqft',
      status: 'occupied',
    },
    {
      id: 3,
      houseNumber: 'C-301',
      owner: 'Mike Johnson',
      resident: 'Tenant - Sarah',
      type: 'Apartment',
      area: '1000 sqft',
      status: 'rented',
    },
    {
      id: 4,
      houseNumber: 'D-402',
      owner: 'David Brown',
      resident: null,
      type: 'Apartment',
      area: '1300 sqft',
      status: 'vacant',
    },
  ];

  const getStatusBadge = (status) => {
    const variants = {
      occupied: 'bg-emerald-500 hover:bg-emerald-600',
      rented: 'bg-blue-500 hover:bg-blue-600',
      vacant: 'bg-gray-500 hover:bg-gray-600',
    };
    return (
      <Badge className={variants[status] || ''}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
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
        title="Properties"
        description="Manage all society properties and units"
        actionLabel="Add Property"
        onAction={() => console.log('Add property')}
      />

      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>House Number</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Resident</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {properties.map((property) => (
                <TableRow key={property.id}>
                  <TableCell className="font-medium">
                    {property.houseNumber}
                  </TableCell>
                  <TableCell>{property.owner}</TableCell>
                  <TableCell>{property.resident || '-'}</TableCell>
                  <TableCell>{property.type}</TableCell>
                  <TableCell>{property.area}</TableCell>
                  <TableCell>{getStatusBadge(property.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
};

export default Properties;








