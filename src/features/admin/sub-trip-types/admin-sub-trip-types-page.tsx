"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Layers,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { FormEvent, type ReactNode, useEffect, useMemo, useState } from "react";

import { adminLanguageOptions } from "@/src/features/admin/shared/languages";
import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import { useTripTypesQuery } from "@/src/features/admin/trip-types/hooks";
import type { TripType } from "@/src/features/admin/trip-types/types";
import {
  useCreateSubTripTypeMutation,
  useDeleteSubTripTypeMutation,
  useSubTripTypesQuery,
  useSubTripTypeTranslationsQuery,
  useUpdateSubTripTypeMutation,
} from "@/src/features/admin/sub-trip-types/hooks";
import type {
  SubTripType,
  SubTripTypeFormValues,
  SubTripTypeLanguage,
  SubTripTypeNames,
} from "@/src/features/admin/sub-trip-types/types";
import { getImageUrl } from "@/src/shared/config/api";
import { AppImage } from "@/src/shared/components/app-image";

const pageSizes = [6, 10, 20];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminSubTripTypesPage() {
  const [language] = useState<SubTripTypeLanguage>("en");
  const [tripTypeFilter, setTripTypeFilter] = useState<string>("");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isCreating, setIsCreating] = useState(false);
  const [editingSubTripType, setEditingSubTripType] =
    useState<SubTripType | null>(null);
  const [subTripTypeToDelete, setSubTripTypeToDelete] =
    useState<SubTripType | null>(null);

  const tripTypesQuery = useTripTypesQuery({
    language: "en",
    pageNumber: 1,
    pageSize: 100,
  });
  const tripTypes = tripTypesQuery.data?.data ?? [];

  const subTripTypesQuery = useSubTripTypesQuery({
    language,
    pageNumber,
    pageSize,
    tripTypeId: tripTypeFilter ? Number(tripTypeFilter) : undefined,
  });
  const deleteMutation = useDeleteSubTripTypeMutation();

  const subTripTypes = subTripTypesQuery.data?.data ?? [];
  const hasNextPage = subTripTypes.length >= pageSize;

  const queryError = useMemo(
    () =>
      subTripTypesQuery.error
        ? getErrorText(
            subTripTypesQuery.error,
            "Unable to load sub-trip types.",
          )
        : "",
    [subTripTypesQuery.error],
  );

  function handleDeleteSubTripType() {
    if (!subTripTypeToDelete) {
      return;
    }

    deleteMutation.mutate(subTripTypeToDelete.id, {
      onSuccess: () => {
        setSubTripTypeToDelete(null);
      },
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Content manager
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            Sub-Trip Types
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-[1.7] text-[var(--color-muted)]">
            Manage sub-categories nested under each parent Trip Type. Trips are
            assigned to a sub-trip type.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] sm:w-fit"
          onClick={() => setIsCreating(true)}
          type="button"
        >
          <Plus size={18} />
          <span>Add sub-trip type</span>
        </button>
      </div>

      <section className="rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="sm:w-[240px]">
            <select
              aria-label="Filter by parent trip type"
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
              onChange={(event) => {
                setPageNumber(1);
                setTripTypeFilter(event.target.value);
              }}
              value={tripTypeFilter}
            >
              <option value="">All parent trip types</option>
              {tripTypes.map((type) => (
                <option key={type.id} value={String(type.id)}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:w-[180px]">
            <select
              aria-label="Items per page"
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none transition focus:border-[var(--color-ocean)]"
              onChange={(event) => {
                setPageNumber(1);
                setPageSize(Number(event.target.value));
              }}
              value={pageSize}
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size} per page
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
            Sub-trip type list
          </p>
          {subTripTypesQuery.isFetching ? (
            <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-muted)]">
              <Loader2 className="animate-spin" size={15} />
              Updating
            </span>
          ) : null}
        </div>

        {queryError ? (
          <div className="p-4">
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {queryError}
            </p>
          </div>
        ) : null}

        {!queryError && subTripTypesQuery.isLoading ? (
          <div className="grid min-h-[320px] place-items-center text-[var(--color-deep-ocean)]">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Loader2 className="animate-spin" size={20} />
              <span>Loading sub-trip types</span>
            </div>
          </div>
        ) : null}

        {!queryError &&
        !subTripTypesQuery.isLoading &&
        subTripTypes.length === 0 ? (
          <div className="grid min-h-[320px] place-items-center px-4 py-12 text-center">
            <div>
              <Layers className="mx-auto text-[var(--color-ocean)]" size={34} />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No sub-trip types found
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Add a sub-trip type under a parent trip type to organize trips.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && subTripTypes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead className="border-b border-black/5 bg-slate-50 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                <tr>
                  <th className="w-[140px] px-4 py-3.5">Image</th>
                  <th className="px-4 py-3.5">Name</th>
                  <th className="px-4 py-3.5">Parent Trip Type</th>
                  <th className="w-20 px-4 py-3.5">ID</th>
                  <th className="w-28 px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {subTripTypes.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50/60">
                    <td className="px-4 py-3.5 align-middle">
                      <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-slate-100 shadow-xs">
                        <AppImage
                          alt={item.name}
                          className="size-full object-cover transition-transform duration-300 hover:scale-105"
                          fill
                          src={getImageUrl(item.imageUrl)}
                          unoptimized
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-middle">
                      <p className="text-base font-bold text-[var(--color-deep-ocean)]">
                        {item.name}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-middle">
                      <span className="inline-flex rounded-full border border-[#bde3f2] bg-[#eef8fc] px-3 py-1 text-xs font-bold text-[#247a9a]">
                        {item.tripTypeName || `Type #${item.tripTypeId}`}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-middle text-sm font-semibold text-[var(--foreground)]">
                      {item.id}
                    </td>
                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex justify-end gap-2">
                        <button
                          aria-label={`Edit ${item.name}`}
                          className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                          onClick={() => setEditingSubTripType(item)}
                          type="button"
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          aria-label={`Delete ${item.name}`}
                          className="grid size-9 place-items-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                          onClick={() => setSubTripTypeToDelete(item)}
                          type="button"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-black/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--color-muted)]">Page {pageNumber}</p>
          <div className="flex gap-2">
            <button
              className="flex h-10 items-center gap-2 rounded-lg border border-black/10 px-3 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={pageNumber === 1 || subTripTypesQuery.isFetching}
              onClick={() =>
                setPageNumber((current) => Math.max(1, current - 1))
              }
              type="button"
            >
              <ChevronLeft size={17} />
              <span>Previous</span>
            </button>
            <button
              className="flex h-10 items-center gap-2 rounded-lg border border-black/10 px-3 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!hasNextPage || subTripTypesQuery.isFetching}
              onClick={() => setPageNumber((current) => current + 1)}
              type="button"
            >
              <span>Next</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {isCreating ? (
        <SubTripTypeDrawer
          onClose={() => setIsCreating(false)}
          tripTypes={tripTypes}
        />
      ) : null}

      {editingSubTripType ? (
        <SubTripTypeDrawer
          onClose={() => setEditingSubTripType(null)}
          subTripType={editingSubTripType}
          tripTypes={tripTypes}
        />
      ) : null}

      {subTripTypeToDelete ? (
        <AdminDeletePopup
          confirmLabel={deleteMutation.isPending ? "Deleting..." : "Delete"}
          error={
            deleteMutation.error
              ? getErrorText(
                  deleteMutation.error,
                  "Unable to delete sub-trip type.",
                )
              : ""
          }
          isPending={deleteMutation.isPending}
          message={`Do you really want to delete "${subTripTypeToDelete.name}"? Trips linked to this sub-trip type may be affected.`}
          onCancel={() => setSubTripTypeToDelete(null)}
          onConfirm={handleDeleteSubTripType}
          title="Delete sub-trip type"
        />
      ) : null}
    </div>
  );
}

