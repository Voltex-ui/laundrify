"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function Partners() {
  const [businessName, setBusinessName] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [partners, setPartners] = useState<any[]>([]);

  // Add partner instantly
  const handleSubmit = async () => {
    const { error } = await supabase.from("partners").insert([
      {
        business_name: businessName,
        location,
        contact,
      },
    ]);

    if (error) {
      alert("Error submitting");
    } else {
      alert("Partner added!");
      setBusinessName("");
      setLocation("");
      setContact("");
      fetchPartners();
    }
  };

  // Fetch all partners
  const fetchPartners = async () => {
    const { data } = await supabase
      .from("partners")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setPartners(data);
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center">
        Our Laundry Partners
      </h1>

      {/* FORM */}
      <div className="mt-8 space-y-4">
        <input
          className="w-full p-3 border rounded-lg"
          placeholder="Business Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
        />

        <input
          className="w-full p-3 border rounded-lg"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          className="w-full p-3 border rounded-lg"
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full p-3 bg-green-600 text-white rounded-lg hover:scale-105 transition"
        >
          Add Partner
        </button>
      </div>

      {/* PARTNER LIST */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Available Partners</h2>

        <div className="space-y-4">
          {partners.map((p) => (
            <div key={p.id} className="p-4 border rounded-xl shadow-sm">
              <h3 className="font-bold">{p.business_name}</h3>
              <p className="text-gray-600">{p.location}</p>
              <p>{p.contact}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}