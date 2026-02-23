import Image from "next/image";

export default function AboutPage() {
  const team = [
    { name: "Bruce Neza", role: "Founder", img: "/team/member1.jpg" },
    { name: "Jane Doe", role: "Instructor", img: "/team/member1.jpg" },
    { name: "John Smith", role: "Designer", img: "/team/member1.jpg" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center space-y-12  bg-white shadow-md">
      <h1 className="text-4xl font-bold text-primary">Our Story</h1>
      <p className="text-gray-500 text-lg leading-relaxed">
        LearnTopGoal was born out of a passion to make learning futuristic, engaging, and accessible. 
        Our mission is to bridge education and innovation, creating a space where anyone can learn at their own pace.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {team.map((member) => (
          <div
            key={member.name}
            className="bg-card text-card-foreground rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
          >
            <Image
              src={member.img}
              alt={member.name}
              width={200}
              height={200}
              className="rounded-full mx-auto mb-4 object-cover border-4 border-primary"
            />
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-gray-400 text-sm mt-1">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
