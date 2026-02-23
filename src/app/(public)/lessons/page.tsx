"use client"
import Link from "next/link";
export default function LessonsPage() {
  const units = [
    { title: "Unit 1: Family Events", description: "Teaching of  aunt, cousin, daughter, granddaughter, grandson, grown-up, parent, son, uncle, chatty, helpful, kind, lazy, strong, tired, weak" },
    { title: "Unit 2: Chores", description: " Teaching of catch (the bus), comic book, get dressed, get undressed, get off / get on (a bus), grandparents • get up, leaf" },
    { title: "Unit 3: Stories", description: "Teaching of • call, carry, climb, cry, dream, drop, laugh, prefer, score, shout, wait; e-mail, fix, invite, need, plant, rob, stop, water" },
  ];
  
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-primary mb-12 text-center">
        Lessons
      </h1>
      <div className="grid md:grid-cols-3 gap-8">
        {units.map((unit) => (
          <div
            key={unit.title}
            className="bg-card text-card-foreground p-6 rounded-2xl border border-gray-200 hover:border-primary shadow-md hover:shadow-lg transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{unit.title}</h3>
            <p className="text-gray-500">{unit.description}</p>
            <Link href={"/dashboard"}>
            <span 
            className="mt-4 cursor-pointer bg-primary text-white font-semibold px-5 py-2 rounded-full shadow hover:scale-105 hover:shadow-lg transition-transform duration-300">
              Start Unit
            </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
