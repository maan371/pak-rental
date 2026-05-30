import Link from "next/link";

const cars = [
  {
    id: 1,
    name: "BMW X5",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    price: 220,
  },
  {
    id: 2,
    name: "Tesla Model 3",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
    price: 240,
  },
  {
    id: 3,
    name: "Ford Mustang",
    image:
      "https://images.unsplash.com/photo-1511789005802-3d26a6a302cd?auto=format&fit=crop&w=1200&q=80",
    price: 210,
  },
];

export default function FeaturedCars() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Cars
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white rounded-3xl overflow-hidden shadow-xl"
          >
            <img
              src={car.image}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {car.name}
              </h3>

              <p className="text-green-600 font-bold mt-3">
                ${car.price} / day
              </p>

              <Link href="/cars">
                <button className="mt-5 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">
                  View Cars
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}