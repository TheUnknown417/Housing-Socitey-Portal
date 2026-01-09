import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Clock, XCircle, Download } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { useAuth } from '../../context/AuthContext';

const ResidentNOC = () => {
  const { user } = useAuth();
  const [nocData, setNocData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNOC();
  }, []);

  const fetchNOC = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/residents/noc');
      setNocData(response.data.data);
    } catch (error) {
      console.error('Error fetching NOC:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  const getStatusBadge = () => {
    if (nocData?.nocStatus === 'approved') {
      return (
        <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl font-semibold text-sm border-2 border-emerald-200 flex items-center gap-2">
          <CheckCircle className="h-4 w-4" />
          Approved
        </span>
      );
    }
    if (nocData?.nocStatus === 'rejected') {
      return (
        <span className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold text-sm border-2 border-red-200 flex items-center gap-2">
          <XCircle className="h-4 w-4" />
          Rejected
        </span>
      );
    }
    return (
      <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-xl font-semibold text-sm border-2 border-amber-200 flex items-center gap-2">
        <Clock className="h-4 w-4" />
        Pending Approval
      </span>
    );
  };

  // Get full house number in format "280-A"
  const fullHouseNumber = nocData?.fullHouseNumber || 
    (nocData?.houseNumber && nocData?.block 
      ? `${nocData.houseNumber}-${nocData.block}` 
      : nocData?.houseNumber || user?.houseNumber || 'N/A');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">NOC Certificate</h1>
        <p className="text-gray-600">View your No Objection Certificate status and document</p>
      </div>

      {/* NOC Card */}
      <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Your NOC Status</h2>
            <p className="text-gray-600 mt-1">No Objection Certificate for your property</p>
          </div>
          {getStatusBadge()}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 font-semibold mb-1">House Number</p>
              <p className="text-lg font-bold text-gray-900">{fullHouseNumber}</p>
            </div>
            {nocData?.houseOwner && (
              <div>
                <p className="text-sm text-gray-600 font-semibold mb-1">House Owner</p>
                <p className="text-lg font-bold text-gray-900">{nocData.houseOwner}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-600 font-semibold mb-1">Verification Status</p>
              <p className={`text-lg font-bold ${nocData?.verified ? 'text-emerald-600' : 'text-gray-600'}`}>
                {nocData?.verified ? 'Verified' : 'Not Verified'}
              </p>
            </div>
          </div>

          {nocData?.nocStatus === 'approved' && nocData?.nocPdf && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 font-semibold mb-3">NOC Document</p>
                <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">NOC Certificate</p>
                        <p className="text-sm text-gray-600">PDF Document</p>
                      </div>
                    </div>
                    <a
                      href={nocData.nocPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {nocData?.nocStatus === 'pending' && (
            <div className="p-6 bg-amber-50 rounded-xl border-2 border-amber-200">
              <p className="text-amber-800 font-semibold">
                Your NOC request is pending approval from the admin. You will be notified once it's approved.
              </p>
            </div>
          )}

          {nocData?.nocStatus === 'rejected' && (
            <div className="p-6 bg-red-50 rounded-xl border-2 border-red-200">
              <p className="text-red-800 font-semibold">
                Your NOC request has been rejected. Please contact the admin for more information.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResidentNOC;