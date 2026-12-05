import Image from "next/image";
import Link from "next/link";
import { ORG } from "@/lib/content";

/** The association's logo (red/blue on transparent), placed on a white chip on dark backgrounds. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={ORG.name}
      className={`inline-flex items-center ${light ? "rounded-2xl bg-white px-3 py-2" : ""}`}>
      <Image src="/logo.png" alt={ORG.name} width={478} height={171} priority={!light}
        className="h-12 w-auto md:h-14" />
    </Link>
  );
}
