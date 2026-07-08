import { Play, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const videos = [
  {
    id: 1,
    title: "Gold Ring Collection",
    duration: "00:25",
    video: "/videos/video1.mp4",
    poster: "/images/video1.jpg",
  },
  {
    id: 2,
    title: "Bridal Jewellery",
    duration: "00:40",
    video: "/videos/video2.mp4",
    poster: "/images/video2.jpg",
  },
  {
    id: 3,
    title: "Luxury Necklace",
    duration: "00:18",
    video: "/videos/video3.mp4",
    poster: "/images/video3.jpg",
  },
  {
    id: 4,
    title: "Bangles Collection",
    duration: "00:30",
    video: "/videos/video4.mp4",
    poster: "/images/video4.jpg",
  },
];

export default function VideoGallery() {
  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">

      <div className="container-oria">

        <div className="mb-12 text-center">

          <span className="rounded-full border border-[#D4AF37]/30 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#B8860B]">
            Our Videos
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold text-[#123524] sm:text-5xl">
            Explore Our Collection
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Watch our latest jewellery collections, styling ideas and
            craftsmanship videos.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {videos.map((item) => (

            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative overflow-hidden">

                <video
                  poster={item.poster}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                >
                  <source src={item.video} type="video/mp4" />
                </video>

                <div className="absolute inset-0 flex items-center justify-center bg-black/20">

                  <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 transition group-hover:scale-110">

                    <Play
                      size={28}
                      fill="#123524"
                      color="#123524"
                      className="ml-1"
                    />

                  </button>

                </div>

                <span className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
                  {item.duration}
                </span>

              </div>

              <div className="p-5">

                <h3 className="font-serif text-lg font-semibold text-[#123524]">
                  {item.title}
                </h3>

                <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#D4AF37] transition hover:gap-3">

                  Watch Video

                  <ArrowRight size={16} />

                </button>

              </div>

            </div>

          ))}

        </div>


      </div>

    </section>
  );
}