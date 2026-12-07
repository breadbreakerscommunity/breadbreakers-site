import { links } from "@/lib/site";

export default function WhoWeAre() {
  return (
    <section className="bg-sand px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-3xl font-bold text-brown-dark md:text-6xl">
          Who We Are
        </h2>
        <p className="text-lg leading-relaxed text-brown md:text-xl">
          In BreadBreakers, we use the ancient space of the dining table to build
          communities where neighbors can actually{" "}
          <span className="font-bold">see one another</span>.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-brown md:text-xl">
          In a time of isolation and division, we believe creating places of
          intentional <span className="font-bold">connection</span>, curious{" "}
          <span className="font-bold">conversation</span>, and unconditional{" "}
          <span className="font-bold">compassion</span> is not only possible -
          it&apos;s the key to ending the doomloop.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-brown md:text-xl">
          This isn&apos;t just theory. At more than 200 tables across 50+
          dinners, we&apos;ve brought people across beliefs and backgrounds
          together for facilitated conversations on everything from life, to
          spirituality, to politics. We&apos;ve watched strangers turn into
          neighbors, enemies into friends.
        </p>
        <div className="mt-8">
          <a
            href={links.signupForm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-[#c0532a] px-8 py-3 text-base font-bold text-white shadow-md shadow-[#c0532a]/30 transition-all hover:bg-[#a8461f] hover:shadow-lg"
          >
            Sign up or get involved
          </a>
        </div>
        <h3 className="mt-8 text-xl font-bold italic text-brown-dark md:text-2xl">
          Join the Movement
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-brown md:text-xl">
          Ready to be part of building a better town square? Get involved in a
          BreadBreakers community near you - or partner with us to build a new
          one of your own.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-brown md:text-xl">
          Whether you&apos;re a faith congregation, a secular organization, or
          just a couple neighbors who want to make a difference, there&apos;s
          room for you at the table. You build the community - we&apos;ll train
          and coach you every step of the way.
        </p>
      </div>
    </section>
  );
}
