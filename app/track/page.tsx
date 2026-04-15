"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Booking = {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  clothes_type: string;
  pickup_date: string;
  status: string;
  created_at?: string;
};

export default function Track() {
  const [trackingId, setTrackingId] = useState("");
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleTrackById() {
    if (!trackingId) {
      alert("Please enter your tracking ID");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", trackingId.trim())
      .single();

    setLoading(false);

    if (error) {
      console.log(error);
      alert("Booking not found");
      setBookings([]);
      return;
    }

    setBookings([data]);
  }

  async function handleTrackByPhone() {
    if (!phone) {
      alert("Please enter your phone number");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("phone", phone.trim())
      .order("created_at", { ascending: false })
      .limit(5);

    setLoading(false);

    if (error) {
      console.log(error);
      alert(error.message);
      setBookings([]);
      return;
    }

    if (!data || data.length === 0) {
      alert("No bookings found for this phone number");
      setBookings([]);
      return;
    }

    setBookings(data);
  }

  const statusColor = (status: string) => {
    if (status === "Pending") return "bg-yellow-100 text-yellow-800";
    if (status === "Picked Up") return "bg-blue-100 text-blue-800";
    if (status === "Washing") return "bg-purple-100 text-purple-800";
    if (status === "Out for Delivery") return "bg-orange-100 text-orange-800";
    if (status === "Delivered") return "bg-green-100 text-green-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Track Your Order</h1>
            <p className="mt-2 text-gray-600">
              Search by tracking ID or use your phone number if the ID is lost
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-4">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Tracking ID
              </label>
              <input
                type="text"
                placeholder="Enter Tracking ID"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button
                onClick={handleTrackById}
                disabled={loading}
                className="mt-3 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Checking..." : "Search by ID"}
              </button>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="Enter Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button
                onClick={handleTrackByPhone}
                disabled={loading}
                className="mt-3 w-full rounded-lg bg-emerald-600 p-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                {loading ? "Checking..." : "Search by Phone"}
              </button>
            </div>
          </div>
        </div>

        {bookings.length > 0 && (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl bg-white p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900">Booking Details</h2>

                <div className="mt-6 space-y-3 rounded-xl border border-gray-200 bg-slate-50 p-5">
                  <div>
                    <span className="font-semibold text-gray-800">Tracking ID:</span>
                    <p className="break-all text-gray-700">{booking.id}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-800">Name:</span>
                    <p className="text-gray-700">{booking.customer_name}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-800">Phone:</span>
                    <p className="text-gray-700">{booking.phone}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-800">Address:</span>
                    <p className="text-gray-700">{booking.address}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-800">Service:</span>
                    <p className="text-gray-700">{booking.clothes_type}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-800">Pickup Date:</span>
                    <p className="text-gray-700">{booking.pickup_date}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800">Status:</span>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${statusColor(
                        booking.status || "Pending"
                      )}`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}