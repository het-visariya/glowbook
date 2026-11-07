import Image from "next/image";
import team from "@/data/team";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Team() {
  if (!team.length) return null;

  return (
    <section id="team" className="py-24 px-6 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          className="mb-16 reveal-on-scroll"
          eyebrow="The people"
          title="Meet the team"
          description="The hands you'll be in."
        />

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((member, index) => (
            <li
              key={member.id}
              className={`group reveal-on-scroll ${index % 2 === 1 ? "delay-100" : ""}`}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-brand-100 relative">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-lg font-serif text-espresso-900">{member.name}</h3>
              <p className="text-xs text-brand-700 font-medium mt-0.5">{member.role}</p>
              <p className="text-xs text-stone-500 mt-1 font-light">
                {member.speciality}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
