import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { images } from "@/lib/site";

export default function Header() {
  return (
    <header className="bg-brand px-6 py-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={images.logo}
            alt=""
            width={945}
            height={448}
            className="h-12 w-auto sm:h-14"
            priority
          />
          <span className="text-xl font-medium leading-none tracking-wide text-cream">
            BreadBreakers
            <span
              className="relative ml-0.5 font-medium tracking-normal"
              style={{ fontSize: "4.6875px", verticalAlign: "baseline", top: "1px" }}
            >
              TM
            </span>
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
