// app/components/GiftsGrid/GiftsGrid.tsx
import Image from "next/image";

const gifts = [
  { id: 1, image: "/images/home-img17.jpg", title: "Birthday Gifts" },
  { id: 2, image: "/images/home-img18.jpg", title: "Housewarming Gifts" },
  { id: 3, image: "/images/home-img19.jpg", title: "Baby Shower Hampers" },
  { id: 4, image: "/images/home-img20.jpg", title: "Anniversary Gifts" },
  { id: 5, image: "/images/home-img21.jpg", title: "Thank You Gifts" },
  { id: 6, image: "/images/home-img22.jpg", title: "Graduation Gifts" },
];

const GiftsGrid = () => {
  return (
    <section className="bg-[#fdfaf6] py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif text-[#b58b5d]">
            Elegant Gifts for Every Celebration
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px] bg-white p-[14px]">
          {gifts.map((gift) => (
            <div key={gift.id} className="relative bg-white">

              {/* LABEL */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
                <span className="bg-white px-6 py-1 text-sm font-medium text-gray-800 shadow">
                  {gift.title}
                </span>
              </div>

              {/* IMAGE */}
              <div className="relative w-full aspect-[4/5]">
                <Image
                  src={gift.image}
                  alt={gift.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GiftsGrid;
