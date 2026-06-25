import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-[#E2F5CA] px-4 py-6">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl bg-white px-6 py-5 shadow-md">
        <h1 className="text-2xl font-bold md:text-3xl">
          <span className="text-[#1C5925]">Plant</span>
          <span className="text-[#00BC1D]">Care</span>
        </h1>

        <div className="flex gap-4 md:gap-10 text-sm md:text-xl font-bold">
          <Link to="/">HOME</Link>
          <Link to="/detection">DETECTION</Link>

          <Link
            to="/about"
            className="rounded-full bg-[#58844380] px-5 py-2"
          >
            ABOUT
          </Link>
        </div>
      </nav>

      {/* Content */}
      <section className="mx-auto mt-12 max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {/* PlantCare Vision */}
          <InfoCard title="PlantCare Vision">
            PlantCare Vision adalah aplikasi berbasis Artificial
            Intelligence yang dirancang untuk membantu mendeteksi
            penyakit tanaman melalui analisis citra daun.
            Aplikasi ini bertujuan mempermudah proses pemantauan
            kesehatan tanaman secara cepat dan efisien.
          </InfoCard>

          {/* Tujuan */}
          <InfoCard title="Tujuan">
            <ul className="space-y-3">
              <li>• Membantu mendeteksi penyakit tanaman secara dini</li>
              <li>• Memanfaatkan AI pada bidang pertanian</li>
              <li>• Memberikan rekomendasi penanganan yang sesuai</li>
            </ul>
          </InfoCard>

          {/* Teknologi */}
          <InfoCard title="Teknologi">
            <ul className="space-y-3">
              <li>Frontend : React + Tailwind</li>
              <li>Backend : Flask / FastAPI</li>
              <li>AI Model : TensorFlow / Keras</li>
              <li>Computer Vision : OpenCV</li>
            </ul>
          </InfoCard>

          {/* Dataset */}
          <InfoCard title="Dataset">
            Plant disease dataset yang diperoleh dari Kaggle
            atau sumber dataset publik lainnya.
          </InfoCard>

          {/* Tim */}
          <InfoCard title="Tim">
            <ul className="space-y-2">
              <li>Nailah Dhiya Hanifah</li>
              <li>Ryan Triyadi Putra</li>
              <li>Farhan Ramadhan Praditya</li>
              <li>Nabilah Paras Ayu Sang Putri</li>
            </ul>
          </InfoCard>
        </div>
      </section>
    </div>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="rounded-3xl bg-[#BADFAF] p-6 shadow-md">
      <div className="mb-6 inline-block rounded-xl bg-[#4A854C] px-6 py-3 text-lg font-semibold text-white shadow">
        {title}
      </div>

      <div className="leading-7 text-gray-800">
        {children}
      </div>
    </div>
  );
}