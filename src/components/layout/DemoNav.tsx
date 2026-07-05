import Link from "next/link";
import { demoRegistry } from "@/demos/registry";

export function DemoNav({ activeId }: { activeId?: string }) {
  return (
    <nav className="demo-nav" aria-label="Mainline B demos">
      <Link className="demo-nav__home" href="/">
        Mainline B
      </Link>
      <div className="demo-nav__links">
        {demoRegistry.map((demo, index) => (
          <Link
            aria-current={activeId === demo.id ? "page" : undefined}
            className="demo-nav__link"
            href={`/b/${demo.id}`}
            key={demo.id}
          >
            <span>B{index + 1}</span>
            {demo.definition.meta.title.en}
          </Link>
        ))}
      </div>
    </nav>
  );
}
