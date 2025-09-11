import MammothMuralsCard from "@/components/MammothMuralsCard";

export default function Home() {
  return (
    <div className="bg-amber-100 py-10">
      <h1 className=" bg-black text-5xl text-white px-4  mx-auto w-fit leading-none">
        <a
          target="_blank"
          className=" text-amber-100"
          href="https://mammothmurals.com/"
        >
          MAMMOTHMURALS
        </a>{" "}
        CARD HOVER EFFECT
      </h1>

      <div className="flex items-center justify-center min-h-screen ">
        <div className="grid grid-cols-2 gap-5 p-10">
          <MammothMuralsCard
            title="Golden Street"
            author="Rafik"
            year="2025"
            image="https://hxcqxvdpfctfywkxocdr.supabase.co/storage/v1/object/public/MyPics/264458597_448489896895215_5781428340992632480_n.jpg"
          />
          {/* Card 1 – Clean Yellow Theme */}
          <MammothMuralsCard
            title="Golden Street"
            author="Rafik"
            year="2025"
            image="https://images.pexels.com/photos/315191/pexels-photo-315191.jpeg"
          />

          {/* Card 2 – Bold Red Theme */}
          <MammothMuralsCard
            title="Crimson Alley"
            author="BMED"
            year="1998"
            image="https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg"
          />

          {/* Card 3 – Neon Cyan Theme */}
          <MammothMuralsCard
            title="Blue Vibes"
            author="Axel"
            year="2088"
            image="https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg"
          />

          {/* Card 4 – Soft Purple/Indigo Theme */}
          <MammothMuralsCard
            title="Indigo Dreams"
            author="Monir"
            year="2023"
            image="https://images.pexels.com/photos/1123528/pexels-photo-1123528.jpeg"
          />
        </div>
      </div>

      <p className="bg-black text-4xl font-extralight px-4  mx-auto w-fit leading-none text-white">
        Made with Kisses by{" "}
        <a
          target="_blank"
          className=" text-amber-100"
          href="https://bmed.vercel.app/"
        >
          Bounader Med Rafik
        </a>
      </p>
    </div>
  );
}
