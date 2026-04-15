import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col bg-white text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex justify-between items-center px-8 py-4 bg-white/95 backdrop-blur shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">Laundrify</h1>

        <div className="flex gap-6 text-sm md:text-base">
          <Link href="/">Home</Link>
          <Link href="/book">Book</Link>
          <Link href="/track">Track</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center py-24 px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <p className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
          🎉 First Order 20% OFF
        </p>

        <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight max-w-4xl">
          Doorstep Laundry & Dry Cleaning Service
        </h1>

        <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/90">
          Fast, affordable, and reliable laundry pickup and delivery for busy
          people. No more washing stress. No more unreliable dhobis.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            href="/book"
            className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:scale-105 transition shadow-lg"
          >
            Book Now
          </Link>

          <Link
            href="/track"
            className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-blue-700 transition"
          >
            Track Order
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl">
          <div className="bg-white/15 rounded-2xl px-6 py-4">
            🚚 Free Pickup & Delivery
          </div>
          <div className="bg-white/15 rounded-2xl px-6 py-4">
            ⏱️ 24–48 Hour Service
          </div>
          <div className="bg-white/15 rounded-2xl px-6 py-4">
            💸 Affordable Pricing
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-semibold">Our Services</h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Professional care for your daily wear, office clothes, and premium garments.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 max-w-7xl mx-auto">
          <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-xl font-bold">👕 Washing & Folding</h3>
            <p className="mt-3 text-gray-600">
              Fresh, clean, and neatly folded clothes delivered to your doorstep.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-xl font-bold">🫧 Wash + Iron</h3>
            <p className="mt-3 text-gray-600">
              Complete wash and ironing service for ready-to-wear clothes.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-xl font-bold">🧼 Dry Cleaning</h3>
            <p className="mt-3 text-gray-600">
              Premium dry cleaning for delicate fabrics and special outfits.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-xl font-bold">👔 Ironing / Press</h3>
            <p className="mt-3 text-gray-600">
              Crisp, wrinkle-free clothes ready for work, college, or events.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-xl font-bold">👗 Premium Garment Care</h3>
            <p className="mt-3 text-gray-600">
              Extra care for suits, sarees, party wear, and premium garments.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-gray-100 text-center">
        <h2 className="text-4xl font-semibold">How It Works</h2>
        <p className="mt-3 text-gray-600">
          Simple, fast, and stress-free from pickup to delivery.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">1. Schedule Pickup</h3>
            <p className="mt-2 text-gray-600">
              Select your service, pickup date, and pickup time slot.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">2. We Collect Clothes</h3>
            <p className="mt-2 text-gray-600">
              Our pickup partner collects your laundry from your doorstep.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">3. Cleaning Process</h3>
            <p className="mt-2 text-gray-600">
              Your clothes are washed, cleaned, ironed, and handled with care.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">4. Delivered to You</h3>
            <p className="mt-2 text-gray-600">
              Fresh and neatly packed clothes delivered back to your home.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-semibold">Transparent Pricing</h2>
        <p className="mt-3 text-gray-600">
          No hidden charges. Simple and affordable plans.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">Wash & Fold</h3>
            <p className="mt-4 text-3xl font-bold text-blue-600">₹80/kg</p>
            <p className="mt-3 text-gray-600">Perfect for everyday laundry.</p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">Wash + Iron</h3>
            <p className="mt-4 text-3xl font-bold text-blue-600">₹120/kg</p>
            <p className="mt-3 text-gray-600">Washed, ironed, and ready to wear.</p>
          </div>

          <div className="p-8 rounded-2xl shadow-xl border-2 border-blue-600">
            <h3 className="text-2xl font-bold">Dry Cleaning</h3>
            <p className="mt-4 text-3xl font-bold text-blue-600">₹150/item</p>
            <p className="mt-3 text-gray-600">
              Best for delicate and premium clothes.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">Ironing</h3>
            <p className="mt-4 text-3xl font-bold text-blue-600">₹10/item</p>
            <p className="mt-3 text-gray-600">
              Clean finish for work and daily wear.
            </p>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 px-6 bg-blue-50 text-center">
        <h2 className="text-4xl font-semibold">Offers That Make Laundry Better</h2>
        <p className="mt-3 text-gray-600">
          Extra value for students and repeat customers.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="text-xl font-bold">🎓 Student Discount</h3>
            <p className="mt-3 text-gray-600">
              Special pricing for college students and hostel laundry needs.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="text-xl font-bold">🎁 Loyalty Rewards</h3>
            <p className="mt-3 text-gray-600">
              Earn repeat-order benefits and exclusive discounts over time.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="text-xl font-bold">📦 Easy Order Tracking</h3>
            <p className="mt-3 text-gray-600">
              Track your laundry with ID or phone number whenever you need.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
