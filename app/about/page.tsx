import Image from "next/image";
import React from "react";

const AboutContinuaKids: React.FC = () => {
  return (
    <section> <div className="bg-[#DDF5FB] py-15 px-15 ">
      <div className=" mx-auto flex flex-col md:flex-row items-center md:items-start gap-25 md:gap-30">
        
        {/* Text Section */}
        <div className="  px-10 py-20 ">
          <h2 className="text-[#0A303A] text-5xl  mb-4">
            About Continua Kids
          </h2>
          <p className="text-[#393838] text-xl leading-relaxed mb-4  ">
            Continua Kids is a leading specialist autism treatment centre with over 30+ centers
            across India that has helped more than 5,000+ children progress towards progress by
            providing tailored interventions. Our team of 300+ expert staff offers ABA, Speech
            Therapy, Occupational Therapy, Physiotherapy, and Special Education, employing
            evidence-based practice in supporting individual growth.
          </p>
          <p className="text-[#393838] text-xl leading-relaxed mb-4">
            At Continua Kids, we consider that each and every child is a unique individual and that
            is how we offer therapy, according to the needs that stand best for him or her. We ensure
            that these sessions are enjoyable and nurturing while allowing our little ones to access
            maximal growth in learning and individual personality development.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-shrink-0 w-full md:w-[500px]">
          <div className="border-3 border-[#E74C25] rounded-t-4xl overflow-hidden bg-white">
            <Image
              src="/Continua_aboutus.jpg"
              alt="Child on swing"
              width={400}
              height={400}
              className="object-cover w-full h-auto"
              priority
            />
          </div>
        </div>

      </div>
    </div> 
    <section>
      <section className="py-16 px-6 md:px-20">
  {/* Vision */}
  <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
    <div className="md:w-1/2">
      <Image
        src="/Our_vision.jpg" // change to your actual image
        alt="Child playing with blocks"
        width={500}
        height={300}
        className="rounded-lg border-2 border-orange-400 object-cover"
      />
    </div>
    <div className="md:w-1/2">
      <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
      <p className="text-gray-700 leading-relaxed">
        We aim to be a leader in helping children with Autism. We look forward
        to creating an environment where each and every child has the experience
        of being valued, supported, and living a life that he/she has earned. A
        community that takes the first step towards sustaining a child with
        special needs affectionately where self-confidence and respect are the
        ultimate goals.
      </p>
    </div>
  </div>

  {/* Mission */}
  <div className="flex flex-col-reverse md:flex-row items-center gap-10">
    <div className="md:w-1/2">
      <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
      <p className="text-gray-700 leading-relaxed">
        We aim to offer the best support and complete care for children affected
        by autism and developmental problems. We have tested therapy programs to
        help every child learn and grow. We want to create a healthy, loving,
        and encouraging environment for children to feel loved, valued, and help
        develop their most important life skills.
      </p>
    </div>
    <div className="md:w-1/2">
      <Image
        src="/Our-Mission.jpg" // change to your actual image
        alt="Children sitting in a circle"
        width={500}
        height={300}
        className="rounded-lg border-2 border-orange-400 object-cover"
      />
    </div>
  </div>
</section>

    </section>
    <section className="py-16 px-6 md:px-20">
  <h2 className="text-3xl font-semibold mb-10">Our Co-Founders</h2>
  <div className="flex flex-col gap-8">
    {/* Founder 1 */}
    <div className="bg-[#DFF1F4] rounded-2xl flex flex-col md:flex-row items-center gap-6 p-6 shadow-2xl">
      <Image
        src="/amit-goel.png" // change to actual image
        alt="Dr Amit Goel"
        width={120}
        height={120}
        className="rounded-full object-cover"
      />
      <div>
        <h3 className="text-xl font-semibold">Dr Amit Goel - Co-founder</h3>
        <p className="text-gray-700 mt-2">
          Amit Goel, an entrepreneur and philanthropist, joined Continua Kids to
          support children with special needs, aiming to make therapy accessible
          for every child. He left banking in 2009 to start KNAM Marketing Pvt.
          Ltd., a recycling business that grew 500% and expanded to 34+ countries.
          He later entered the food industry with advanced tech. Beyond business,
          Amit is dedicated to uplifting underprivileged children in India through
          autism education and healthcare, driven by his vision of building a
          better, inclusive society.
        </p>
      </div>
    </div>

    {/* Founder 2 */}
    <div className="bg-[#FDE7EB] rounded-2xl flex flex-col md:flex-row items-center gap-6 p-6 shadow-2xl">
      <Image
        src="/Doctor_Pooja.webp" // change to actual image
        alt="Dr Puja Grover Kapoor"
        width={120}
        height={120}
        className="rounded-full object-cover"
      />
      <div>
        <h3 className="text-xl font-semibold">
          Dr Puja Grover Kapoor - Pediatric Neurologist
        </h3>
        <p className="text-gray-700 mt-2">
          Dr Kapoor is the best pediatric neurologist in Gurgaon. She has a career
          spanning 25 years in pediatric neurology. Dr Kapoor made a name for
          herself in pediatric neurology with a focus on diagnosis and managing
          various challenging child issues including but not limited to autism and
          cognitive disabilities. She has treated over 20k cases. Dr Kapoor also
          helps children with neurological disabilities at Continua Kids, the best
          autism treatment centre. Dr Kapoor provides the best treatment for every
          neurological problem encountered by the child.
        </p>
      </div>
    </div>

    {/* Founder 3 */}
    <div className="bg-[#FDE6DF] rounded-2xl flex flex-col md:flex-row items-center gap-6 p-6 shadow-2xl">
      <Image
        src="/Doctor_Himani.webp" // change to actual image
        alt="Dr Himani Narula Khanna"
        width={120}
        height={120}
        className="rounded-full object-cover"
      />
      <div>
        <h3 className="text-xl font-semibold">
          Dr Himani Narula Khanna - Developmental Pediatrician
        </h3>
        <p className="text-gray-700 mt-2">
          Dr Himani Narula Khanna is the best Developmental Pediatrician, who
          brings along with her 25+ years of experience in diagnosis, treatment,
          and management of an extensive cross-section of medical conditions such
          as developmental delays, intellectual disability, language disorders,
          seizure disorders, and more. With extended education, training, and a
          variety of accreditations under her belt, families often consult her for
          their child’s developmental concerns when facing considerable
          difficulties in behavior, learning, or social interactions. She holds
          holistic expertise in providing care within the range of infancy to
          teenage years at Continua Kids.
        </p>
      </div>
    </div>
  </div>
</section>

    </section> 
  

    
    

  );
};

export default AboutContinuaKids;
