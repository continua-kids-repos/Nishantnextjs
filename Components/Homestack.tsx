<section className="max-w-7xl mx-auto px-5 py-12 flex flex-col md:flex-row gap-8">
  {/* Left sticky section */}
  <div className="md:w-1/3 w-full md:sticky md:top-20 h-fit">
    <h2 className="text-2xl font-semibold text-sky-600 mb-4">Therapies We Provide</h2>
    <p className="text-sm text-gray-700">
      We offer complete autism therapy. Our services offer a variety of treatment options such as special education, speech, occupational, behavioural, and ABA to help with skill development.
    </p>
  </div>

  {/* Right: therapy cards, vertical scroll on overflow, always visible on desktop */}
  <div className="md:w-2/3 w-full flex flex-col gap-6 max-h-[500px]  px-2">
    {/* Therapy Card #1 */}
    <div className="bg-sky-100 rounded-xl p-14 flex items-center gap-4 shadow">
      <img src="/home_aba_therapy.png" alt="ABA Therapy Icon" className="w-12 h-12 rounded-full bg-white p-2" />
      <div>
        <h3 className="font-semibold mb-1">ABA Therapy</h3>
        <p className="text-sm text-gray-700">
          Applied Behavior Analysis is a proven way of ensuring children acquire important skills and develop healthy behaviors.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>

    {/* Therapy Card #2 */}
    <div className="bg-pink-100 rounded-xl p-14 flex items-center gap-4 shadow">
      <img src="/home_occupational_therapy.png" alt="Occupational Therapy Icon" className="w-12 h-12 rounded-full bg-white p-2" />
      <div>
        <h3 className="font-semibold mb-1">Occupational Therapy</h3>
        <p className="text-sm text-gray-700">
          Occupational therapy majors with pediatric occupational therapists being adequately trained professionals who use their exemplary skills and knowledge of children to develop essential skills and strategies to excel in their home and community environments.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>

    {/* Therapy Card #3 */}
    <div className="bg-pink-50 rounded-xl p-14 flex items-center gap-4 shadow">
      <img src="/home_speech_therapy.png" alt="Speech Therapy Icon" className="w-12 h-12 rounded-full bg-white p-2" />
      <div>
        <h3 className="font-semibold mb-1">Speech Therapy</h3>
        <p className="text-sm text-gray-700">
          Enhancing communication skills with tailored speech therapy, helping every voice find its confidence, with speech therapists providing the support.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>

    {/* Therapy Card #4 */}
    <div className="bg-green-100 rounded-xl p-14 flex items-center gap-4 shadow">
      <img src="/home_physiotherapy.png" alt="Physiotherapy Icon" className="w-12 h-12 rounded-full bg-white p-2" />
      <div>
        <h3 className="font-semibold mb-1">Physiotherapy</h3>
        <p className="text-sm text-gray-700">
          Physiotherapy helps children to feel stronger and move better after injury or any movement problems, with physiotherapists assisting in their recovery.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
    {/* Therapy Card #5 */}
    <div className="bg-green-100 rounded-xl p-14 ">
      <img src="/home_physiotherapy.png" alt="Special Education" className="w-12 h-12 rounded-full bg-white p-2" />
      <div>
        <h3 className="font-semibold mb-1">Special Education</h3>
        <p className="text-sm text-gray-700">
          Special education offers children the support to learn in the way that is best for them, with special education therapists creating personalized learning paths.
          <a href="#" className="text-red-500 underline ml-1">Read More...</a>
        </p>
      </div>
    </div>
  </div>
</section>