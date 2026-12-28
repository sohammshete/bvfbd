import { Download, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ResumeButton({ className, size = "pill-sm" }: { className?: string; size?: "pill" | "pill-sm" }) {
  return (
    <Button asChild variant="hero" size={size} className={className}>
      <a href={site.resumeUrl} download={site.resumeFileName}>
        <Download aria-hidden="true" />
        Download Resume
      </a>
    </Button>
  );
}

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled ? "glass border-border" : "border-transparent bg-background/0",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground shadow-elegant">
            {site.initials}
          </span>
          <span className="truncate font-display font-semibold text-navy lg:hidden xl:inline">
            {site.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-active={active === item.id}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "nav-underline block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                    active === item.id ? "text-primary" : "text-foreground/80",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ResumeButton className="hidden sm:inline-flex" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="soft" size="icon-lg" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="px-6 pt-6 font-display text-navy">{site.name}</SheetTitle>
              <nav aria-label="Mobile" className="px-4">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 font-medium transition-colors hover:bg-secondary",
                          active === item.id ? "bg-secondary text-primary" : "text-foreground",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <ResumeButton className="mt-6 w-full" />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
