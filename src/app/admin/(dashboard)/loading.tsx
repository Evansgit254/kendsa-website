import { Skeleton } from "@/components/ui/skeleton";
import { ui } from "@/content/ui";

const rows = ["w-2/3", "w-1/2", "w-3/5", "w-2/5"];

// Shown at once while a dashboard page is fetched: the outline of a heading
// and a list, under the dashboard's bar and menu, which stay in place.
export default function AdminLoading() {
  return (
    <div role="status">
      <p className="sr-only">{ui.loading}</p>
      <div className="mb-8">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      </div>
      <div className="divide-y divide-border rounded-lg border border-border bg-bg">
        {rows.map((width) => (
          <div key={width} className="p-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className={`mt-3 h-6 ${width}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
