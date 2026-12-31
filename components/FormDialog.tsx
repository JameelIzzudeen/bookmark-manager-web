"use client";

import { RefObject, SubmitEvent, useState } from "react";

type Props = {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  fields: { name: string; label: string; defaultValue?: string }[];
  onSubmit: (data: FormData) => void | Promise<void>;
};

export default function FormDialog({ ref, title, fields, onSubmit }: Props) {
  const [error, setError] = useState<{
    field?: string;
    message: string;
  } | null>(null);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;

    try {
      await onSubmit(new FormData(form));
      form.reset();
      ref.current?.close();
    } catch (err) {
      if (err instanceof Error) {
        setError({
          field: typeof err.cause === "string" ? err.cause : undefined,
          message: err.message,
        });
      }
    }
  }

  return (
    <dialog
      ref={ref}
      className="m-auto rounded-lg backdrop:bg-black/50 w-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <form onSubmit={handleSubmit}>
        <div className="p-5">
          <p>{title}</p>
        </div>
        <div className="px-5">
          {fields.map((field) => (
            <label key={field.name} className="group block">
              <span className="block mb-2 text-xs">{field.label}</span>
              <span className="input-container modal-input-container">
                <input
                  type="text"
                  className="input"
                  name={field.name}
                  defaultValue={field.defaultValue}
                  required
                />
              </span>
              <span className="min-h-2.75 my-1 mx-2.5 text-[11px] text-[#B3261E]">
                {error?.field?.toLowerCase() === field.name && error.message}
              </span>
            </label>
          ))}
        </div>
        <div className="flex gap-2 p-4 justify-end">
          <button
            onClick={() => ref.current?.close()}
            className="border border-[#a8c7faff] rounded-full px-4 py-2 text-[13px] text-[#0b57d0ff] font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full px-4 py-2 text-[13px] font-medium bg-[#0b57d0] text-white border border-[#0b57d0]"
          >
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
}
