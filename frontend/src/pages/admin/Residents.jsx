import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, Filter, Phone, Mail, Search, CheckCircle, XCircle, Clock, Upload, FileText } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';

const AdminResidents = () => {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [nocFilter, setNocFilter] = useState('All');
  const [selectedResident, setSelectedResident] = useState(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [nocPdf, setNocPdf] = useState(null);
  const [houseOwner, setHouseOwner] = useState('');
  const [approving, setApproving] = useState(false);

  useEffect(() => {
    fetchResidents();
  }, []);

  const fetchResidents = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/residents');
      if (response.data.success) {
        setResidents(response.data.data || []);
      } else {
        console.error('Failed to fetch residents:', response.data.message);
        setResidents([]);
      }
    } catch (error) {
      console.error('Error fetching residents:', error);
      if (error.response?.status === 401) {
        return;
      }
      setResidents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveNOC = async () => {
    if (!nocPdf) {
      alert('Please upload NOC PDF');
      return;
    }

    try {
      setApproving(true);
      await axiosInstance.put(`/residents/${selectedResident._id}/approve-noc`, {
        nocPdf,
        houseOwner,
      });
      setShowApprovalModal(false);
      setSelectedResident(null);
      setNocPdf(null);
      setHouseOwner('');
      fetchResidents();
    } catch (error) {
      console.error('Error approving NOC:', error);
      alert('Failed to approve NOC');
    } finally {
      setApproving(false);
    }
  };

  const handleRejectNOC = async (id) => {
    if (!window.confirm('Are you sure you want to reject this NOC request?')) {
      return;
    }

    try {
      await axiosInstance.put(`/residents/${id}/reject-noc`);
      fetchResidents();
    } catch (error) {
      console.error('Error rejecting NOC:', error);
      alert('Failed to reject NOC');
    }
  };

  const filtered = useMemo(() => {
    return residents.filter((resident) => {
      // Create full house number for search
      const fullHouse = resident.houseNumber && resident.block 
        ? `${resident.houseNumber}-${resident.block}` 
        : resident.houseNumber || '';

      const matchesSearch =
        resident.name?.toLowerCase().includes(search.toLowerCase()) ||
        fullHouse.toLowerCase().includes(search.toLowerCase()) ||
        resident.houseNumber?.toLowerCase().includes(search.toLowerCase()) ||
        resident.email?.toLowerCase().includes(search.toLowerCase());
      
      const matchesFilter = filter === 'All' ? true : 
        (filter === 'Verified' ? resident.verified : !resident.verified);
      
      const matchesNocFilter = nocFilter === 'All' ? true : 
        resident.nocStatus === nocFilter.toLowerCase();
      
      return matchesSearch && matchesFilter && matchesNocFilter;
    });
  }, [residents, search, filter, nocFilter]);

  const pendingCount = residents.filter(r => r.nocStatus === 'pending').length;
  const verifiedCount = residents.filter(r => r.verified).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Residents Directory</h1>
        <p className="text-gray-600">Manage residents and approve NOC requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold">Total Residents</p>
              <p className="text-2xl font-bold text-gray-900">{residents.length}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold">Pending NOC</p>
              <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
            </div>
            <Clock className="h-8 w-8 text-amber-500" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-semibold">Verified</p>
              <p className="text-2xl font-bold text-emerald-600">{verifiedCount}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">All Residents</h2>
            <p className="text-gray-600 mt-1">Approve NOC requests to verify residents</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, house, or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {['All', 'Verified', 'Unverified'].map((option) => (
                <button
                  key={option}
                  onClick={() => setFilter(option)}
                  className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all border-2 ${
                    filter === option
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg'
                      : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* NOC Status Filter */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <span className="text-sm font-semibold text-gray-700 py-2">NOC Status:</span>
          {['All', 'Pending', 'Approved', 'Rejected'].map((option) => (
            <button
              key={option}
              onClick={() => setNocFilter(option)}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all border-2 ${
                nocFilter === option
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg'
                  : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Residents Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No residents found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((resident, idx) => {
              // Display house number in format "280-A"
              const displayHouse = resident.houseNumber && resident.block
                ? `${resident.houseNumber}-${resident.block}`
                : resident.houseNumber || 'N/A';

              return (
                <motion.div
                  key={resident._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">House</p>
                      <p className="text-xl font-bold text-gray-900">{displayHouse}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {resident.nocStatus === 'pending' && (
                        <span className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-700 border-2 border-amber-200">
                          <Clock className="h-3 w-3 inline mr-1" />
                          Pending
                        </span>
                      )}
                      {resident.nocStatus === 'approved' && (
                        <span className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-700 border-2 border-emerald-200">
                          <CheckCircle className="h-3 w-3 inline mr-1" />
                          Approved
                        </span>
                      )}
                      {resident.nocStatus === 'rejected' && (
                        <span className="px-3 py-1 rounded-lg text-xs font-bold bg-red-100 text-red-700 border-2 border-red-200">
                          <XCircle className="h-3 w-3 inline mr-1" />
                          Rejected
                        </span>
                      )}
                      {resident.verified && (
                        <span className="px-2 py-1 rounded text-xs font-bold bg-blue-100 text-blue-700">
                          Verified
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-3 mb-4">
                    <h3 className="text-lg font-bold text-gray-900">{resident.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="h-4 w-4 text-gray-400" />
                      {resident.email}
                    </div>
                    {resident.phone && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4 text-gray-400" />
                        {resident.phone}
                      </div>
                    )}
                    {resident.houseOwner && (
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold">Owner:</span> {resident.houseOwner}
                      </div>
                    )}
                  </div>
                  {resident.nocStatus === 'pending' && (
                    <div className="flex gap-2 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => {
                          setSelectedResident(resident);
                          setHouseOwner(resident.houseOwner || '');
                          setShowApprovalModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="h-4 w-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectNOC(resident._id)}
                        className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-600 font-semibold rounded-xl transition-all"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Approval Modal */}
      {showApprovalModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Approve NOC</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">House:</span>{' '}
                  {selectedResident?.houseNumber && selectedResident?.block
                    ? `${selectedResident.houseNumber}-${selectedResident.block}`
                    : selectedResident?.houseNumber || 'N/A'}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  <span className="font-semibold">Resident:</span> {selectedResident?.name}
                </p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  House Owner Name
                </label>
                <input
                  type="text"
                  value={houseOwner}
                  onChange={(e) => setHouseOwner(e.target.value)}
                  placeholder="Enter house owner name"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  NOC PDF URL
                </label>
                <input
                  type="text"
                  value={nocPdf || ''}
                  onChange={(e) => setNocPdf(e.target.value)}
                  placeholder="Enter NOC PDF URL or path"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                />
                <p className="text-xs text-gray-500 mt-1">Upload PDF and paste the URL here</p>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowApprovalModal(false);
                    setSelectedResident(null);
                    setNocPdf(null);
                    setHouseOwner('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveNOC}
                  disabled={approving || !nocPdf}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
                >
                  {approving ? 'Approving...' : 'Approve NOC'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminResidents;