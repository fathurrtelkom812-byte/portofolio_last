"use client";

import { FormEvent, useEffect, useState } from "react";
import { LoaderCircle, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import {
  AdminRecord,
  AdminRecordPayload,
  AdminResource,
  createAdminRecord,
  deleteAdminRecord,
  fetchAdminRecords,
  updateAdminRecord,
} from "@/data/api";

type Field = {
  name: string;
  label: string;
  type: "text" | "url" | "date" | "number" | "textarea";
  required?: boolean;
  min?: number;
  max?: number;
};

type ResourceConfig = {
  title: string;
  singular: string;
  description: string;
  fields: Field[];
  columns: { name: string; label: string }[];
};

const configs: Record<Exclude<AdminResource, "messages">, ResourceConfig> = {
  projects: {
    title: "Projects",
    singular: "project",
    description: "Manage the projects stored in your portfolio database.",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image_url", label: "Image URL", type: "url" },
      { name: "link", label: "Project URL", type: "url" },
    ],
    columns: [
      { name: "title", label: "Project" },
      { name: "description", label: "Description" },
      { name: "link", label: "Link" },
    ],
  },
  skills: {
    title: "Skills",
    singular: "skill",
    description: "Manage skills, proficiency, and their groups.",
    fields: [
      { name: "name", label: "Skill name", type: "text", required: true },
      { name: "group_name", label: "Group", type: "text" },
      { name: "level", label: "Proficiency (0-100)", type: "number", min: 0, max: 100, required: true },
    ],
    columns: [
      { name: "name", label: "Skill" },
      { name: "group_name", label: "Group" },
      { name: "level", label: "Proficiency" },
    ],
  },
  certificates: {
    title: "Certificates",
    singular: "certificate",
    description: "Keep certification details and verification links up to date.",
    fields: [
      { name: "title", label: "Certificate title", type: "text", required: true },
      { name: "issuer", label: "Issuer", type: "text" },
      { name: "issue_date", label: "Issue date", type: "date" },
      { name: "credential_url", label: "Verification URL", type: "url" },
      { name: "image_url", label: "Image URL", type: "url" },
    ],
    columns: [
      { name: "title", label: "Certificate" },
      { name: "issuer", label: "Issuer" },
      { name: "issue_date", label: "Issue date" },
    ],
  },
  testimonials: {
    title: "Testimonials",
    singular: "testimonial",
    description: "Manage client quotes and their ratings.",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text" },
      { name: "message", label: "Testimonial", type: "textarea", required: true },
      { name: "avatar_url", label: "Avatar URL", type: "url" },
      { name: "rating", label: "Rating (1-5)", type: "number", min: 1, max: 5 },
    ],
    columns: [
      { name: "name", label: "Person" },
      { name: "role", label: "Role" },
      { name: "rating", label: "Rating" },
      { name: "message", label: "Message" },
    ],
  },
};

const inputClassName =
  "mt-2 w-full rounded border border-gray-700 bg-[#090d16] px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-500";

function displayValue(record: AdminRecord, fieldName: string) {
  const value = record[fieldName];
  if (value === null || value === undefined || value === "") return "—";
  if (fieldName === "issue_date" && typeof value === "string") return value.slice(0, 10);
  if (fieldName === "rating") return `${value} / 5`;
  if (fieldName === "level") return `${value}%`;
  return String(value);
}

export default function ResourceManager({
  resource,
}: {
  resource: Exclude<AdminResource, "messages">;
}) {
  const config = configs[resource];
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  async function loadRecords() {
    try {
      setLoading(true);
      setError("");
      setRecords(await fetchAdminRecords(resource));
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load records.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecords();
  }, [resource]);

  function openForm(record: AdminRecord | null = null) {
    setEditing(record);
    setIsFormOpen(true);
    setFormValues(
      Object.fromEntries(
        config.fields.map((field) => {
          const value = record?.[field.name];
          return [field.name, value == null ? "" : String(value).slice(0, field.type === "date" ? 10 : undefined)];
        })
      )
    );
    setError("");
    setNotice("");
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: AdminRecordPayload = {};
    config.fields.forEach((field) => {
      const value = formValues[field.name]?.trim() ?? "";
      payload[field.name] = value === "" ? null : field.type === "number" ? Number(value) : value;
    });

    try {
      setSaving(true);
      if (editing) await updateAdminRecord(resource, editing.id, payload);
      else await createAdminRecord(resource, payload);
      setEditing(null);
      setIsFormOpen(false);
      setNotice(`${config.singular[0].toUpperCase()}${config.singular.slice(1)} ${editing ? "updated" : "created"}.`);
      await loadRecords();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save record.");
    } finally {
      setSaving(false);
    }
  }

  async function removeRecord(record: AdminRecord) {
    if (!window.confirm(`Delete this ${config.singular}? This cannot be undone.`)) return;
    try {
      setError("");
      await deleteAdminRecord(resource, record.id);
      setNotice(`${config.singular[0].toUpperCase()}${config.singular.slice(1)} deleted.`);
      await loadRecords();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete record.");
    }
  }

  const filteredRecords = records.filter((record) =>
    config.columns.some(({ name }) =>
      displayValue(record, name).toLowerCase().includes(query.toLowerCase())
    )
  );

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Portfolio CMS / {config.title}</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">{config.title}</h1>
          <p className="mt-1 text-sm text-gray-400">{config.description}</p>
        </div>
        <button
          type="button"
          onClick={() => openForm()}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded bg-emerald-500 px-4 text-sm font-semibold text-gray-950 transition hover:bg-emerald-400"
        >
          <Plus size={17} aria-hidden="true" /> Add {config.singular}
        </button>
      </header>

      {error && <p role="alert" className="rounded border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">{error}</p>}
      {notice && <p role="status" className="rounded border border-emerald-900 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-300">{notice}</p>}

      <div className="overflow-hidden border border-gray-800 bg-[#0d1320]">
        <div className="flex flex-col gap-3 border-b border-gray-800 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-400">{records.length} {config.title.toLowerCase()}</p>
          <label className="relative block w-full sm:max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
            <span className="sr-only">Search {config.title.toLowerCase()}</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}`} className="w-full rounded border border-gray-700 bg-[#090d16] py-2 pl-9 pr-3 text-sm text-white outline-none focus:border-emerald-500" />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-white/[0.025] text-xs uppercase text-gray-500">
              <tr>
                {config.columns.map((column) => <th key={column.name} className="px-4 py-3 font-medium">{column.label}</th>)}
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr><td colSpan={config.columns.length + 1} className="px-4 py-12 text-center text-gray-500"><LoaderCircle size={18} className="mr-2 inline animate-spin" />Loading records...</td></tr>
              ) : filteredRecords.length === 0 ? (
                <tr><td colSpan={config.columns.length + 1} className="px-4 py-12 text-center text-gray-500">{query ? "No matching records." : `No ${config.title.toLowerCase()} yet.`}</td></tr>
              ) : filteredRecords.map((record) => (
                <tr key={record.id} className="align-top text-gray-300 transition hover:bg-white/[0.02]">
                  {config.columns.map((column) => <td key={column.name} title={displayValue(record, column.name)} className="max-w-[280px] truncate px-4 py-4">{displayValue(record, column.name)}</td>)}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button type="button" title={`Edit ${config.singular}`} aria-label={`Edit ${config.singular}`} onClick={() => openForm(record)} className="rounded p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"><Pencil size={16} /></button>
                      <button type="button" title={`Delete ${config.singular}`} aria-label={`Delete ${config.singular}`} onClick={() => removeRecord(record)} className="rounded p-2 text-gray-400 transition hover:bg-red-950/70 hover:text-red-300"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/70 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsFormOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="resource-form-title" className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto border border-gray-700 bg-[#0d1320] shadow-2xl">
            <div className="flex items-start justify-between border-b border-gray-800 px-5 py-4 sm:px-6">
              <div>
                <h2 id="resource-form-title" className="text-lg font-semibold text-white">{editing ? "Edit" : "Add"} {config.singular}</h2>
                <p className="mt-1 text-sm text-gray-500">Fields marked required must be completed.</p>
              </div>
              <button type="button" title="Close" aria-label="Close form" onClick={() => setIsFormOpen(false)} className="rounded p-2 text-gray-400 hover:bg-gray-800 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={submitForm} className="space-y-4 p-5 sm:p-6">
              {config.fields.map((field) => (
                <label key={field.name} className="block text-sm font-medium text-gray-300">
                  {field.label}{field.required && <span className="ml-1 text-emerald-400">*</span>}
                  {field.type === "textarea" ? (
                    <textarea required={field.required} value={formValues[field.name] ?? ""} onChange={(event) => setFormValues({ ...formValues, [field.name]: event.target.value })} rows={4} className={`${inputClassName} resize-y`} />
                  ) : (
                    <input required={field.required} type={field.type} min={field.min} max={field.max} value={formValues[field.name] ?? ""} onChange={(event) => setFormValues({ ...formValues, [field.name]: event.target.value })} className={inputClassName} />
                  )}
                </label>
              ))}
              <div className="flex justify-end gap-2 border-t border-gray-800 pt-4">
                <button type="button" onClick={() => setIsFormOpen(false)} className="rounded border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800">Cancel</button>
                <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded bg-emerald-500 px-4 py-2 text-sm font-semibold text-gray-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60">
                  {saving && <LoaderCircle size={15} className="animate-spin" />}
                  {saving ? "Saving..." : editing ? "Save changes" : `Create ${config.singular}`}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </section>
  );
}