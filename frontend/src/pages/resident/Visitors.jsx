import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import PageHeader from '../../components/PageHeader';
import { Users, CheckCircle2 } from 'lucide-react';

const ResidentVisitors = () => {
  const [visitors, setVisitors] = useState([
    { id: 1, name: 'Rahul Singh', purpose: 'Guest', time: 'Today, 7:00 PM', status: 'Approved' },
    { id: 2, name: 'Blue Dart', purpose: 'Delivery', time: 'Tomorrow, 10:00 AM', status: 'Pending' },
  ]);
  const [form, setForm] = useState({ name: '', purpose: '', time: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setVisitors((prev) => [
      { id: Date.now(), ...form, status: 'Pending' },
      ...prev,
    ]);
    setForm({ name: '', purpose: '', time: '' });
    setSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <PageHeader
        title="Visitors"
        description="Request guest entry and track approvals at the gate."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Request visitor</CardTitle>
            <p className="text-sm text-muted-foreground">Security will verify your request.</p>
          </CardHeader>
          <CardContent>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Visitor name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose</Label>
                <Input
                  id="purpose"
                  value={form.purpose}
                  onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  required
                  placeholder="Delivery, guest, service"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Expected time</Label>
                <Input
                  id="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                  placeholder="E.g. Today, 7:00 PM"
                />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? 'Requesting...' : 'Request approval'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Active requests</CardTitle>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              Gate notified
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {visitors.map((visitor) => (
              <motion.div
                key={visitor.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between rounded-xl border border-border p-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{visitor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {visitor.purpose} • {visitor.time}
                    </p>
                  </div>
                </div>
                <Badge variant={visitor.status === 'Approved' ? 'secondary' : 'outline'}>
                  {visitor.status}
                </Badge>
              </motion.div>
            ))}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 p-3 flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              Approved visitors receive a unique code at the gate.
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default ResidentVisitors;







