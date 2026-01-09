import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, CheckCircle, Download, CreditCard, 
  Smartphone, X, Loader2, ShieldCheck, 
  Lock, Calendar, User, Info
} from 'lucide-react';

const formatPKR = (amount) => {
  return `Rs ${amount?.toLocaleString() || 0}`;
};

const ResidentBills = () => {
  // 1. Start with an empty array and a loading state
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBill, setSelectedBill] = useState(null);
  const [paymentStep, setPaymentStep] = useState('idle');
  const [method, setMethod] = useState('card');

  // 2. Fetch Bills from MongoDB via your new route on mount
  useEffect(() => {
    const fetchBills = async () => {
      try {
        setLoading(true);
        // Replace with your actual backend URL
        const response = await axios.get('http://localhost:5000/api/bills');
        setBills(response.data);
      } catch (error) {
        console.error("Error fetching bills from MongoDB Atlas:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  // 3. Updated Payment Logic to update MongoDB
  const initiateSandboxPayment = async () => {
    setPaymentStep('processing');
    
    try {
      // API call to the PATCH route we created earlier
      await axios.patch(`http://localhost:5000/api/bills/pay/${selectedBill.id}`);
      
      // Simulate network delay for the "processing" feel
      setTimeout(() => {
        // Update local state so UI reflects 'Paid' immediately
        setBills(prev => prev.map(b => b.id === selectedBill.id ? { ...b, status: 'Paid' } : b));
        setPaymentStep('success');
      }, 2500);
    } catch (error) {
      console.error("Payment persistence failed:", error);
      setPaymentStep('form');
      alert("Payment gateway responded, but database update failed.");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Resident Portal</h1>
          <p className="text-gray-500 mt-1 font-medium">Official Billing & Payments</p>
        </div>
        <div className="flex gap-2 items-center text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
          <ShieldCheck className="h-3.5 w-3.5" /> PCI-DSS COMPLIANT
        </div>
      </div>

      {/* Bill List Container */}
      <div className="grid gap-4">
        {loading ? (
          // Loading State
          <div className="py-20 flex flex-col items-center justify-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Accessing Secure Records...</p>
          </div>
        ) : bills.length === 0 ? (
          // Empty State
          <div className="py-20 text-center bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-gray-400 font-medium italic">No bills found in your account history.</p>
          </div>
        ) : (
          // Real Data from MongoDB
          bills.map((bill) => (
            <motion.div 
              layout
              key={bill._id} 
              className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col md:flex-row md:items-center justify-between hover:shadow-md transition-all border-l-4 hover:border-l-blue-600"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${bill.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg leading-tight">{bill.month}</p>
                  <p className="text-xs font-mono text-gray-400 mt-1 uppercase tracking-tighter">{bill.id}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between md:justify-end gap-8 mt-4 md:mt-0">
                <div className="text-right">
                  <p className="text-2xl font-black text-gray-900">{formatPKR(bill.amount)}</p>
                  <div className="flex items-center gap-1.5 justify-end mt-1">
                    <div className={`h-1.5 w-1.5 rounded-full ${bill.status === 'Paid' ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`} />
                    <p className={`text-[10px] font-black uppercase tracking-widest ${bill.status === 'Paid' ? 'text-green-600' : 'text-orange-600'}`}>
                      {bill.status}
                    </p>
                  </div>
                </div>
                
                {bill.status === 'Unpaid' && (
                  <button 
                    onClick={() => { setSelectedBill(bill); setPaymentStep('form'); }}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                  >
                    Pay Now
                  </button>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {paymentStep !== 'idle' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">Secure Payment</h2>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Invoice: {selectedBill?.id}</p>
                </div>
                <button onClick={() => setPaymentStep('idle')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="h-6 w-6 text-gray-400" />
                </button>
              </div>

              <div className="p-8">
                {paymentStep === 'form' && (
                  <div className="space-y-8">
                    {/* Payment Method Selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setMethod('card')}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${method === 'card' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100'}`}
                      >
                        <CreditCard className={method === 'card' ? 'text-blue-600' : 'text-gray-400'} />
                        <span className={`text-xs font-bold ${method === 'card' ? 'text-blue-900' : 'text-gray-500'}`}>Credit Card</span>
                      </button>
                      <button 
                        onClick={() => setMethod('jazzcash')}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${method === 'jazzcash' ? 'border-red-600 bg-red-50/50' : 'border-gray-100'}`}
                      >
                        <Smartphone className={method === 'jazzcash' ? 'text-red-600' : 'text-gray-400'} />
                        <span className={`text-xs font-bold ${method === 'jazzcash' ? 'text-red-900' : 'text-gray-500'}`}>Mobile Wallet</span>
                      </button>
                    </div>

                    {method === 'card' ? (
                      <div className="space-y-4">
                        <input type="text" placeholder="Card Number" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 transition-colors font-medium" />
                        <div className="grid grid-cols-2 gap-4">
                          <input type="text" placeholder="MM/YY" className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 transition-colors font-medium" />
                          <input type="password" placeholder="CVV" className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 transition-colors font-medium" />
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
                        <Info className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1" />
                        <p className="text-sm text-amber-800 font-medium">A payment prompt will be sent to your JazzCash/EasyPaisa registered number.</p>
                      </div>
                    )}

                    <button 
                      onClick={initiateSandboxPayment}
                      className="w-full py-5 bg-gray-900 text-white font-black text-lg rounded-2xl hover:bg-black transition-all shadow-xl active:scale-[0.98]"
                    >
                      Pay {formatPKR(selectedBill?.amount)}
                    </button>
                  </div>
                )}

                {paymentStep === 'processing' && (
                  <div className="py-16 text-center">
                    <div className="relative inline-block">
                      <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto mb-6" />
                      <div className="absolute inset-0 bg-blue-400/10 blur-xl rounded-full" />
                    </div>
                    <p className="font-black text-gray-900 text-xl tracking-tight">Verifying Transaction</p>
                    <p className="text-sm text-gray-400 mt-2 font-medium italic">Encrypting secure tunnel to bank...</p>
                  </div>
                )}

                {paymentStep === 'success' && (
                  <div className="py-10 text-center">
                    <motion.div 
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="h-20 w-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-200"
                    >
                      <CheckCircle className="h-10 w-10" />
                    </motion.div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">Success!</h2>
                    <p className="text-sm text-gray-500 mt-2 font-medium">Invoice {selectedBill?.id} is fully settled.</p>
                    <button 
                      onClick={() => setPaymentStep('idle')} 
                      className="w-full mt-10 py-4 bg-gray-100 text-gray-900 font-bold rounded-2xl hover:bg-gray-200 transition-colors"
                    >
                      Return to Dashboard
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResidentBills;