"use client";

import Image from "next/image";

interface Advisor {
  name: string;
  title?: string;
  description: string;
  image: string;
  bgColor: string;
}

const advisors: Advisor[] = [
  {
    name: "Dr. Vishal Gulati",
    description:
      "Dr. Vishal Gulati is the managing partner of Recode Ventures, a venture capital firm investing in companies using emerging, exponentially growing technology platforms disrupting healthcare discovery and delivery. He founded Recode after nearly three decades as a physician-scientist and venture capitalist. During his investment career, Vishal has backed over 40 companies developing groundbreaking treatments for unmet medical needs and has served on boards of numerous public and private companies. His work has supported the launch of innovative drugs, devices and digital health products, impacting patient lives in over 100 countries.",
    image: "/Vishal-Gupta.jpg",
    bgColor: "bg-sky-50",
  },
  {
    name: "Dr. Shefali Karkare",
    description:
      "Dr. Karkare is the director of the Pediatric Epilepsy Center at Cohen Children’s Medical Center, designated as a level 4 center by the NAEC (National Association of Epilepsy Centers). She is board certified in Epilepsy, Child Neurology and Pediatrics. She completed her training from Children’s Hospital of Michigan, University of Michigan and New York Presbyterian Weill Cornell Medical Center.",
    image: "/Dr_Shefali_Karkare.jpg ",
    bgColor: "bg-rose-50",
  },
  {
    name: "Dr. Shekhar Patil",
    description:
      "MD, DM and DNB Neurology Fellow Paediatric Neurosciences, London UK Consultant in Paediatric Neurology Apollo hospital, Navi Mumbai",
    image: "/images/advisors/shekar.jpg",
    bgColor: "bg-orange-50",
  },
  {
    name: "Dr. Manu Kundra MD FAAP (PEM)",
    description:
      "Assistant Clinical Professor, Pediatric Emergency Medicine, University of Alberta, Edmonton Clinic Health Academy (ECHA) 11405-87 Avenue Edmonton AB T6G 1C9 Ph: 780.248.5575 Fax: 1-888-775-8876",
    image: "/images/advisors/kunra.jpg",
    bgColor: "bg-green-50",
  },
  {
    name: "Dr. Nivedita Desai",
    description:
      "MBBS, DNB (Paediatrics), MRCPCH (London) Consultant Paediatric Neurologist, Great Ormond Street Hospital for children NHS Foundation trust Honorary Associate Professor, UCL",
    image: "/images/advisors/nivedita.jpg",
    bgColor: "bg-sky-100",
  },
];

export default function BoardOfAdvisors() {
  return (
    <main className="min-h-screen bg-white">
      {/* Section Heading */}
      <section className="relative py-20 sm:py-16 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl font-montserrat font-bold text-gray-900">
            Our Board of Advisors
          </h1>
        </div>
      </section>

      {/* Advisors List */}
      <section className="max-w-8xl mx-auto px-18 py-20 space-y-12">
        {advisors.map((advisor, index) => (
          <div
            key={index}
            className={`${advisor.bgColor} rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row gap-20`}
          >
            {/* Advisor Image */}
            <div className="flex-shrink-0 w-55 h-55 relative mx-auto sm:mx-0  pr-70 ">
              <Image
                src={advisor.image}
                alt={advisor.name} 
                fill
                className="object-contain rounded-sm"
              />
            </div>

            {/* Advisor Info */}
            <div>
              <h2 className="text-3xl font-montserrat font-medium text-gray-900">
                {advisor.name}
              </h2>
              <p className="mt-2 text-base font-inter text-gray-700">
                {advisor.description}
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
