"use client";

import {
  ArrowDown,
  ArrowUp,
  Film,
  ImagePlus,
  Images,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AppImage } from "@/src/shared/components/app-image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import {
  adminContentLanguages,
  adminLanguageOptions,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";
import { AdminDeletePopup } from "@/src/features/admin/shared/admin-delete-popup";
import {
  getHeroImageUrl,
  getHeroVideoUrl,
} from "@/src/features/admin/hero-images/api";
import {
  useCreateHeroImageMutation,
  useDeleteHeroImageMutation,
  useDeleteHeroVideoMutation,
  useHeroImageTranslationsQuery,
  useHeroImagesQuery,
  useReorderHeroImagesMutation,
  useUpdateHeroDisplayModeMutation,
  useUpdateHeroImageMutation,
  useUploadHeroVideoMutation,
} from "@/src/features/admin/hero-images/hooks";
import type {
  HeroImage,
  HeroImageFormValues,
  HeroImageTranslations,
  HeroVideo,
} from "@/src/features/admin/hero-images/types";

const MAX_HERO_IMAGES = 3;
const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100MB
const ALLOWED_VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov", ".m4v", ".ogg", ".ogv"];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

function createEmptyTranslations(): HeroImageTranslations {
  return {
    title: { en: "", fr: "", ru: "", pl: "" },
    description: { en: "", fr: "", ru: "", pl: "" },
  };
}

