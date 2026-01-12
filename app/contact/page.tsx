"use client";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT INFO CARD */}
        <div className="bg-gradient-to-r from-pink-200 via-pink-200 to-pink-200 py-6 rounded-3xl justify-between">

          <div>
            <h2 className="text-4xl font-bold text-center mb-6">
              We'd Love To Hear <br /> From You
            </h2>

            <p className="text-sm opacity-90 text-center mb-12">
              Our Consultants Will Reply Back To You Within <br />
              8 Hours Or Less
            </p>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-3xl font-bold">98%</h3>
                <p className="text-xs mt-1 opacity-80">AID Success Rate</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">84.65%</h3>
                <p className="text-xs mt-1 opacity-80">Client Information</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">1.4M+</h3>
                <p className="text-xs mt-1 opacity-80">Hours Worked</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="bg-white rounded-3xl p-10 shadow-lg">
          <h2 className="text-2xl font-semibold text-center mb-8">
            Get In Touch
          </h2>

          <form className="space-y-5">
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Your Name *" />
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Mobile Number *" />
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Email Address *" />
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Company Name" />
            <textarea className="w-full border rounded-xl px-4 py-3" rows={4} placeholder="Your Message / Requirements *" />
            <button className="w-full bg-pink-400  hover:bg-pink-600 text-white py-3 rounded-xl font-semibold">
              SEND NOW →
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
