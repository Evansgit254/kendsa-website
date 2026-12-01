"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useActionState, useState } from "react";
import {
  emptyGroup,
  emptyValue,
  type Field,
  type FieldErrors,
  type ListField,
  type ObjectField,
} from "@/content/schema";
import type { ContentFormState } from "@/lib/admin/actions";
import { cx } from "@/lib/cx";
import {
  CheckboxField,
  controlClass,
  describedBy,
  FieldShell,
  FormMessage,
} from "./fields";
import { SubmitButton } from "./submit-button";

type EditorProps = {
  field: Field;
  value: unknown;
  /** Where the field sits in the document, such as "trust.cards.0.title". */
  path: string;
  onChange: (next: unknown) => void;
  errors: FieldErrors;
  /** How deep the field is nested, for the size of its heading. */
  depth: number;
  /**
   * Draw the fields with no frame or heading of their own: the document
   * itself, and an entry of a list, which already sits in a box.
   */
  bare?: boolean;
};

const join = (path: string, key: string | number) =>
  path === "" ? String(key) : `${path}.${key}`;
const idOf = (path: string) => `field-${path.replaceAll(".", "-") || "root"}`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const smallButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md border border-border bg-bg px-2 text-sm font-semibold hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40";

/** A group of fields: a part of the page, a card, a link or a picture. */
function GroupEditor({
  field,
  value,
  path,
  onChange,
  errors,
  depth,
  bare,
}: EditorProps & { field: ObjectField }) {
  const isOn = isRecord(value);
  const group = isOn ? value : {};
  const offValue = field.optional?.offValue === "null" ? null : undefined;

  const body = (
    <div className="space-y-5">
      {Object.entries(field.fields).map(([key, child]) => (
        <FieldEditor
          key={key}
          field={child}
          value={group[key]}
          path={join(path, key)}
          onChange={(next) => onChange({ ...group, [key]: next })}
          errors={errors}
          depth={depth + 1}
        />
      ))}
    </div>
  );

  if (bare) return body;

  return (
    <fieldset
      className={cx(
        "min-w-0 rounded-lg border border-border",
        depth === 1 ? "bg-bg p-5" : "p-4",
      )}
    >
      <legend
        className={cx("px-1 font-bold", depth === 1 ? "text-h3" : "text-base")}
      >
        {field.label}
      </legend>
      {field.help && (
        <p className="mb-4 text-sm text-text-muted">{field.help}</p>
      )}
      {field.optional && (
        <CheckboxField
          id={`${idOf(path)}-on`}
          label={field.optional.switchLabel}
          checked={isOn}
          onChange={(event) =>
            onChange(event.target.checked ? emptyGroup(field) : offValue)
          }
          className={isOn ? "mb-4" : undefined}
        />
      )}
      {(isOn || !field.optional) && body}
    </fieldset>
  );
}