export function AdminHeroImagesPage() {
  const heroImagesQuery = useHeroImagesQuery();
  const deleteMutation = useDeleteHeroImageMutation();
  const reorderMutation = useReorderHeroImagesMutation();
  const displayModeMutation = useUpdateHeroDisplayModeMutation();
  const uploadVideoMutation = useUploadHeroVideoMutation();
  const deleteVideoMutation = useDeleteHeroVideoMutation();
  const [isAddingImage, setIsAddingImage] = useState(false);
  const [imageToEdit, setImageToEdit] = useState<HeroImage | null>(null);
  const [imageToDelete, setImageToDelete] = useState<HeroImage | null>(null);
  const [isDeletingVideo, setIsDeletingVideo] = useState(false);

  const heroMedia = heroImagesQuery.data?.data;
  const isDisplayImage = heroMedia?.isDisplayImage ?? true;
  const heroVideo = heroMedia?.video ?? null;
  const images = [...(heroMedia?.images ?? [])].sort(
    (first, second) =>
      first.displayOrder - second.displayOrder ||
      first.createdAt.localeCompare(second.createdAt),
  );
  const hasReachedLimit = images.length >= MAX_HERO_IMAGES;
  const queryError = heroImagesQuery.error
    ? getErrorText(heroImagesQuery.error, "Unable to load hero images.")
    : "";

  function moveImage(imageId: string, direction: -1 | 1) {
    const currentIndex = images.findIndex((image) => image.id === imageId);
    const targetIndex = currentIndex + direction;

    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= images.length) {
      return;
    }

    const reorderedImages = [...images];
    const [image] = reorderedImages.splice(currentIndex, 1);
    reorderedImages.splice(targetIndex, 0, image);

    reorderMutation.mutate(
      reorderedImages.map((orderedImage, record) => ({
        imageId: orderedImage.id,
        record,
      })),
    );
  }

  function handleDeleteImage() {
    if (!imageToDelete) {
      return;
    }

    deleteMutation.mutate(imageToDelete.id, {
      onSuccess: () => setImageToDelete(null),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Media manager
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            Hero Media
          </h1>
          <p className="mt-3 max-w-[720px] text-base leading-[1.7] text-[var(--color-muted)]">
            Manage the homepage hero images, hero video, and choose whether
            visitors see the image slider or background video.
          </p>
        </div>

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
          disabled={hasReachedLimit}
          onClick={() => setIsAddingImage(true)}
          title={
            hasReachedLimit
              ? `Maximum of ${MAX_HERO_IMAGES} hero images allowed`
              : "Add hero image"
          }
          type="button"
        >
          <Plus size={18} />
          <span>Add hero image</span>
        </button>
      </div>

      {hasReachedLimit ? (
        <div
          className="rounded-lg border border-[#bde3f2] bg-[#eef8fc] px-4 py-3 text-sm font-medium text-[#247a9a]"
          role="status"
        >
          Maximum of {MAX_HERO_IMAGES} hero images reached so the homepage hero
          stays clean. Edit or delete an existing image to replace one.
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Homepage display mode"
          value={isDisplayImage ? "Hero Images" : "Hero Video"}
        />
        <SummaryCard
          label="Total hero images"
          value={`${images.length} / ${MAX_HERO_IMAGES}`}
        />
        <SummaryCard
          label="Hero video"
          value={heroVideo ? "Uploaded" : "Not set"}
        />
      </section>

      {!queryError && !heroImagesQuery.isLoading ? (
        <section className="rounded-xl border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
                Display setting
              </p>
              <h2 className="mt-1 text-lg font-bold text-[var(--color-deep-ocean)]">
                Homepage Hero Mode
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Switch between showing your hero image slides or your background
                hero video on the homepage.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-[#dce1e4] bg-[#f4f7f9] p-1">
              <button
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-bold transition ${
                  isDisplayImage
                    ? "bg-[var(--color-ocean)] text-white shadow-xs"
                    : "text-[var(--color-deep-ocean)] hover:bg-white/70"
                }`}
                disabled={displayModeMutation.isPending || isDisplayImage}
                onClick={() => displayModeMutation.mutate(true)}
                type="button"
              >
                <Images size={16} />
                <span>Hero Images</span>
              </button>
              <button
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  !isDisplayImage
                    ? "bg-[var(--color-ocean)] text-white shadow-xs"
                    : "text-[var(--color-deep-ocean)] hover:bg-white/70"
                }`}
                disabled={
                  displayModeMutation.isPending || !isDisplayImage || !heroVideo
                }
                onClick={() => displayModeMutation.mutate(false)}
                title={
                  !heroVideo
                    ? "Upload or link a hero video first"
                    : "Display hero video on homepage"
                }
                type="button"
              >
                <Film size={16} />
                <span>Hero Video</span>
              </button>
            </div>
          </div>
          {!heroVideo ? (
            <p className="mt-3 text-xs font-medium text-[var(--color-muted)]">
              Upload a video file or provide a video URL below to enable Hero
              Video mode.
            </p>
          ) : null}
        </section>
      ) : null}

      {!queryError && !heroImagesQuery.isLoading ? (
        <HeroVideoSection
          isSaving={uploadVideoMutation.isPending}
          onDeleteRequest={() => setIsDeletingVideo(true)}
          onSave={(values, onDone) =>
            uploadVideoMutation.mutate(values, { onSuccess: onDone })
          }
          saveError={getErrorText(uploadVideoMutation.error, "")}
          video={heroVideo}
        />
      ) : null}

      {queryError ? (
        <div
          className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
          role="alert"
        >
          <span>{queryError}</span>
          <button
            className="font-bold underline"
            onClick={() => void heroImagesQuery.refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : null}

      {!queryError && heroImagesQuery.isLoading ? (
        <section className="grid min-h-[360px] place-items-center rounded-lg border border-black/5 bg-white text-[var(--color-deep-ocean)] shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Loader2 className="animate-spin" size={20} />
            <span>Loading hero images</span>
          </div>
        </section>
      ) : null}

      {!queryError && !heroImagesQuery.isLoading && images.length === 0 ? (
        <section className="grid min-h-[360px] place-items-center rounded-lg border border-black/5 bg-white px-4 py-12 text-center shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
          <div>
            <Images className="mx-auto text-[var(--color-ocean)]" size={38} />
            <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
              No hero images yet
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Add an image to start managing hero content.
            </p>
          </div>
        </section>
      ) : null}

      {!queryError && images.length > 0 ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {images.map((image, index) => (
            <HeroImageCard
              image={image}
              index={index}
              isReordering={reorderMutation.isPending}
              key={image.id}
              onDelete={() => setImageToDelete(image)}
              onEdit={() => setImageToEdit(image)}
              onMove={moveImage}
              totalImages={images.length}
            />
          ))}
        </section>
      ) : null}

      {isAddingImage ? (
        <HeroImageFormPanel
          initialDisplayOrder={
            images.reduce(
              (maxOrder, image) => Math.max(maxOrder, image.displayOrder),
              -1,
            ) + 1
          }
          onClose={() => setIsAddingImage(false)}
        />
      ) : null}

      {imageToEdit ? (
        <EditHeroImagePanel
          image={imageToEdit}
          onClose={() => setImageToEdit(null)}
        />
      ) : null}

      {imageToDelete ? (
        <ConfirmDeletePanel
          error={getErrorText(deleteMutation.error, "")}
          image={imageToDelete}
          isDeleting={deleteMutation.isPending}
          onCancel={() => setImageToDelete(null)}
          onConfirm={handleDeleteImage}
        />
      ) : null}

      {isDeletingVideo ? (
        <AdminDeletePopup
          error={getErrorText(deleteVideoMutation.error, "")}
          isPending={deleteVideoMutation.isPending}
          message="Remove the current hero video? If Hero Video mode is active, the homepage will automatically fall back to your hero images."
          onCancel={() => setIsDeletingVideo(false)}
          onConfirm={() =>
            deleteVideoMutation.mutate(undefined, {
              onSuccess: () => setIsDeletingVideo(false),
            })
          }
          title="Delete hero video"
        />
      ) : null}
    </div>
  );
}

function HeroVideoSection({
  isSaving,
  onDeleteRequest,
  onSave,
  saveError,
  video,
}: {
  isSaving: boolean;
  onDeleteRequest: () => void;
  onSave: (
    values: { videoFile?: File | null; videoUrl?: string },
    onDone: () => void,
  ) => void;
  saveError: string;
  video: HeroVideo | null;
}) {
  const [sourceMode, setSourceMode] = useState<"file" | "url">("file");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [validationError, setValidationError] = useState("");

  const previewUrl = getHeroVideoUrl(video);

  function handleFileChange(file: File | null) {
    setValidationError("");
    if (!file) {
      setVideoFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_VIDEO_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext),
    );
    if (!hasAllowedExt) {
      setVideoFile(null);
      setValidationError(
        `Unsupported video format. Allowed formats: ${ALLOWED_VIDEO_EXTENSIONS.join(", ")}.`,
      );
      return;
    }

    if (file.size > MAX_VIDEO_SIZE_BYTES) {
      setVideoFile(null);
      setValidationError(
        `Video file is too large (${(file.size / (1024 * 1024)).toFixed(1)} MB). Maximum allowed size is 100 MB.`,
      );
      return;
    }

    setVideoFile(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError("");

    if (sourceMode === "file") {
      if (!videoFile) {
        setValidationError("Please choose a video file to upload.");
        return;
      }
      onSave({ videoFile }, () => {
        setVideoFile(null);
      });
      return;
    }

    const trimmedUrl = videoUrl.trim();
    if (!/^https?:\/\//i.test(trimmedUrl)) {
      setValidationError("Please enter a valid http:// or https:// video URL.");
      return;
    }

    onSave({ videoUrl: trimmedUrl }, () => {
      setVideoUrl("");
    });
  }

  return (
    <section className="rounded-xl border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
      <div className="flex flex-col gap-3 border-b border-black/5 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
            Hero video
          </p>
          <h2 className="mt-1 text-lg font-bold text-[var(--color-deep-ocean)]">
            Background Video
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Upload a looping MP4/WebM video (up to 100 MB) or provide an
            external direct video URL.
          </p>
        </div>

        {video ? (
          <button
            className="flex h-10 w-fit cursor-pointer items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
            onClick={onDeleteRequest}
            type="button"
          >
            <Trash2 size={16} />
            <span>Delete video</span>
          </button>
        ) : null}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-xl border border-[#e3e6e8] bg-[#101c24]">
          {previewUrl ? (
            <video
              className="aspect-video w-full object-cover"
              controls
              key={previewUrl}
              muted
              playsInline
              preload="metadata"
              src={previewUrl}
            />
          ) : (
            <div className="grid aspect-video place-items-center p-6 text-center text-slate-300">
              <div>
                <Film className="mx-auto mb-2 text-[#6ec2df]" size={32} />
                <p className="text-sm font-semibold text-white">
                  No hero video uploaded yet
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Upload a video file or paste a direct video URL to preview it
                  here.
                </p>
              </div>
            </div>
          )}
          {video ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#182832] px-4 py-2.5 text-xs text-slate-300">
              <span className="font-semibold text-white">
                {video.isExternalUrl ? "External Video URL" : "Uploaded File"}
              </span>
              <span className="truncate max-w-[320px] text-slate-400">
                {video.videoUrl}
              </span>
            </div>
          ) : null}
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="inline-flex w-fit rounded-lg border border-[#dce1e4] bg-[#f4f7f9] p-1">
            <button
              className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-xs font-bold transition ${
                sourceMode === "file"
                  ? "bg-white text-[var(--color-deep-ocean)] shadow-xs"
                  : "text-[var(--color-muted)] hover:text-[var(--color-deep-ocean)]"
              }`}
              onClick={() => {
                setSourceMode("file");
                setValidationError("");
              }}
              type="button"
            >
              <Upload size={14} />
              <span>Upload file</span>
            </button>
            <button
              className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-xs font-bold transition ${
                sourceMode === "url"
                  ? "bg-white text-[var(--color-deep-ocean)] shadow-xs"
                  : "text-[var(--color-muted)] hover:text-[var(--color-deep-ocean)]"
              }`}
              onClick={() => {
                setSourceMode("url");
                setValidationError("");
              }}
              type="button"
            >
              <Link2 size={14} />
              <span>External URL</span>
            </button>
          </div>

          {sourceMode === "file" ? (
            <label className="block rounded-xl border border-dashed border-[#c7d6df] bg-[#fafbfc] p-4">
              <span className="block text-sm font-semibold text-[var(--color-deep-ocean)]">
                Choose video file
              </span>
              <span className="mt-1 block text-xs text-[var(--color-muted)]">
                Allowed: {ALLOWED_VIDEO_EXTENSIONS.join(", ")} · Max 100 MB
              </span>
              <input
                accept={ALLOWED_VIDEO_EXTENSIONS.join(",")}
                className="mt-3 block w-full text-sm text-[var(--color-muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[#eef8fc] file:px-4 file:py-2 file:text-xs file:font-bold file:text-[#3898b8] hover:file:bg-[#dceff8]"
                onChange={(event) =>
                  handleFileChange(event.target.files?.[0] ?? null)
                }
                type="file"
              />
              {videoFile ? (
                <p className="mt-2 text-xs font-semibold text-[#247a9a]">
                  Selected: {videoFile.name} (
                  {(videoFile.size / (1024 * 1024)).toFixed(1)} MB)
                </p>
              ) : null}
            </label>
          ) : (
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-[var(--color-deep-ocean)]">
                Direct Video URL
              </span>
              <input
                className="h-11 w-full rounded-xl border border-[#dce1e4] bg-white px-3.5 text-sm outline-none transition focus:border-[#3898b8] focus:ring-4 focus:ring-[#3898b8]/12"
                onChange={(event) => setVideoUrl(event.target.value)}
                placeholder="https://example.com/hero-video.mp4"
                type="url"
                value={videoUrl}
              />
            </label>
          )}

          {validationError || saveError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {validationError || saveError}
            </p>
          ) : null}

          <button
            className="flex h-11 w-fit cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-5 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isSaving ? (
              <Loader2 className="animate-spin" size={17} />
            ) : (
              <Upload size={17} />
            )}
            <span>{video ? "Replace hero video" : "Upload hero video"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-lg border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
      <p className="text-sm font-semibold text-[var(--color-muted)]">{label}</p>
      <p className="mt-3 text-3xl font-bold text-[var(--color-deep-ocean)]">
        {value}
      </p>
    </div>
  );
}

function HeroImageCard({
  image,
  index,
  isReordering,
  onDelete,
  onEdit,
  onMove,
  totalImages,
}: {
  image: HeroImage;
  index: number;
  isReordering: boolean;
  onDelete: () => void;
  onEdit: () => void;
  onMove: (imageId: string, direction: -1 | 1) => void;
  totalImages: number;
}) {
  return (
    <article className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <AppImage
          alt={image.title || "Hero image"}
          className="object-cover"
          fill
          sizes="(min-width: 1536px) 25vw, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={getHeroImageUrl(image.imageUrl)}
          unoptimized
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-[var(--color-deep-ocean)]">
              {image.title || "Untitled hero image"}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs text-[var(--color-muted)]">
              {image.description || "No description"}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
            Order {image.displayOrder}
          </span>
        </div>

        <p className="text-xs text-[var(--color-muted)]">
          Created{" "}
          {new Date(image.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3">
          <div className="flex gap-1">
            <button
              aria-label={`Move ${image.title || "hero image"} up`}
              className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-40"
              disabled={isReordering || index === 0}
              onClick={() => onMove(image.id, -1)}
              type="button"
            >
              <ArrowUp size={17} />
            </button>
            <button
              aria-label={`Move ${image.title || "hero image"} down`}
              className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-40"
              disabled={isReordering || index === totalImages - 1}
              onClick={() => onMove(image.id, 1)}
              type="button"
            >
              <ArrowDown size={17} />
            </button>
          </div>

          <div className="flex gap-2">
            <button
              aria-label={`Edit ${image.title || "hero image"}`}
              className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
              onClick={onEdit}
              type="button"
            >
              <Pencil size={16} />
            </button>
            <button
              aria-label={`Delete ${image.title || "hero image"}`}
              className="grid size-9 place-items-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
              onClick={onDelete}
              type="button"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function EditHeroImagePanel({
  image,
  onClose,
}: {
  image: HeroImage;
  onClose: () => void;
}) {
  const translationsQuery = useHeroImageTranslationsQuery(image.id);

  return (
    <ModalFrame eyebrow="Edit hero image" onClose={onClose} title={image.title || image.id}>
      {translationsQuery.isLoading ? (
        <div className="grid min-h-56 place-items-center">
          <div className="flex items-center gap-3 text-sm font-semibold text-[var(--color-deep-ocean)]">
            <Loader2 className="animate-spin" size={20} />
            <span>Loading translations</span>
          </div>
        </div>
      ) : null}

      {translationsQuery.error ? (
        <div className="space-y-4 p-5">
          <p
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {getErrorText(
              translationsQuery.error,
              "Unable to load hero image translations.",
            )}
          </p>
          <button
            className="h-10 rounded-lg border border-black/10 px-4 text-sm font-bold text-[var(--color-deep-ocean)]"
            onClick={() => void translationsQuery.refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : null}

      {translationsQuery.data ? (
        <HeroImageForm
          image={image}
          initialDisplayOrder={image.displayOrder}
          initialTranslations={translationsQuery.data.translations}
          onClose={onClose}
        />
      ) : null}
    </ModalFrame>
  );
}

function HeroImageFormPanel({
  initialDisplayOrder,
  onClose,
}: {
  initialDisplayOrder: number;
  onClose: () => void;
}) {
  return (
    <ModalFrame eyebrow="New hero image" onClose={onClose} title="Add hero image">
      <HeroImageForm
        initialDisplayOrder={initialDisplayOrder}
        initialTranslations={createEmptyTranslations()}
        onClose={onClose}
      />
    </ModalFrame>
  );
}

function HeroImageForm({
  image,
  initialDisplayOrder,
  initialTranslations,
  onClose,
}: {
  image?: HeroImage;
  initialDisplayOrder: number;
  initialTranslations: HeroImageTranslations;
  onClose: () => void;
}) {
  const createMutation = useCreateHeroImageMutation();
  const updateMutation = useUpdateHeroImageMutation();
  const [activeLanguage, setActiveLanguage] =
    useState<AdminContentLanguage>("en");
  const [translations, setTranslations] =
    useState<HeroImageTranslations>(initialTranslations);
  const [displayOrder, setDisplayOrder] = useState(initialDisplayOrder);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState(
    image ? getHeroImageUrl(image.imageUrl) : "",
  );
  const [fieldError, setFieldError] = useState("");
  const isPending = createMutation.isPending || updateMutation.isPending;
  const submitError = getErrorText(
    image ? updateMutation.error : createMutation.error,
    "",
  );

  useEffect(
    () => () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    },
    [previewUrl],
  );

  function updateLocalizedField(
    field: keyof HeroImageTranslations,
    language: AdminContentLanguage,
    value: string,
  ) {
    setTranslations((current) => ({
      ...current,
      [field]: {
        ...current[field],
        [language]: value,
      },
    }));
  }

  function handleImageChange(file: File | null) {
    setFieldError("");
    setImageFile(file);
    setPreviewUrl(
      file ? URL.createObjectURL(file) : image ? getHeroImageUrl(image.imageUrl) : "",
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    if (!image && !imageFile) {
      setFieldError("A hero image file is required.");
      return;
    }

    const values: HeroImageFormValues = {
      title: translations.title,
      description: translations.description,
      displayOrder,
    };

    if (image) {
      updateMutation.mutate(
        {
          ...values,
          id: image.id,
          ...(imageFile ? { imageFile } : {}),
        },
        { onSuccess: onClose },
      );
      return;
    }

    if (imageFile) {
      createMutation.mutate(
        { ...values, imageFile },
        { onSuccess: onClose },
      );
    }
  }

  return (
    <form className="space-y-5 p-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
        <div className="space-y-4">
          {adminLanguageOptions.map((language) => (
            <div
              key={language.value}
              className="space-y-3 rounded-xl border border-[#dfe9e6] bg-[#fdfcf9] p-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#123739]">
                <img
                  src={language.flagUrl}
                  alt={language.label}
                  className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
                />
                <span>
                  {language.displayCode} · {language.label}
                </span>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[var(--color-deep-ocean)]">
                  Title
                </span>
                <input
                  className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
                  onChange={(event) =>
                    updateLocalizedField("title", language.value, event.target.value)
                  }
                  placeholder={`Title (${language.displayCode})`}
                  value={translations.title[language.value]}
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[var(--color-deep-ocean)]">
                  Description
                </span>
                <textarea
                  className="min-h-20 w-full resize-y rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
                  onChange={(event) =>
                    updateLocalizedField(
                      "description",
                      language.value,
                      event.target.value,
                    )
                  }
                  placeholder={`Description (${language.displayCode})`}
                  value={translations.description[language.value]}
                />
              </label>
            </div>
          ))}

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-deep-ocean)]">
              Display order *
            </span>
            <input
              className="h-11 w-full rounded-lg border border-black/10 px-3 text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
              min={0}
              onChange={(event) => {
                const nextValue = Number(event.target.value);
                setDisplayOrder(Number.isInteger(nextValue) ? nextValue : 0);
              }}
              required
              step={1}
              type="number"
              value={displayOrder}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-deep-ocean)]">
              Image {!image ? <span className="text-red-600">*</span> : null}
            </span>
            <input
              accept="image/*"
              className="block w-full rounded-lg border border-black/10 px-3 py-2 text-sm text-[var(--color-muted)] file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--color-ocean)] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
              onChange={(event) =>
                handleImageChange(event.target.files?.[0] ?? null)
              }
              required={!image}
              type="file"
            />
            {image ? (
              <span className="mt-1 block text-xs text-[var(--color-muted)]">
                Leave empty to keep the current image.
              </span>
            ) : null}
          </label>
        </div>

        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-lg bg-slate-100">
          {previewUrl ? (
            <AppImage
              alt={translations.title[activeLanguage] || "Hero image preview"}
              className="object-cover"
              fill
              sizes="260px"
              src={previewUrl}
              unoptimized
            />
          ) : (
            <ImagePlus className="text-[var(--color-muted)]" size={28} />
          )}
        </div>
      </div>

      {fieldError || submitError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {fieldError || submitError}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2 border-t border-black/5 pt-5 sm:flex-row sm:justify-end">
        <button
          className="h-11 rounded-lg border border-black/10 px-4 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] disabled:opacity-60"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          Cancel
        </button>
        <button
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isPending}
          type="submit"
        >
          {isPending ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Plus size={18} />
          )}
          <span>
            {isPending
              ? "Saving..."
              : image
                ? "Save changes"
                : "Create hero image"}
          </span>
        </button>
      </div>
    </form>
  );
}

function ModalFrame({
  children,
  eyebrow,
  onClose,
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  onClose: () => void;
  title: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <section
        aria-labelledby="hero-image-modal-title"
        aria-modal="true"
        className="flex h-full w-full max-w-[760px] flex-col overflow-y-auto border-l border-[#dfe9e6] bg-white shadow-2xl"
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
              {eyebrow}
            </p>
            <h2
              className="mt-1 truncate text-xl font-bold text-[var(--color-deep-ocean)]"
              id="hero-image-modal-title"
            >
              {title}
            </h2>
          </div>
          <button
            aria-label="Close hero image panel"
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

function ConfirmDeletePanel({
  error,
  image,
  isDeleting,
  onCancel,
  onConfirm,
}: {
  error: string;
  image: HeroImage;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <AdminDeletePopup
      title="Delete hero image"
      message={`Do you really want to delete "${image.title || image.id}"? This action cannot be undone.`}
      error={error}
      isPending={isDeleting}
      confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}
