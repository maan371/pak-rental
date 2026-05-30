export default function SearchBox() {
  return (
    <div className="max-w-6xl mx-auto -mt-16 relative z-10">
      <div className="bg-white rounded-3xl shadow-2xl p-8 grid md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Pickup Location"
          className="border p-3 rounded-xl"
        />

        <input
          type="date"
          className="border p-3 rounded-xl"
        />

        <input
          type="date"
          className="border p-3 rounded-xl"
        />

        <button className="bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Search Cars
        </button>
      </div>
    </div>
  );
}