import type { Project } from "@/content/projects";

/** R1 — simplified role × feature matrix, rendered as an accessible table. */
export function RoleMap({ map }: { map: NonNullable<Project["roleMap"]> }) {
  return (
    <figure className="mt-10" data-testid="role-map">
      {/* `relative` keeps the sr-only labels inside the scroll area instead of widening the page. */}
      {/* Focusable + labelled so keyboard users can scroll it when it overflows on small screens. */}
      <div
        className="relative overflow-x-auto rounded-2xl border border-line bg-surface"
        role="region"
        aria-label="Role and feature map (scrolls horizontally on small screens)"
        tabIndex={0}
      >
        <table className="w-full min-w-[32rem] border-collapse font-mono text-xs">
          <caption className="sr-only">Which user roles use which areas of the product</caption>
          <thead>
            <tr>
              <th scope="col" className="border-b border-line px-4 py-3 text-left font-normal text-faint">
                Role
              </th>
              {map.features.map((f) => (
                <th
                  key={f}
                  scope="col"
                  className="border-b border-l border-line px-3 py-3 text-center font-normal text-muted"
                >
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {map.roles.map((r) => (
              <tr key={r.role}>
                <th scope="row" className="border-t border-line px-4 py-3 text-left font-normal text-ink">
                  {r.role}
                </th>
                {r.uses.map((u, i) => (
                  <td key={map.features[i]} className="border-l border-t border-line px-3 py-3 text-center">
                    <span
                      aria-hidden="true"
                      className={`inline-block size-2 rounded-full ${u ? "bg-accent" : "border border-faint"}`}
                    />
                    <span className="sr-only">{u ? "Uses" : "Does not use"}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 flex items-center gap-4 font-mono text-xs text-faint">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-2 rounded-full bg-accent" aria-hidden="true" /> uses
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-2 rounded-full border border-faint" aria-hidden="true" /> doesn&apos;t use
        </span>
        <span>Simplified view of the product&apos;s role structure.</span>
      </figcaption>
    </figure>
  );
}