function SubTripTypeDrawer({
  subTripType,
  tripTypes,
  onClose,
}: {
  subTripType?: SubTripType;
  tripTypes: TripType[];
  onClose: () => void;
}) {
  const isEditing = Boolean(subTripType);
  const translationsQuery = useSubTripTypeTranslationsQuery(
    subTripType?.id ?? null,
  );

  const initialNames: SubTripTypeNames = translationsQuery.data ?? {
    en: subTripType?.name ?? "",
    fr: "",
    ru: "",
    pl: "",
  };

  return (
    <DrawerFrame
      eyebrow={isEditing ? "Edit sub-trip type" : "New sub-trip type"}
      onClose={onClose}
      title={isEditing ? subTripType?.name || "Edit" : "Add sub-trip type"}
    >
      {isEditing && translationsQuery.isLoading ? (
        <div className="grid min-h-[240px] place-items-center text-[var(--color-deep-ocean)]">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Loader2 className="animate-spin" size={20} />
            <span>Loading translations</span>
          </div>
        </div>
      ) : (
        <SubTripTypeForm
          key={`${subTripType?.id ?? "new"}-${translationsQuery.data ? "loaded" : "init"}-${tripTypes.length}`}
          initialNames={initialNames}
          onClose={onClose}
          subTripType={subTripType}
          tripTypes={tripTypes}
        />
      )}
    </DrawerFrame>
  );
}

