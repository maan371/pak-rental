"use client";
import { useSearchParams } from 'next/navigation';
import { CheckCircle, ShieldAlert, PhoneCall, Home, ReceiptText, Sparkles } from 'lucide-react';

export default function BookingSuccessPage() {
  const searchParams = useSearchParams();
  
  const clientName = searchParams.get('name') || 'Guest User';
  const reservedCar = searchParams.get('car') || 'Premium Fleet Vehicle';
  const finalBill = searchParams.get('total') || '0';
  const totalDays = searchParams.get('days') || '1';
  const confirmationID = searchParams.get('ref') || 'PAK-000000';

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-16 px-4">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200/60 shadow-2xl overflow-hidden relative">
        
        {/* Visual Achievement Header Banner */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 text-white p-8 text-center space-y-3 relative border-b border-emerald-950/20">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400"></div>
          <div className="mx-auto bg-emerald-500/10 text-emerald-400 p-3 rounded-full w-fit border border-emerald-500/20 shadow-inner animate-pulse">
            <CheckCircle size={40} className="stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight flex items-center justify-center gap-2">
              <Sparkles className="text-amber-400" size={18} /> Booking Confirmed
            </h1>
            <p className="text-slate-400 text-xs font-medium">Your vehicle has been successfully reserved</p>
          </div>
        </div>

        {/* Invoice Body Layer */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center text-xs font-bold border-b border-slate-200/80 pb-4">
              <span className="text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><ReceiptText size={14}/> Invoice Summary</span>
              <span className="font-mono text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                {confirmationID}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lead Driver</p>
                <p className="font-bold text-slate-800 mt-0.5">{clientName}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Duration</p>
                <p className="font-bold text-slate-800 mt-0.5">{totalDays} Day(s)</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Reserved Fleet Asset</p>
                <p className="font-black text-emerald-800 mt-0.5">{reservedCar}</p>
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-4 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Payment Method</p>
                <p className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md mt-0.5 w-fit">Cash on Delivery</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Amount Due</p>
                <p className="text-2xl font-black text-slate-900 mt-0.5">PKR {Number(finalBill).toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Verification Advisory Alert Callout */}
          <div className="flex gap-3 text-xs text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200/80 leading-relaxed">
            <ShieldAlert size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p>
              <strong>Security Protocol Notice:</strong> A verification manager will contact you at your provided mobile number shortly. Please ensure your physical smartphone and original CNIC document are accessible.
            </p>
          </div>

          {/* Control Navigation Flow Anchors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button onClick={() => window.location.href = '/cars'} className="bg-slate-950 hover:bg-slate-900 text-white font-bold py-3.5 rounded-xl text-xs transition-all shadow-md tracking-wider uppercase flex items-center justify-center gap-2">
              <Home size={14}/> Back to Fleet
            </button>
            <a href="tel:+923001234567" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-3.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 tracking-wider uppercase">
              <PhoneCall size={14}/> Call Support
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}