/** A list of entries that can be added to, taken from and put in order. */
function ListEditor({
  field,
  value,
  path,
  onChange,
  errors,
  depth,
  bare,
}: EditorProps & { field: ListField }) {
  const entries = Array.isArray(value) ? value : [];
  const isFull = entries.length >= field.max;

  const move = (from: number, to: number) => {
    const next = [...entries];
    const [entry] = next.splice(from, 1);
    next.splice(to, 0, entry);
    onChange(next);
  };

  const error = errors[path];
  const body = (
    <>
      {field.help && (
        <p className="mb-4 text-sm text-text-muted">{field.help}</p>
      )}
      {error && (
        <p className="mb-4 text-sm font-semibold">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
      <ol className="space-y-4">
        {entries.map((entry, index) => {
          const name = `${field.itemName} ${index + 1}`;
          return (
            <li
              // The entries have no identity of their own. Every control in
              // them takes its value from the document, so the position is
              // a safe key.
              key={index}
              className="rounded-lg border border-border bg-surface p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold first-letter:uppercase">{name}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className={smallButton}
                    disabled={index === 0}
                    onClick={() => move(index, index - 1)}
                  >
                    <ArrowUp aria-hidden="true" className="size-4" />
                    <span className="sr-only">Move {name} up</span>
                  </button>
                  <button
                    type="button"
                    className={smallButton}
                    disabled={index === entries.length - 1}
                    onClick={() => move(index, index + 1)}
                  >
                    <ArrowDown aria-hidden="true" className="size-4" />
                    <span className="sr-only">Move {name} down</span>
                  </button>
                  <button
                    type="button"
                    className={smallButton}
                    onClick={() =>
                      onChange(entries.filter((_, other) => other !== index))
                    }
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                    <span className="sr-only">Remove {name}</span>
                  </button>
                </div>
              </div>
              <FieldEditor
                field={field.item}
                value={entry}
                path={join(path, index)}
                onChange={(next) =>
                  onChange(
                    entries.map((other, at) => (at === index ? next : other)),
                  )
                }
                errors={errors}
                depth={depth + 1}
                bare
              />
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={smallButton}
          disabled={isFull}
          onClick={() => {
            const fresh =
              field.item.kind === "object"
                ? emptyGroup(field.item)
                : emptyValue(field.item);
            onChange([...entries, fresh]);
          }}
        >
          <Plus aria-hidden="true" className="size-4" />
          Add {field.itemName}
        </button>
        <p className="text-sm text-text-muted">
          {entries.length} of {field.max}
        </p>
      </div>
    </>
  );

  if (bare) return body;

  return (
    <fieldset
      className={cx(
        "min-w-0 rounded-lg border border-border",
        depth === 1 ? "bg-bg p-5" : "p-4",
      )}
    >
      <legend
        className={cx("px-1 font-bold", depth === 1 ? "text-h3" : "text-base")}
      >
        {field.label}
      </legend>
      {body}
    </fieldset>
  );
}

/** Draws the control for one field, whatever its kind. */
function FieldEditor(props: EditorProps) {
  const { field, value, path, onChange, errors } = props;
  const id = idOf(path);
  const error = errors[path];

  switch (field.kind) {
    case "object":
      return <GroupEditor {...props} field={field} />;

    case "list":
      return <ListEditor {...props} field={field} />;

    case "choice":
      return (
        <FieldShell id={id} label={field.label} help={field.help} error={error}>
          <select
            id={id}
            value={typeof value === "string" ? value : field.options[0].value}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(id, field.help, error)}
            className={controlClass}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FieldShell>
      );

    case "href":
    case "text": {
      const shared = {
        id,
        value: typeof value === "string" ? value : "",
        "aria-invalid": error ? (true as const) : undefined,
        "aria-describedby": describedBy(id, field.help, error),
      };
      const rows = field.kind === "text" ? field.rows : undefined;
      return (
        <FieldShell
          id={id}
          label={field.label}
          help={field.help}
          error={error}
          required={field.required}
        >
          {rows ? (
            <textarea
              {...shared}
              rows={rows}
              onChange={(event) => onChange(event.target.value)}
              className={cx(controlClass, "leading-relaxed")}
            />
          ) : (
            <input
              {...shared}
              type="text"
              inputMode={field.kind === "href" ? "url" : undefined}
              maxLength={field.kind === "text" ? field.max : undefined}
              onChange={(event) => onChange(event.target.value)}
              className={controlClass}
            />
          )}
        </FieldShell>
      );
    }
  }
}

/**
 * The form for one content document (spec section 15.4). It is drawn from the
 * document's schema. The whole document is sent as JSON, and the server checks
 * it against the same schema before saving it.
 */
export function ContentEditor({
  field,
  initial,
  action,
}: {
  field: Field;
  initial: unknown;
  action: (
    state: ContentFormState,
    form: FormData,
  ) => Promise<ContentFormState>;
}) {
  const [value, setValue] = useState(initial);
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction}>
      <input type="hidden" name="data" value={JSON.stringify(value ?? null)} />
      <FieldEditor
        field={field}
        value={value}
        path=""
        onChange={setValue}
        errors={state.errors ?? {}}
        depth={0}
        bare
      />
      {/* The button stays in view, with the result of the last save beside it. */}
      <div className="sticky bottom-0 z-10 -mx-4 mt-8 border-t border-border bg-surface px-4 py-3 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <SubmitButton>Save</SubmitButton>
          <FormMessage state={state} className="flex-1" />
        </div>
      </div>
    </form>
  );
}
