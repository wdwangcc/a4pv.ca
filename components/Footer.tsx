import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Action for Public Voice. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <Link href="/about/constitution" className="hover:text-foreground">
            Our Charter
          </Link>
          <Link href="/programs" className="hover:text-foreground">
            Programs
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
