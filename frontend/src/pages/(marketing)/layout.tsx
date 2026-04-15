import { Navbar } from "@/components/Navbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {children}
      </main>
      <footer className="border-t border-border py-12 bg-background/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()} Zyntrava Solutions. Building Secure, High-Performance Digital Experiences.
        </div>
      </footer>
    </>
  );
}
