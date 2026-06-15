import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

const programs = [
  {
    title: "Distribusi Makanan Bergizi",
    image: "/program-distribusi.png",
    desc: "Menyalurkan makanan sehat dan bergizi kepada peserta didik di seluruh Indonesia.",
  },
  {
    title: "Pemberdayaan UMKM Lokal",
    image: "/program-umkm.png",
    desc: "Mendukung UMKM lokal sebagai mitra penyedia bahan pangan berkualitas.",
  },
  {
    title: "Edukasi Gizi dan Kesehatan",
    image: "/program-edukasi.png",
    desc: "Meningkatkan kesadaran pentingnya pola makan sehat dan bergizi seimbang.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFCFA]">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-green-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo-mbg-nobg.png"
              alt="Logo MBG"
              width={56}
              height={56}
              className="object-contain"
            />

            <div className="hidden sm:block">
              {/* <h1 className="text-lg font-bold text-green-700">
                MBG
              </h1> */}

              <p className="text-lg font-bold text-green-700">
                Makan Bergizi Gratis
              </p>
            </div>
          </a>

          {/* Menu */}
          <div className="hidden items-center gap-8 text-sm font-medium text-gray-700 md:flex">
            <a
              href="#about"
              className="transition hover:text-green-700"
            >
              Tentang
            </a>

            <a
              href="#program"
              className="transition hover:text-green-700"
            >
              Program
            </a>

            <a
              href="#gallery"
              className="transition hover:text-green-700"
            >
              Galeri
            </a>

            <a
              href="#contact"
              className="transition hover:text-green-700"
            >
              Kontak
            </a>
          </div>

          {/* CTA */}
          <button className="rounded-xl bg-green-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-700">
            Pelajari
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100 pt-32 pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          {/* Left */}
          <div>
            <div className="mb-6 flex items-center gap-4">
              <Image
                src="/logo-mbg.png"
                alt="Logo MBG"
                width={70}
                height={70}
                className="rounded-full shadow-lg"
              />

              <div>
                <h1 className="text-2xl font-bold text-green-700">
                  MBG
                </h1>

                <p className="text-sm text-gray-500">
                  Makan Bergizi Gratis
                </p>
              </div>
            </div>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              🇮🇩 Indonesia Emas 2045
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900">
              Program Makan
              <span className="text-green-700"> Bergizi Gratis </span>
              untuk Generasi Indonesia
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Mewujudkan generasi Indonesia yang sehat, cerdas,
              dan berdaya saing melalui pemenuhan gizi yang merata.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-2xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-green-700">
                Pelajari Lebih Lanjut
              </button>

              <button className="rounded-2xl border border-green-600 px-8 py-4 font-semibold text-green-700 transition hover:bg-green-50">
                Lihat Program
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="relative h-[500px]">
            <Image
              src="/hero-mbg.png"
              alt="Hero MBG"
              fill
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Statistik */}
        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
          {[
            { value: "10 Juta+", title: "Penerima Manfaat" },
            { value: "50.000+", title: "Sekolah" },
            { value: "514", title: "Daerah" },
            { value: "20.000+", title: "Mitra UMKM" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-6 text-center shadow-lg"
            >
              <h3 className="text-3xl font-bold text-green-700">
                {item.value}
              </h3>

              <p className="mt-2 text-gray-500">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tentang */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-6 py-24 text-center"
      >
        <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
          Tentang MBG
        </span>

        <h2 className="mt-6 text-4xl font-bold text-gray-900">
          Program Makan Bergizi Gratis
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          Program Makan Bergizi Gratis bertujuan meningkatkan
          kualitas sumber daya manusia Indonesia melalui
          penyediaan makanan sehat dan bergizi bagi peserta
          didik guna mendukung Indonesia Emas 2045.
        </p>
      </section>

      {/* Program */}
      <section
        id="program"
        className="bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Program Unggulan
            </span>

            <h2 className="mt-6 text-4xl font-bold text-black">
              Inisiatif MBG
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {programs.map((program) => (
              <div
                key={program.title}
                className="overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-64">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {program.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {program.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section
        id="gallery"
        className="bg-green-50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-700 shadow">
              Dokumentasi
            </span>

            <h2 className="mt-6 text-4xl font-bold text-black">
              Galeri Kegiatan
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group relative h-64 overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={`/gallery-${i}.png`}
                  alt={`Gallery ${i}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-green-700 to-emerald-600 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Bersama Wujudkan Generasi Sehat Indonesia
          </h2>

          <p className="mt-6 text-lg text-green-100">
            Mendukung pemerataan gizi untuk masa depan Indonesia yang lebih baik.
          </p>

          <button className="mt-8 rounded-2xl bg-white px-8 py-4 font-semibold text-green-700 shadow-lg hover:scale-105 transition">
            Bergabung Sekarang
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-green-900 py-14 text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          <div>
            <h3 className="text-3xl font-bold">
              MBG
            </h3>

            <p className="mt-4 text-green-100">
              Membangun generasi sehat dan cerdas untuk Indonesia Emas 2045.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">
              Kontak
            </h4>

            <p className="mt-4 text-green-100">
              Jakarta, Indonesia
            </p>

            <p className="text-green-100">
              info@mbg.go.id
            </p>
          </div>

          <div>
            <h4 className="font-semibold">
              Ikuti Kami
            </h4>

            {/* <div className="mt-4 flex gap-4">
              <div className="rounded-full bg-white/10 px-4 py-2">
                Facebook
              </div>

              <div className="rounded-full bg-white/10 px-4 py-2">
                Instagram
              </div>
            </div> */}
            <div className="mt-4 flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-all duration-300 hover:scale-110"
              >
                <FaFacebookF className="relative z-10 text-lg text-white" />
                <div className="absolute left-0 top-full h-full w-full bg-blue-600 transition-all duration-300 group-hover:top-0" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-all duration-300 hover:scale-110"
              >
                <FaInstagram className="relative z-10 text-lg text-white" />
                <div className="absolute left-0 top-full h-full w-full bg-gradient-to-br from-pink-500 to-orange-500 transition-all duration-300 group-hover:top-0" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-all duration-300 hover:scale-110"
              >
                <FaYoutube className="relative z-10 text-lg text-white" />
                <div className="absolute left-0 top-full h-full w-full bg-red-600 transition-all duration-300 group-hover:top-0" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-all duration-300 hover:scale-110"
              >
                <FaXTwitter className="relative z-10 text-lg text-white" />
                <div className="absolute left-0 top-full h-full w-full bg-black transition-all duration-300 group-hover:top-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-green-200">
          © 2026 MBG. All Rights Reserved.
        </div>

        
      </footer>
    </main>
  );
}