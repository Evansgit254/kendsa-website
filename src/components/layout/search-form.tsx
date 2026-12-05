import { Search } from "lucide-react";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { MAX_QUERY_LENGTH } from "@/lib/search";

type Props = {
  /** Must be unique on the page: the form appears in the header and the menu. */
  id: string;
  defaultValue?: string;
  className?: string;
};

/**
 * The site search field. It is a plain GET form to /search, so it works
 * without JavaScript (spec section 5.3).
 */
export function SearchForm({ id, defaultValue, className }: Props) {
  return (
    <form
      action="/search"
      method="get"
      role="search"
      className={cx("flex w-full", className)}
    >
      <label htmlFor={id} className="sr-only">
        {ui.searchLabel}
      </label>
      <input
        id={id}
        type="search"
        name="q"
        defaultValue={defaultValue}
        maxLength={MAX_QUERY_LENGTH}
        placeholder={ui.search}
        autoComplete="off"
        className="min-h-11 w-full min-w-0 rounded-l-full border border-r-0 border-text-muted bg-bg pr-3 pl-4 text-text placeholder:text-text-muted"
      />
      <button
        type="submit"
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-full bg-primary pr-4 pl-3 text-on-primary hover:bg-primary/90"
      >
        <Search aria-hidden="true" className="size-5" />
        <span className="sr-only">{ui.search}</span>
      </button>
    </form>
  );
}