<section className="py-20 px-6 bg-gray-50 text-center">
  <h2 className="text-4xl font-semibold">Trusted by Customers</h2>
  <p className="mt-3 text-gray-600">
    See why people are switching to Laundrify
  </p>

  <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="flex items-center justify-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
          R
        </div>
        <h4 className="font-semibold">Rahul Sharma</h4>
      </div>
      <p className="mt-4 text-lg text-yellow-500">⭐⭐⭐⭐⭐</p>
      <p className="mt-4 text-gray-600">
        "Super fast pickup and delivery. Very convenient for my busy schedule."
      </p>
    </div>

    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="flex items-center justify-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 font-bold text-white">
          P
        </div>
        <h4 className="font-semibold">Priya Verma</h4>
      </div>
      <p className="mt-4 text-lg text-yellow-500">⭐⭐⭐⭐⭐</p>
      <p className="mt-4 text-gray-600">
        "My clothes came back fresh, clean, and neatly packed. Loved the service."
      </p>
    </div>

    <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="flex items-center justify-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 font-bold text-white">
          A
        </div>
        <h4 className="font-semibold">Arjun Patel</h4>
      </div>
      <p className="mt-4 text-lg text-yellow-500">⭐⭐⭐⭐⭐</p>
      <p className="mt-4 text-gray-600">
        "Tracking feature is very useful. Much better than local laundry options."
      </p>
    </div>
  </div>

  <div className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-gray-600 md:flex-row md:gap-8">
    <div>✔️ 500+ Orders Completed</div>
    <div>✔️ 4.9★ Average Rating</div>
    <div>✔️ Trusted by Students & Professionals</div>
  </div>
</section>

      {/* Blog Preview */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-semibold">Laundry Tips & Fabric Care</h2>
        <p className="mt-3 text-gray-600">
          Helpful tips to keep your clothes fresh and long-lasting.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="rounded-2xl border p-8 shadow-sm bg-white">
            <h3 className="text-xl font-bold">How to Remove Tough Stains</h3>
            <p className="mt-3 text-gray-600">
              Learn quick ways to handle common stains before washing.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm bg-white">
            <h3 className="text-xl font-bold">Best Fabric Care Tips</h3>
            <p className="mt-3 text-gray-600">
              Keep delicate clothes safe with simple care habits.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm bg-white">
            <h3 className="text-xl font-bold">Why Regular Ironing Matters</h3>
            <p className="mt-3 text-gray-600">
              Maintain a neat, professional look with proper garment finishing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 text-center bg-blue-600 text-white">
        <h2 className="text-4xl font-semibold">Ready to save time?</h2>
        <p className="mt-4 text-white/90">
          Schedule your laundry pickup in less than 30 seconds.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-col sm:flex-row">
          <Link
            href="/book"
            className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:scale-105 transition shadow-lg"
          >
            Schedule Pickup
          </Link>

          <Link
            href="/track"
            className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-blue-700 transition"
          >
            Track Laundry
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t">
        © 2026 Laundrify. All rights reserved.
      </footer>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg px-4 py-3 flex items-center justify-between md:hidden">
        <span className="text-sm font-medium">Book your laundry now</span>
        <Link
          href="/book"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
        >
          Book Now
        </Link>
      </div>
    </main>
  );
}