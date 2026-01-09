import { motion } from 'framer-motion';
import { Home, MapPin, Building2, Car, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ResidentProperties = () => {
  const { user } = useAuth();
  const property = {
    flat: user?.house_no || user?.houseNumber || '—',
    tower: 'B',
    area: '1260 sqft',
    type: '2 BHK',
    parking: 'P2 - Slot 18',
    status: 'Owner',
  };

  const details = [
    { label: 'Flat', value: property.flat, icon: Home, gradient: 'from-blue-500 to-cyan-500' },
    { label: 'Tower', value: property.tower, icon: MapPin, gradient: 'from-purple-500 to-pink-500' },
    { label: 'Type', value: property.type, icon: Building2, gradient: 'from-emerald-500 to-teal-500' },
    { label: 'Area', value: property.area, icon: Building2, gradient: 'from-amber-500 to-orange-500' },
    { label: 'Parking', value: property.parking, icon: Car, gradient: 'from-indigo-500 to-blue-500' },
    { label: 'Occupancy', value: property.status, icon: User, gradient: 'from-pink-500 to-rose-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Property</h1>
        <p className="text-gray-600">View your registered unit details and allocations</p>
      </div>

      {/* Property Details */}
      <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Unit Details</h2>
            <p className="text-gray-600 mt-1">Synced with society records</p>
          </div>
          <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl font-semibold text-sm border-2 border-emerald-200">
            Verified
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {details.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-gray-900">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResidentProperties;
