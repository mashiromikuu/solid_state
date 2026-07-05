import Link from "next/link";
import { demoIds } from "@/demos/registry";

export default function DemoNotFound() {
  return (
    <main className="not-found-state">
      <p className="eyebrow">Typed not-found state</p>
      <h1>Unknown Mainline B demo</h1>
      <p>The registry contains exactly these demo ids:</p>
      <ul>
        {demoIds.map((id) => (
          <li key={id}>
            <Link href={`/b/${id}`}>{id}</Link>
          </li>
        ))}
      </ul>
      <Link className="primary-link" href="/">
        Return to workbench
      </Link>
    </main>
  );
}
