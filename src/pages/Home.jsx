import { Link } from "react-router-dom";

import leafImage from "../assets/daun.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#E2F5CA] px-4 py-6 md:px-8">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl bg-white px-6 py-5 shadow-md">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
          <span className="text-[#1C5925]">Plant</span>
          <span className="text-[#00BC1D]">Care</span>
        </h1>

        <div className="flex items-center gap-4 md:gap-10 text-sm md:text-xl font-bold">
          <Link
            to="/"
            className="rounded-full bg-[#58844380] px-4 py-2"
          >
            HOME
          </Link>

          <Link to="/detection">DETECTION</Link>

          <Link to="/about">ABOUT</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-12 py-12 lg:flex-row lg:py-24">
        {/* Left Side */}
        <div className="max-w-2xl text-center lg:text-left">
          <h1 className="mb-8 text-5xl font-bold leading-tight tracking-wider md:text-7xl">
            <span className="text-[#2D4330]">Plant</span>
            <span className="text-[#5C8862]">Care</span>
            <br />
            <span className="text-[#2D4330]">Vision</span>
          </h1>

          <p className="mb-8 max-w-lg text-sm italic tracking-wide text-gray-700 md:text-base">
            PlantCare Vision adalah aplikasi berbasis AI yang membantu
            mengidentifikasi penyakit tanaman melalui analisis gambar daun.
          </p>

          <Link
            to="/detection"
            className="inline-block rounded-2xl bg-[#2C472A] px-10 py-4 text-xl font-bold tracking-[0.3em] text-white transition hover:scale-105"
          >
            START
          </Link>
        </div>

        {/* Right Side */}
        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <img
            src={leafImage}
            alt="Leaf"
            className="h-[280px] w-[280px] object-contain md:h-[400px] md:w-[400px] lg:h-[500px] lg:w-[500px]"
          />
        </div>
      </section>
    </div>
  );
}