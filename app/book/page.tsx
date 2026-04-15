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

export default function Book() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [clothesType, setClothesType] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  async function handleBooking() {
    if (!name || !phone || !address || !clothesType || !pickupDate) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("bookings")
      .insert([
        {
          customer_name: name,
          phone,
          address,
          clothes_type: clothesType,
          pickup_date: pickupDate,
        },
      ])
      .select()
      .single();

    setLoading(false);

    if (error) {
      console.log(error);
      alert(error.message);
      return;
    }

    setBooking(data);
    setName("");
    setPhone("");
    setAddress("");
    setClothesType("");
    setPickupDate("");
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
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Schedule Your Pickup</h1>
            <p className="mt-2 text-gray-600">
              Book your laundry pickup in less than 30 seconds
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-green-100 p-3 text-center font-medium text-green-800">
            🎉 First Order 20% OFF
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Pickup Address
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Service Type
              </label>
              <select
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                value={clothesType}
                onChange={(e) => setClothesType(e.target.value)}
              >
                <option value="">Select Service</option>
                <option value="Wash & Fold">Wash & Fold</option>
                <option value="Wash + Iron">Wash + Iron</option>
                <option value="Dry Cleaning">Dry Cleaning</option>
                <option value="Ironing">Ironing</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Pickup Date
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>

            <button
              onClick={handleBooking}
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </div>

        {booking && (
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed</h2>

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
        )}
      </div>
    </main>
  );
}