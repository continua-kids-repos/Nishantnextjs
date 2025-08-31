"use client";
import { useState, useEffect } from "react";

export default function PopupForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div
        className="relative w-[420px] md:w-[500px] p-10 
                   rounded-t-3xl border-2 border-white shadow-2xl
                   bg-[rgb(254,192,185)] backdrop-blur-xl"
        style={{
          borderBottomLeftRadius: "0px",
          borderBottomRightRadius: "0px",
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center 
                     rounded-full bg-white/30 backdrop-blur-md border border-white/50 
                     text-black hover:bg-white/50 transition font-bold"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-black drop-shadow-lg">
          Book Your Appointment
        </h2>

        <form className="flex flex-col gap-5">
          <div>
            <label className="block font-semibold text-black text-lg">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-white text-black border border-white p-4 text-lg rounded-lg focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-black text-lg">Mobile</label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              className="w-full bg-white text-black border border-white p-4 text-lg rounded-lg focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-black text-lg">Select Location</label>
            <select className="w-full bg-white text-black border border-white p-4 text-lg rounded-lg focus:ring-2 focus:ring-orange-400">
              <option>Gurgaon</option>
              <option>Delhi</option>
              <option>Noida</option>
            </select>
          </div>

          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-1" />
            <label htmlFor="terms" className="text-black text-sm">
              I have read and agree to the{" "}
              <span className="text-orange-700 font-semibold">
                Terms and Conditions
              </span>
            </label>
          </div>

          {/* Submit Button at Bottom */}
          <button
            type="submit"
            className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-4 rounded-lg w-full text-xl font-bold shadow-lg transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
