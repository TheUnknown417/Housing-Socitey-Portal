import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, UserX, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import PageHeader from '../../components/PageHeader';

const seedVisitors = [
  { id: 1, name: 'Rakesh Kumar', purpose: 'AC Service', flat: 'A-903', status: 'Pending', time: '10:30 AM' },
  { id: 2, name: 'Sneha Desai', purpose: 'Guest', flat: 'B-1201', status: 'Approved', time: '11:15 AM' },
  { id: 3, name: 'Swiggy - Ravi', purpose: 'Delivery', flat: 'C-402', status: 'Pending', time: '11:45 AM' },
];

const AdminVisitors = () => {
  const [visitors, setVisitors] = useState(seedVisitors);

  const updateStatus = (id, status) =>
    setVisitors((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <PageHeader
        title="Visitor control"
        description="Approve entries with purpose and apartment validation."
      />

      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <CardTitle>Gate queue</CardTitle>
            <p className="text-sm text-muted-foreground">
              Security sees approvals in real-time.
            </p>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            CCTV logged
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {visitors.map((visitor) => (
            <motion.div
              key={visitor.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-foreground">{visitor.name}</p>
                    <Badge variant="secondary">{visitor.purpose}</Badge>
                    <Badge variant="outline">{visitor.flat}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Clock className="h-4 w-4" />
                    Logged at {visitor.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    visitor.status === 'Approved'
                      ? 'outline'
                      : visitor.status === 'Denied'
                      ? 'destructive'
                      : 'secondary'
                  }
                >
                  {visitor.status}
                </Badge>
                <Button
                  size="sm"
                  variant={visitor.status === 'Approved' ? 'default' : 'outline'}
                  onClick={() => updateStatus(visitor.id, 'Approved')}
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant={visitor.status === 'Denied' ? 'default' : 'outline'}
                  onClick={() => updateStatus(visitor.id, 'Denied')}
                >
                  <UserX className="h-4 w-4 mr-2" />
                  Deny
                </Button>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AdminVisitors;







