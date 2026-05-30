"use client";
import { useState, use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Snowflake, Key, Info, Star, Calendar, Shield, CreditCard } from 'lucide-react';

const MOCK_FLEET = {
  "1": { title: 'Toyota Fortuner Legender', type: 'SUV', transmission: 'Automatic', fuel: 'Diesel', price: 35000, city: 'Islamabad', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800', vendor: 'Indus Luxury Wheels' },
  "2": { title: 'Honda Civic Oriel', type: 'Sedan', transmission: 'Automatic', fuel: 'Petrol', price: 15000, city: 'Lahore', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800', vendor: 'Lahore Rent Car' },
  "3": { title: 'Suzuki Alto VXL', type: 'Hatchback', transmission: 'Automatic', fuel: 'Petrol', price: 5000, city: 'Karachi', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800', vendor: 'Karachi Wheels' }
};

export default function CarDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const car = MOCK_FLEET[params.id] || MOCK_FLEET["1"];

  // Interactive Form State variables
  const [fullname, setFullname] = useState('');
  const [cnic, setCnic] = useState('');
  const [phone, setPhone] = useState('');
  const [days, setDays] = useState(1);
  const [securityAgreement, setSecurityAgreement] = useState(false);
  const [totalFare, setTotalFare] = useState(car.price);

  useEffect(() => {
    setTotalFare(car.price * (Number(days) || 1));
  }, [days, car.price]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!securityAgreement) {
      alert("Please accept the identity verification check statement.");
      return;
    }
    // Route to confirmation layout screen passing specific state payloads
    router.push(`/booking-success?name=${encodeURIComponent(fullname)}&car=${encodeURIComponent(car.title)}&total=${totalFare}&days=${days}&ref=PAK-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Interactive Media Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden p-4">
            <div className="relative h-96 w-full rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
              <img src={car.image} alt={car.title} className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 border border-white/10">
                <Star size={14} className="text-amber-400 fill-amber-400" /> 4.9 (48 Reviews)
              </div>
            </div>

            <div className="pt-6 px-2">
              <span className="text-xs font-black tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg uppercase inline-block">{car.vendor}</span>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-3">{car.title}</h1>
              <p className="text-slate-500 text-sm mt-1">Premium vehicle category stationed in <strong className="text-slate-800">{car.city}</strong>. Cleaned and sanitized prior to every drop-off rotation.</p>
            </div>
          </div>

          {/* Luxury Specifications Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Snowflake, label: 'Climate Control', val: 'Dual Zone AC' },
              { icon: ShieldCheck, label: 'Insurance Policy', val: 'Comprehensive' },
              { icon: Key, label: 'Transmission', val: car.transmission },
              { icon: Info, label: 'Fuel Condition', val: 'Full to Full' }
            ].map((spec, i) => (
              <div key={i} className="bg-white border border-slate-200/60 p-5 rounded-2xl text-center shadow-sm">
                <spec.icon className="mx-auto text-emerald-600 mb-2" size={24} />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{spec.label}</p>
                <p className="text-sm font-black text-slate-800 mt-1">{spec.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Checkout Form Component */}
        <div>
          <div className="bg-white border border-slate-200/60 rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden sticky top-28">
            <div className="bg-slate-900 text-white p-6">
              <h2 className="text-xl font-black tracking-tight">Reservation Details</h2>
              <p className="text-slate-400 text-xs mt-1">Complete your registration to lock in this rate.</p>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name (As on CNIC)</label>
                <input type="text" required value={fullname} onChange={(e)=>setFullname(e.target.value)} placeholder="e.g., Kamran Khan" className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">CNIC Number</label>
                <input type="text" required value={cnic} onChange={(e)=>setCnic(e.target.value)} placeholder="35201-XXXXXXX-X" className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mobile Number</label>
                <input type="tel" required value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="03001234567" className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Rental Duration (Days)</label>
                <div className="relative">
                  <input type="number" min="1" max="30" required value={days} onChange={(e)=>setDays(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" />
                  <Calendar className="absolute right-4 top-3.5 text-slate-400" size={16} />
                </div>
              </div>

              {/* Dynamic Bill Calculation Block */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60 space-y-2 mt-2">
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>Daily Rate:</span>
                  <span>PKR {car.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>Duration total:</span>
                  <span>{days} Day(s)</span>
                </div>
                <div className="flex justify-between text-sm font-black border-t border-slate-200 pt-2 text-slate-900">
                  <span>Estimated Total:</span>
                  <span className="text-emerald-700 font-black">PKR {totalFare.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-2">
                <input type="checkbox" id="verifyCheck" required checked={securityAgreement} onChange={(e)=>setSecurityAgreement(e.target.checked)} className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4 cursor-pointer" />
                <label htmlFor="verifyCheck" className="text-[11px] text-slate-500 font-medium leading-relaxed select-none cursor-pointer">
                  I certify that I possess an active driving license and will present my original physical CNIC at time of pickup.
                </label>
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-600/10 transition-all text-center tracking-wide mt-2 uppercase text-xs">
                Confirm Booking Request
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}