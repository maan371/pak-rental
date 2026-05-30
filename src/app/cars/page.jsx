"use client";
import { useState } from 'react';
import { SlidersHorizontal, Car, Fuel, Gauge, User, MapPin } from 'lucide-react';

// Mock data representing database results
const MOCK_CARS = [
  { id: '1', title: 'Toyota Fortuner Legender', type: 'SUV', transmission: 'Automatic', fuel: 'Diesel', price: 35000, city: 'Islamabad', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600', driverOption: 'With Driver' },
  { id: '2', title: 'Honda Civic Oriel', type: 'Sedan', transmission: 'Automatic', fuel: 'Petrol', price: 15000, city: 'Lahore', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600', driverOption: 'Self Drive' },
  { id: '3', title: 'Suzuki Alto VXL', type: 'Hatchback', transmission: 'Automatic', fuel: 'Petrol', price: 5000, city: 'Karachi', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600', driverOption: 'Self Drive' },
];

export default function CarsPage() {
  const [selectedType, setSelectedType] = useState('All');
  const [driverFilter, setDriverFilter] = useState('All');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Sub-Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white py-8 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Available Fleet in Pakistan</h1>
            <p className="text-emerald-200 text-sm mt-1">Showing verified cars with transparent pricing. No hidden security deposit hassles.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-sm flex items-center gap-2">
            <MapPin size={16} className="text-amber-400" />
            <span>Standard Location: <strong>All Cities</strong></span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filter Panel */}
        <aside className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <SlidersHorizontal size={18} className="text-emerald-700" />
            <h2 className="font-bold text-slate-800 text-lg">Filter Options</h2>
          </div>

          {/* Vehicle Segment Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Vehicle Type</label>
            <div className="space-y-2">
              {['All', 'Sedan', 'SUV', 'Hatchback'].map((type) => (
                <button 
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${selectedType === type ? 'bg-emerald-50 text-emerald-700 font-semibold border-l-4 border-emerald-600' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Chauffeur Option Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Rental Mode</label>
            <div className="space-y-2">
              {['All', 'Self Drive', 'With Driver'].map((mode) => (
                <button 
                  key={mode}
                  onClick={() => setDriverFilter(mode)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${driverFilter === mode ? 'bg-amber-50 text-amber-800 font-semibold border-l-4 border-amber-500' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Dynamic Cars Grid */}
        <main className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_CARS
            .filter(car => selectedType === 'All' || car.type === selectedType)
            .filter(car => driverFilter === 'All' || car.driverOption === driverFilter)
            .map((car) => (
              <div key={car.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-48 bg-slate-100">
                    <img src={car.image} alt={car.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1 text-xs font-bold rounded-md">
                      {car.driverOption}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{car.title}</h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin size={12}/> {car.city}, Pakistan
                        </p>
                      </div>
                      <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-bold">{car.type}</span>
                    </div>

                    {/* Features Badges Grid */}
                    <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-50 text-xs text-slate-600">
                      <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-lg">
                        <Gauge size={14} className="text-slate-400" />
                        <span>{car.transmission}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-lg">
                        <Fuel size={14} className="text-slate-400" />
                        <span>{car.fuel}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-lg">
                        <User size={14} className="text-slate-400" />
                        <span>5 Seats</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing & Booking Trigger */}
                <div className="p-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Per Day Rate</p>
                    <p className="text-xl font-black text-slate-900">PKR {car.price.toLocaleString()}</p>
                  </div>
                  <a href={`/cars/${car.id}`} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-emerald-700/10 transition-all">
                    View Details
                  </a>
                </div>
              </div>
          ))}
        </main>
      </div>
    </div>
  );
}