function SubTripTypeForm({
  subTripType,
  initialNames,
  tripTypes,
  onClose,
}: {
  subTripType?: SubTripType;
  initialNames: SubTripTypeNames;
  tripTypes: TripType[];
  onClose: () => void;
}) {
  const isEditing = Boolean(subTripType);
  const createMutation = useCreateSubTripTypeMutation();
  const updateMutation = useUpdateSubTripTypeMutation();

  const [tripTypeId, setTripTypeId] = useState<string>(
    subTripType ? String(subTripType.tripTypeId) : String(tripTypes[0]?.id ?? ""),
  );
  const [names, setNames] = useState<SubTripTypeNames>(initialNames);
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(
    subTripType?.imageUrl ? getImageUrl(subTripType.imageUrl) : "",
  );
  const [fieldError, setFieldError] = useState("");

  useEffect(
    () => () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    },
    [previewUrl],
  );

  const isPending = createMutation.isPending || updateMutation.isPending;
  const mutationError = isEditing
    ? updateMutation.error
    : createMutation.error;
  const submitError = mutationError
    ? getErrorText(mutationError, "Unable to save sub-trip type.")
    : "";

  function handleFileChange(file: File | null) {
    setImage(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else if (subTripType?.imageUrl) {
      setPreviewUrl(getImageUrl(subTripType.imageUrl));
    } else {
      setPreviewUrl("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    const parsedTripTypeId = Number(tripTypeId);
    if (!parsedTripTypeId) {
      setFieldError("Please select a parent trip type.");
      return;
    }

    if (!names.en.trim()) {
      setFieldError("English name is required.");
      return;
    }

    const values: SubTripTypeFormValues = {
      ...(subTripType ? { id: subTripType.id } : {}),
      tripTypeId: parsedTripTypeId,
      name: names,
      image,
    };

    if (isEditing) {
      updateMutation.mutate(values, { onSuccess: onClose });
    } else {
      createMutation.mutate(values, { onSuccess: onClose });
    }
  }

  return (
    <form className="space-y-5 p-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-deep-ocean)]">
              Parent Trip Type *
            </span>
            <select
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              onChange={(event) => setTripTypeId(event.target.value)}
              required
              value={tripTypeId}
            >
              <option value="">Select parent trip type</option>
              {tripTypes.map((type) => (
                <option key={type.id} value={String(type.id)}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[var(--color-deep-ocean)]">
              Localized Names
            </p>
            {adminLanguageOptions.map((language) => (
              <label
                key={language.value}
                className="block rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] p-3.5"
              >
                <span className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#123739]">
                  <span>
                    {language.displayCode} · {language.label}
                    {language.value === "en" ? " *" : ""}
                  </span>
                </span>
                <input
                  className="h-10 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
                  onChange={(event) =>
                    setNames((current) => ({
                      ...current,
                      [language.value]: event.target.value,
                    }))
                  }
                  placeholder={`Sub-trip type name (${language.displayCode})`}
                  required={language.value === "en"}
                  value={names[language.value] ?? ""}
                />
              </label>
            ))}
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-semibold text-[var(--color-deep-ocean)]">
              Image
            </span>
            <input
              accept="image/*"
              className="block w-full rounded-lg border border-black/10 px-3 py-2 text-sm text-[var(--color-muted)] file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--color-ocean)] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
              onChange={(event) =>
                handleFileChange(event.target.files?.[0] ?? null)
              }
              type="file"
            />
            {previewUrl ? (
              <div className="relative mt-2 h-40 w-full overflow-hidden rounded-xl border border-black/10 bg-slate-100">
                <AppImage
                  alt="Sub-trip type preview"
                  className="object-cover"
                  fill
                  src={previewUrl}
                  unoptimized
                />
              </div>
            ) : (
              <div className="grid h-28 place-items-center rounded-xl border border-dashed border-black/15 bg-slate-50 text-xs text-[var(--color-muted)]">
                <div className="flex items-center gap-2">
                  <ImageIcon size={16} />
                  <span>No image selected</span>
                </div>
              </div>
            )}
          </div>

          {fieldError || submitError ? (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {fieldError || submitError}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 border-t border-black/5 pt-4 sm:flex-row sm:justify-end">
            <button
              className="h-11 rounded-lg border border-black/10 px-4 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] disabled:opacity-60"
              disabled={isPending}
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:opacity-60"
              disabled={isPending}
              type="submit"
            >
              {isPending ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Check size={18} />
              )}
              <span>
                {isPending
                  ? "Saving..."
                  : isEditing
                    ? "Save changes"
                    : "Create sub-trip type"}
              </span>
            </button>
          </div>
        </form>
  );
}

function DrawerFrame({
  eyebrow,
  title,
  onClose,
  children,
}: {
  eyebrow: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <section
        aria-modal="true"
        className="flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-[#dfe9e6] bg-white shadow-2xl"
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
              {eyebrow}
            </p>
            <h2 className="mt-1 truncate text-xl font-bold text-[var(--color-deep-ocean)]">
              {title}
            </h2>
          </div>
          <button
            aria-label="Close panel"
            className="ml-3 grid size-9 shrink-0 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)]"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
