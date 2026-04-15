export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-4xl font-bold text-center">Contact Us</h1>
        <p className="mt-4 text-center text-gray-600">
          We’re here to help with bookings, tracking, partnerships, and support.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold">Get in Touch</h2>
            <p className="mt-4 text-gray-700">📞 +91 98765 43210</p>
            <p className="mt-2 text-gray-700">📧 laundrify@gmail.com</p>
            <p className="mt-2 text-gray-700">📍 Pune, India</p>
          </div>

          <div className="rounded-xl border bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold">Quick Support</h2>
            <p className="mt-4 text-gray-600">
              Need help with a pickup, payment, or order status?
            </p>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-xl border bg-blue-50 p-6">
          <h2 className="text-2xl font-semibold">Why customers trust Laundrify</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-white p-4 shadow-sm">
              🚚 Free pickup & delivery
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm">
              ⏱️ Fast 24–48 hour service
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm">
              💸 Transparent pricing
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}