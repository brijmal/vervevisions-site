import Image from "next/image";
import { teamMembers } from "@/lib/team";

export default function TeamProfiles() {
  return (
    <section className="mt-16" aria-labelledby="team-heading">
      <h2
        id="team-heading"
        className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl"
      >
        The team
      </h2>
      <ul className="mt-8 grid gap-8 sm:grid-cols-2">
        {teamMembers.map((member) => (
          <li
            key={member.name}
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"
          >
            <div className="relative aspect-[3/4] w-full bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {member.role}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {member.qualification}
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {member.brief}
              </p>
              <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-700">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Role at Verve Visions
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {member.roleAtVerveVisions}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
