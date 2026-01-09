import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, PlusCircle, Trash2 } from 'lucide-react';

const initialProperties = [
  { id: 1, flat: 'A-1203', tower: 'A', area: '1480 sqft', type: '3 BHK', status: 'Occupied' },
  { id: 2, flat: 'B-804', tower: 'B', area: '1260 sqft', type: '2 BHK', status: 'Occupied' },
  { id: 3, flat: 'C-504', tower: 'C', area: '980 sqft', type: '2 BHK', status: 'Rented' },
  { id: 4, flat: 'D-103', tower: 'D', area: '1180 sqft', type: '2.5 BHK', status: 'Vacant' },
];

const AdminProperties = () => {
  const [properties, setProperties] = useState(initialProperties);
  const [form, setForm] = useState({
    flat: '',
    tower: '',
    area: '',
    type: '',
    status: 'Vacant',
  });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.flat || !form.tower) return;
    setProperties((prev) => [{ id: Date.now(), ...form }, ...prev]);
    setForm({ flat: '', tower: '', area: '', type: '', status: 'Vacant' });
    setShowForm(false);
  };

  const removeProperty = (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const statusColors = {
    Occupied: 'bg-blue-100 text-blue-700 border-blue-200',
    Rented: 'bg-purple-100 text-purple-700 border-purple-200',
    Vacant: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Properties</h1>
          <p className="text-gray-600">Keep inventory of every tower and unit with live availability</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
        >
          <PlusCircle className="h-5 w-5" />
          {showForm ? 'Cancel' : 'Add Property'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Add Property</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Flat</label>
                    <input
                      type="text"
                      placeholder="A-1402"
                      value={form.flat}
                      onChange={(e) => setForm({ ...form, flat: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tower</label>
                    <input
                      type="text"
                      placeholder="A"
                      value={form.tower}
                      onChange={(e) => setForm({ ...form, tower: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Area</label>
                    <input
                      type="text"
                      placeholder="1350 sqft"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                    <input
                      type="text"
                      placeholder="3 BHK"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Occupied', 'Rented', 'Vacant'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setForm({ ...form, status })}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                          form.status === status
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <PlusCircle className="h-4 w-4 inline mr-2" />
                  Add Property
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {/* Properties Grid */}
        <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Inventory</h2>
                <p className="text-gray-600 mt-1">{properties.length} units tracked with occupancy</p>
              </div>
              <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-semibold text-sm border-2 border-blue-200">
                Tower-wise view
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {properties.map((property, idx) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                        <Home className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-gray-900">{property.flat}</p>
                        <p className="text-sm text-gray-600">Tower {property.tower}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold border-2 ${statusColors[property.status]}`}>
                      {property.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span className="font-semibold">{property.type || 'Type TBD'}</span>
                    <span>{property.area || 'Area TBD'}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Building2 className="h-4 w-4" />
                      Utility mapped
                    </div>
                    <button
                      onClick={() => removeProperty(property.id)}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProperties;
