import Image from "next/image";
import React from "react";
import { FaLinkedin } from "react-icons/fa";

const OurDoctors: React.FC = () => {
  return (
    <section className="w-full">
      {/* Top Heading Section */}
      <div className="relative bg-[#E6F7FF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 text-left">
          <h2 className="text-gray-600 font-montserrat text-[42px] font-medium leading-[52px]">
            Our Doctors
          </h2>
        </div>

        {/* Shape Divider */}
        <div className="w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 150"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-[28px]" // adjustable divider height
          >
            <path
              fill="#ffffff"
              d="M0,96L48,106.7C96,117,192,139,288,133.3C384,128,480,96,576,85.3C672,75,768,85,864,90.7C960,96,1056,96,1152,80C1248,64,1344,32,1392,16L1440,0V150H0Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="bg-white max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16">
        {/* Doctor 1 */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          {/* Image */}
          <div className="w-full md:w-1/3">
            <div className="rounded-lg overflow-hidden bg-[#D1F2F5] p-2">
              <Image
                src="/images/doctors/puja.png"
                alt="Dr. Puja Grover Kapoor"
                width={400}
                height={500}
                className="object-cover w-full h-[400px]"
              />
            </div>
          </div>
          {/* Content */}
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-semibold text-[#0A303A]">
              Dr. Puja Grover Kapoor
            </h3>
            <p className="mt-1 text-gray-700">
              Paediatric Neurologist INSTITUTE / DEPARTMENT Neurologist Gurgaon | Delhi
            </p>
            <div className="mt-4">
              <p className="font-semibold">Qualifications:</p>
              <p>M.B.B.S. | D.N.B. (Pediatrics) Fellowship in Pediatric Neurology (Mumbai)</p>
            </div>
            <div className="mt-4">
              <p className="font-semibold">Specializations:</p>
              <p>
                Autism | ADHD | Epilepsy Metabolic diseases | Cerebral Palsy | Genetic disease
              </p>
            </div>
            <div className="mt-4">
              <p className="font-semibold">Connect On:</p>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={32} className="mt-2 text-sky-700 hover:text-sky-900" />
              </a>
            </div>
          </div>
        </div>

        {/* Doctor 2 */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className="w-full md:w-1/3">
            <div className="rounded-lg overflow-hidden bg-[#FFEAEA] p-2">
              <Image
                src="/images/doctors/himani.png"
                alt="Dr. Himani Narula Khanna"
                width={400}
                height={500}
                className="object-cover w-full h-[400px]"
              />
            </div>
          </div>
          {/* Content */}
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-semibold text-[#0A303A]">
              Dr. Himani Narula Khanna
            </h3>
            <p className="mt-1 text-gray-700">
              Developmental Behavioural Paediatrician and Adolescent Mental Health Expert Gurgaon | Delhi
            </p>
            <div className="mt-4">
              <p className="font-semibold">Qualifications:</p>
              <p>
                MBBS, DCH (Paediatrics), PGDDN (Post Graduate Diploma In Developmental Paediatrics), PhD Scholar Public Health.
                <br />
                Certified Parenting Coach.
              </p>
            </div>
            <div className="mt-4">
              <p className="font-semibold">Specializations:</p>
              <p>
                Autism Spectrum Disorders, ADHD, Specific Learning Disabilities, Language Delays, Down’s syndrome,
                Global Developmental delays, Cerebral Palsy, High risk newborn care, Behavioural Problems,
                adolescent behavioural concerns and mental health concerns
              </p>
            </div>
            <div className="mt-4">
              <p className="font-semibold">Connect On:</p>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={32} className="mt-2 text-sky-700 hover:text-sky-900" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurDoctors;
