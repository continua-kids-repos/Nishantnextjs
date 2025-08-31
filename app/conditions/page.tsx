// app/conditions/page.tsx
import Image from "next/image";

export default function ConditionsPage() {
  const conditions = [
    {
      title: "Autism spectrum Disorders",
      desc: "Autism spectrum disorders (ASD) are a group of complex disorders of brain development.",
      img: "/images/autism.png", // replace with actual image path
      color: "text-red-500",
    },
    {
      title: "Attention Deficit/hyperactivity Disorder (ADHD) in children",
      desc: "Attention Deficit/Hyperactivity Disorder (ADHD) is one of the most common neuro developmental psychiatric disorder in children.",
      img: "/images/adhd.png",
      color: "text-red-500",
    },
    {
      title: "Dyslexia in Children",
      desc: "Dyslexia is a learning disability that disrupts how your brain processes written language. People with dyslexia have trouble with reading and related skills. It's very treatable, and it doesn’t have to stand in the way of success.",
      img: "/images/dyslexia.png",
      color: "text-red-500",
    },
    {
      title: "Down syndrome",
      desc: "It is a condition in which extra genetic material causes delays in the way a child develops, both mentally and physically.",
      img: "/images/down-syndrome.png",
      color: "text-orange-500",
    },
    {
      title: "Cerebral Palsy",
      desc: "Cerebral Palsy (CP) is a group of permanent disorders that affect movement, muscle tone, and coordination. It's usually diagnosed in early childhood and is caused by abnormal brain development or damage to the developing brain, often before birth.",
      img: "/images/cerebral-palsy.png",
      color: "text-orange-500",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Conditions
          </h1>
          <p className="text-gray-600 text-lg">
            Continua Kids is a holistic centre providing medically supervised
            therapies, early intervention programs and support for children with
            unique needs.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="p-2 border-2 border-red-300 rounded-xl">
            <Image
              src="/images/kid.png"
              alt="Child with painted hands"
              width={350}
              height={350}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Conditions Grid */}
      <section className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {conditions.map((c, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-2xl shadow-md text-center flex flex-col items-center"
          >
            <Image
              src={c.img}
              alt={c.title}
              width={120}
              height={120}
              className="mb-4"
            />
            <h3 className={`text-xl font-bold mb-2 ${c.color}`}>{c.title}</h3>
            <p className="text-gray-600 text-sm">{c.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
