
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const boards = [
  {
    id: "petite",
    name: "Petite Charcuterie Box",
    serves: "Serves 1",
    price: 15,
    size: '5 × 5"',
  },
  {
    id: "small",
    name: "Small Charcuterie Board",
    serves: "Serves 4–8",
    price: 110,
    size: '14 × 10"',
  },
  {
    id: "standard",
    name: "Standard Charcuterie Board",
    serves: "Serves 8–12",
    price: 175,
    size: '18 × 12"',
  },
  {
    id: "large",
    name: "Large Charcuterie Board",
    serves: "Serves 12–16",
    price: 210,
    size: '21 × 14"',
  },
];

const inputClass =
  "w-full border border-[#8B5E3C] bg-transparent px-5 py-4 text-lg outline-none focus:border-[#2A2623] transition-colors";

const labelClass =
  "block text-lg tracking-wide text-[#5A514B] mb-2";

const sectionClass =
  "uppercase tracking-[0.3em] text-sm text-[#8A7B70] mb-8";

export default function BoardInquiryPage() {
  const router = useRouter();

  const [quantities, setQuantities] = useState<Record<string, number>>({
    petite: 0,
    small: 0,
    standard: 0,
    large: 0,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const subtotal = boards.reduce(
    (total, board) =>
      total + board.price * quantities[board.id],
    0
  );

  const updateQuantity = (id: string, value: string) => {
    const quantity = Math.max(0, Math.floor(Number(value) || 0));

    setQuantities((previous) => ({
      ...previous,
      [id]: quantity,
    }));
  };

  const sendEmail = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (subtotal === 0) {
      setError("Please select at least one charcuterie offering.");
      return;
    }

    if (quantities.petite > 0 && quantities.petite < 8) {
      setError("Petite Charcuterie Boxes require a minimum order of 8.");
      return;
    }

    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      deliveryDate: formData.get("deliveryDate"),
      deliveryTime: formData.get("deliveryTime"),
      address: formData.get("address"),
      apartment: formData.get("apartment"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip: formData.get("zip"),
      occasion: formData.get("occasion"),
      allergies: formData.get("allergies"),
      message: formData.get("message"),
      quantities,
    };

    setSubmitting(true);

    try {
      const response = await fetch("/api/board-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to submit your inquiry."
        );
      }

      router.push("/thank-you");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-white text-[#2A2623] min-h-screen">

      <Navbar />

      {/* HERO */}
      <section className="px-8 md:px-20 pt-16 pb-20">

        <p className="uppercase tracking-[0.4em] text-sm text-[#8A7B70] mb-6">
          Charcuterie Board Inquiry
        </p>

        <h1 className="text-5xl md:text-7xl font-serif leading-none max-w-5xl">
          Let’s curate something special
        </h1>

        <p className="mt-10 text-2xl leading-9 max-w-3xl text-[#5A514B]">
          Select your charcuterie offerings and tell us about your
          occasion. We’ll thoughtfully prepare your order and
          coordinate delivery.
        </p>

        <p className="mt-6 text-base uppercase tracking-[0.2em] text-[#8A7B70]">
          Please allow 2-3 business days for a response
        </p>

      </section>

      {/* FORM */}
      <section className="px-8 md:px-20 pb-28">

        <form
          onSubmit={sendEmail}
          className="max-w-3xl mx-auto border border-[#D8CEC4] rounded-[2rem] bg-white p-8 md:p-12"
        >

          {/* CONTACT INFORMATION */}
          <div className="mb-14 space-y-6">

            <p className={sectionClass}>
              Contact Information
            </p>

            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className={inputClass}
              />
            </div>

          </div>

          {/* BOARD SELECTION */}
          <div className="mb-14">

            <p className={sectionClass}>
              Select Your Charcuterie Boards
            </p>

            <div className="space-y-6">

              {boards.map((board) => (
                <div
                  key={board.id}
                  className="border border-[#D8CEC4] p-5 md:p-6"
                >

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">

                    <div>

                      <h3 className="font-serif text-2xl">
                        {board.name}
                      </h3>

                      <p className="mt-2 text-[#8A7B70]">
                        {board.serves} · {board.size}
                      </p>

                      <p className="mt-2 text-lg">
                        ${board.price.toFixed(2)}
                      </p>

                      {board.id === "petite" && (
                        <p className="mt-2 text-sm text-[#8B5E3C]">
                          Minimum order of 8 boxes
                        </p>
                      )}

                    </div>

                    <div className="w-24">

                      <label
                        htmlFor={board.id}
                        className="block text-sm mb-2 text-[#5A514B]"
                      >
                        Quantity
                      </label>

                      <input
                        id={board.id}
                        type="number"
                        min="0"
                        step="1"
                        value={quantities[board.id]}
                        onChange={(e) =>
                          updateQuantity(board.id, e.target.value)
                        }
                        className="w-full border border-[#8B5E3C] px-3 py-3 text-lg"
                      />

                    </div>

                  </div>

                  {board.id === "petite" &&
                    quantities.petite > 0 &&
                    quantities.petite < 8 && (
                      <p className="mt-4 text-sm text-red-600">
                        Please select at least 8 petite boxes.
                      </p>
                    )}

                </div>
              ))}

            </div>

            {/* SUBTOTAL */}
            <div className="mt-8 bg-[#F7F3EE] p-6">

              <div className="flex justify-between items-center gap-4">

                <p className="text-lg">
                  Estimated Subtotal
                </p>

                <p className="font-serif text-3xl">
                  ${subtotal.toFixed(2)}
                </p>

              </div>

              <p className="mt-4 text-sm text-[#8A7B70]">
                Delivery fees and applicable taxes are not included.
                Final pricing will be confirmed by our team.
              </p>

            </div>

          </div>

          {/* DELIVERY DETAILS */}
          <div className="mb-14 space-y-6">

            <p className={sectionClass}>
              Delivery Details
            </p>

            <div>
              <label htmlFor="deliveryDate" className={labelClass}>
                Requested Delivery Date *
              </label>
              <input
                id="deliveryDate"
                name="deliveryDate"
                type="date"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="deliveryTime" className={labelClass}>
                Requested Delivery Time *
              </label>
              <input
                id="deliveryTime"
                name="deliveryTime"
                type="time"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="address" className={labelClass}>
                Street Address *
              </label>
              <input
                id="address"
                name="address"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="apartment" className={labelClass}>
                Apartment / Suite
              </label>
              <input
                id="apartment"
                name="apartment"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="city" className={labelClass}>
                City *
              </label>
              <input
                id="city"
                name="city"
                required
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              <div>
                <label htmlFor="state" className={labelClass}>
                  State *
                </label>
                <input
                  id="state"
                  name="state"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="zip" className={labelClass}>
                  ZIP Code *
                </label>
                <input
                  id="zip"
                  name="zip"
                  autoComplete="postal-code"
                  required
                  className={inputClass}
                />
              </div>

            </div>

          </div>

          {/* ADDITIONAL DETAILS */}
          <div className="mb-10 space-y-6">

            <p className={sectionClass}>
              Additional Details
            </p>

            <div>
              <label htmlFor="occasion" className={labelClass}>
                Occasion
              </label>
              <input
                id="occasion"
                name="occasion"
                placeholder="Birthday, wedding, holiday, etc."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="allergies" className={labelClass}>
                Food Allergies or Dietary Restrictions
              </label>
              <textarea
                id="allergies"
                name="allergies"
                rows={4}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Additional Details or Special Requests
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className={inputClass}
              />
            </div>

          </div>

          {error && (
            <p role="alert" className="mb-6 text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-[#2A2623] text-white px-10 py-5 rounded-full uppercase tracking-[0.2em] text-sm hover:bg-[#4A433D] transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Inquiry"}
          </button>

          <p className="mt-6 text-sm text-[#8A7B70] leading-6">
            Submitting this inquiry does not confirm your order.
            Availability, delivery, and final pricing will be
            confirmed by our team.
          </p>

        </form>

      </section>

      <Footer />

    </main>
  );
}
