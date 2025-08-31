import TestimonialsSection from "@/Components/Testimonials";


export default function Home() {
  return (
    <>
      <section className="relative mx-auto w-[90%] rounded-2xl overflow-hidden mt-10 mb-10 px-2 py-10 h-[500px]">
        {/* Background Image */}
        <img
          src="/Banner.webp"
          alt="Children"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Optional Overlay for Contrast */}
        <div className="absolute inset-0 bg-black/20" />
        {/* Centered Content Box */}
        <div className="relative flex items-center h-full">
          <div className="bg-transparent p-8 rounded-xl max-w-md">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Safe and Caring Developmental Therapy for Your Child.
            </h1>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full font-semibold text-lg shadow">
              Book Now
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto flex justify-between px-10 py-8">
        <div className="text-center">
          <p className="text-2xl font-semibold text-teal-700">4.7 Stars</p>
          <p className="text-sm text-gray-600">Google Ratings</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-cyan-400">15000+</p>
          <p className="text-sm text-gray-600">Satisfied Parents</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-pink-400">300+</p>
          <p className="text-sm text-gray-600">Certified Therapists</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-orange-400">30+</p>
          <p className="text-sm text-gray-600">Centers</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 py-12 flex flex-col md:flex-row gap-8 items-start">
  {/* Left: Content */}
  <div className="md:w-2/3 w-full">
    <h2 className="text-2xl md:text-3xl font-semibold text-teal-700 mb-4">
      Continua Kids: Child Development Center
    </h2>
    <p className="text-gray-700 mb-3">
      Continua Kids is a trusted child development center where children can learn and grow. This center helps children who might be struggling with daily life challenges involved with learning, speaking, moving around, or recognizing emotions. The experts at Continua Kids work lovingly and carefully, taking care of each child’s unique needs so that he or she can realize their maximum potential.
    </p>
    <p className="text-gray-700 mb-3">
      If you’re wondering about the child’s best development center, the best choice to go for is the Continua Kids. With experienced professionals, they offer assistance to children. We offer a wide array of services to Children such as speech therapy, occupational therapy, ABA therapy, physiotherapy, and special education, which cover a range of therapy services aimed at strengthening key skills and boosting self-growth.
    </p>
    <p className="text-gray-700 mb-3">
      The staff at the child development clinic keeps a track on children's growth and development. The team set out a special plan for individual children who need more help. With encouragement, this kind of plan helps a child to make progress.
    </p>
    <p className="text-gray-700 mb-4">
      Continua Kids is where a lot of happy and loving children feel welcomed and secure. Every small thing where everyone excels is noticed and celebrated, with all the kids allowed to grow at a pace that suits them. If you are searching for the best child development center Continua Kids is the ideal place to begin your child’s journey and develop a brighter future.
    </p>
    <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold mt-2 transition-colors duration-200">
      About Us &rarr;
    </button>
  </div>

  {/* Right: Book Appointment Form */}
  <div className="md:w-1/3 w-full bg-red-100/80 p-7 rounded-xl shadow-lg">
    <h3 className="text-lg font-semibold text-teal-700 mb-4 text-center">Book An Appointment</h3>
    <form className="flex flex-col space-y-4">
      <input
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
        type="text"
        placeholder="Name"
        required
      />
      <input
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
        type="tel"
        placeholder="Phone"
        required
      />
      <select
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
        required
      >
        <option value="">Select Location</option>
        <option>Gurgaon</option>
        <option>Delhi</option>
        <option>Noida</option>
        {/* add more options if needed */}
      </select>
      <textarea
        className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
        placeholder="Query"
        rows={3}
      />
      <label className="flex items-center text-xs text-gray-600">
        <input type="checkbox" required className="mr-2 accent-orange-500" />
        I Have Read And Hereby Agree To The <span className="ml-1 text-gray-500">Terms And Conditions</span>
      </label>
      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white rounded font-semibold px-5 py-2 mt-2 transition-colors duration-200"
      >
        Submit
      </button>
    </form>
  </div>
</section>
<section className="max-w-7xl mx-auto px-5 py-12">
  <h2 className="text-2xl font-semibold text-orange-600 mb-2">Our Doctors</h2>
  <p className="text-sm text-gray-700 mb-8 max-w-3xl">
    We have a team of specialized doctors that provides individualized treatment plans, and a nurturing environment for your child's holistic development.
  </p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {/* Doctor Card 1 w-40 h-40 */}
    <div className="bg-green-100 rounded-xl p-0 relative flex items-center gap-6 shadow min-h-[250px]">
      <div className=" w-70 overflow-hidden rounded-l-xl relative flex-shrink-0">
        <img src="/Doctor_pooja.webp" alt="Dr. Puja Grover Kapoor" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 p-6">
        <h3 className="text-lg font-semibold mb-1">Dr. Puja Grover Kapoor</h3>
        <p className="text-sm mb-4">Paediatric Neurologist</p>
        <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
          Know More &rarr;
        </button>
      </div>
      
    </div>
    {/* Doctor Card 2- w-40 h-40  */}
    <div className="bg-red-100 rounded-xl p-0 relative flex items-center gap-6 shadow min-h-[250px]">
      <div className=" w-70 overflow-hidden rounded-l-xl relative flex-shrink-0">
        <img src="/Doctor_himani.webp" alt="Dr. Himani Narula Khanna" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 p-6">
        <h3 className="text-lg font-semibold mb-1">Dr. Himani Narula Khanna</h3>
        <p className="text-sm mb-4">Developmental Behavioural Paediatrician</p>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
          Know More &rarr;
        </button>
      </div>
      
    </div>
  </div>
</section>

<section className="max-w-7xl mx-auto px-5 py-2 flex flex-col md:flex-row gap-12 items-start">
  {/* Left side */}
  <div className="md:w-1/3 w-full md:sticky md:top-20 h-fit">
    <h2 className="text-4xl  text-sky-900 mb-4">Therapies We Provide</h2>
    <p className="text-xl text-gray-500">
      We offer complete autism therapy. Our services offer a variety of treatment options such as special education, speech, occupational, behavioural, and ABA to help with skill development.
    </p>
  </div>
  {/* Right side */}
  <div className="flex flex-col gap-6 w-full ml-0 md:ml-8 mb-8">
    {/* Card 1 */}
    <div className="bg-blue-100 rounded-4xl p-14 flex items-center gap-20 shadow-xl">
      <img src="/home_aba_therapy.png" alt="ABA Therapy Icon" className="w-25 h-25 bg-white rounded-full p-2" />
      <div>
        <h3 className="font-semibold text-lg mb-1">ABA Therapy</h3>
        <p className="text-lg text-gray-700">
          Applied Behavior Analysis is a proven way of ensuring children acquire important skills and develop healthy behaviors.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
    {/* Card 2 */}
    <div className="bg-pink-100 rounded-4xl p-14 flex items-center gap-20 shadow-xl">
      <img src="/home_occupational_therapy.png" alt="Occupational Therapy Icon" className="w-25 h-25 bg-white rounded-full p-2" />
      <div>
        <h3 className="font-semibold text-lg mb-1">Occupational Therapy</h3>
        <p className="text-base text-gray-700">
          Occupational therapy majors with pediatric occupational therapists being adequately trained professionals who use their exemplary skills and knowledge of children to develop essential skills and strategies to excel in their home and community environments.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
    {/* Card 3 Example */}
    <div className="bg-orange-100 rounded-4xl p-14 flex items-center gap-20 shadow-xl">
      <img src="/home_speech_therapy.png" alt="Speech Therapy Icon" className="w-25 h-25 bg-white rounded-full p-2" />
      <div>
        <h3 className="font-semibold text-lg mb-1">Speech Therapy</h3>
        <p className="text-base text-gray-700">
          Enhancing communication skills with tailored speech therapy, helping every voice find its confidence, with speech therapists providing the support.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
      {/* Card 4 Example */}
    <div className="bg-orange-200 rounded-4xl p-14 flex items-center gap-20 shadow-xl">
      <img src="/home_speech_therapy.png" alt="Speech Therapy Icon" className="w-25 h-25 bg-white rounded-full p-2" />
      <div>
        <h3 className="font-semibold text-lg mb-1">Speech Therapy</h3>
        <p className="text-base text-gray-700">
          Enhancing communication skills with tailored speech therapy, helping every voice find its confidence, with speech therapists providing the support.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
    {/* Card 4 Example */}
    <div className="bg-sky-200 rounded-4xl p-14 flex items-center gap-20 shadow-xl">
      <img src="/home_speech_therapy.png" alt="Speech Therapy Icon" className="w-25 h-25 bg-white rounded-full p-2" />
      <div>
        <h3 className="font-semibold text-lg mb-1">Speech Therapy</h3>
        <p className="text-base text-gray-700">
          Enhancing communication skills with tailored speech therapy, helping every voice find its confidence, with speech therapists providing the support.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>


    {/* ...repeat for more therapy cards... */}
  </div>
</section>



 {/* Conditions we Treat - Stack */}
<section className="py- max-w-7xl  mx-auto space-y-10 py-12.5 ">
  <h2 className="text-center text-2xl md:text-4xl font-semibold text-pink-400 mb-10">
    Conditions We Treat
  </h2>
  <div className="space-y-30 shadow-4xl ">
    {[ 
      {
        title: "Autism Spectrum Disorder",
        description:
          "Kids with ASD find it challenging to connect to people. They generally avoid eye contact, repeat actions and lack emotional intelligence.",
        bgColor: "bg-blue-100",
        img: "/Autism Spectrum Disorder.webp",
      },
      {
        title: "ADHD",
        description: "Support for focus, impulse control, and self-regulation.",
        bgColor: "bg-pink-100",
        img: "/adhd.png",
      },
      {
        title: "Dyslexia",
        description: "Expert interventions for reading and learning difficulties.",
        bgColor: "bg-pink-50",
        img: "/Dyslexia.png",
      },
      {
        title: "Down Syndrome",
        description: "Holistic support to nurture development and well-being.",
        bgColor: "bg-green-100",
        img: "Down-Syndrome.png",
      },
      {
        title: "Cerebral Palsy",
        description:
          "Improving movement, balance, and quality of life for children.",
        bgColor: "bg-purple-100",
        img: "/Cerebral-Palsy.png",
      },
    ].map(({ title, description, bgColor, img }, index) => (
      <div
        key={index}
        className={`${bgColor} rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between shadow-md sticky top-[80px] z-10`}
        style={{ minHeight: "80vh" }}
      >
        {/* Left content */}
        <div className="md:w-1/2 w-full md:pr-8">
          <h3 className="text-xl font-semibold mb-4">{title}</h3>
          <p className="text-gray-700 mb-6">{description}</p>
          <button className="bg-teal-600 text-white px-6 py-2 rounded-full font-medium shadow hover:bg-teal-700 transition">
            Know More &rarr;
          </button>
        </div>
        {/* Right image */}
        <div className="md:w-1/2 w-full flex justify-center mt-8 md:mt-0">
          <img
            src={img}
            alt={title}
            className="rounded-xl w-[700px] h-[450px] object-cover shadow"
          />
        </div>
      </div>
    ))}
  </div>
</section>

{ /* Testimonials*/}
<TestimonialsSection />
{ /* footer*/}
<footer />

    </>
  );
}

