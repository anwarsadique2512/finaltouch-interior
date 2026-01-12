import Image from "next/image";

const projects = [
  {
    title: "Luxury Home Interior",
    category: "Home",
    image: "/projects/home-1.avif",
  },
  {
    title: "Modern Living Room",
    category: "Living Room",
    image: "/projects/home-2.avif",
  },
  {
    title: "Corporate Office Design",
    category: "Office",
    image: "/projects/home-3.avif",
  },
  {
    title: "Modular Kitchen Setup",
    category: "Kitchen",
    image: "/projects/home-8.webp",
  },
  {
    title: "Elegant Bedroom Design",
    category: "Bedroom",
    image: "/projects/home-7.avif",
  },

  {
    title: "Modular Bathroom Setup",
    category: "Bathroom",
    image: "/projects/bathroom-1.avif",
  },
];

export default function ProjectsPage() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold mb-4">
            Our Projects
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore some of our finest interior design projects crafted
            with precision, creativity, and passion.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              {/* IMAGE */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-lg font-semibold">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
