import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { FiCamera, FiCheck } from "react-icons/fi";
import { AppShell } from "../../shared/components/layout";
import {
  EmptyState,
  PhotoReframeModal,
  SkeletonLine,
} from "../../shared/components/ui";
import type { CropRect } from "../../shared/components/ui/cropGeometry";
import { useToast } from "../../shared/components/feedback/useToast";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { ImageProcessingError } from "../members/api/uploadProcessing";
import { useUploadImage } from "../members/api/useUploadImage";
import { PhotoUploadModal, type RecapPhoto } from "./PhotoUploadModal";
import { GatheringRecapMain } from "./GatheringRecapSections";
import { GatheringRecapSidebar } from "./GatheringRecapSidebar";
import { GatheringPhotosLive } from "./GatheringPhotosLive";
import { MoreFromHost } from "./MoreFromHost";
import { useEvent } from "./api/useEvent";
import { useEventSource } from "./api/useEventSource";
import type { RecapPrototype } from "./api/source/pages";
import { useEventSlugRedirect } from "./useEventSlugRedirect";
import type { GatheringDetail } from "./data";
import styles from "./GatheringRecapPage.module.css";

/**
 * A submitted recap photo carrying the uploaded storage key (what a real
 * submission endpoint would persist) plus the local preview URL it renders
 * with, since the key alone isn't fetchable in live mode.
 */
type SubmittedPhoto = RecapPhoto & {
  imageKey?: string;
  imagePreviewUrl?: string;
};

/**
 * The recap route. Where the source has a static write-up (`recapPrototype`,
 * the demo adapter) it renders the full static prototype below; live resolves
 * the real event off `:slug` and, since the only real recap surface the backend
 * exposes is the event photo album, renders a minimal real header + the
 * already-wired live photo album (`GatheringPhotosLive`) whose uploads attach to
 * the real event id via `useAttachEventPhoto`. The static write-up / attendee
 * roster have no live source, so they stay demo-only rather than leak.
 */
export function GatheringRecapPage() {
  const { slug: param } = useParams();
  const source = useEventSource();
  const { data, isLoading } = useEvent(param);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(data?.gathering.slug);
  const prototype = source.recapPrototype();

  // The write-up's skeleton shows while the event read is in flight.
  if (prototype) {
    return <DemoGatheringRecap prototype={prototype} loading={isLoading} />;
  }

  if (isRedirecting) return <RecapUnavailable loading />;
  const gathering = data?.gathering ?? null;
  if (!gathering) return <RecapUnavailable loading={isLoading} />;
  return <LiveGatheringRecap gathering={gathering} />;
}

/** Live loading / not-found frame — live has no recap until the fetch resolves. */
function RecapUnavailable({ loading }: { loading: boolean }) {
  const { t } = useTranslation();
  return (
    <AppShell>
      <div className={styles.body}>
        <div className="wrap">
          {loading ? (
            <>
              <SkeletonLine width="30%" height={18} />
              <SkeletonLine width="70%" height={40} style={{ marginTop: 16 }} />
              <SkeletonLine width="90%" height={16} style={{ marginTop: 16 }} />
            </>
          ) : (
            <EmptyState
              icon={<FiCamera />}
              title={t("gatherings:gathering.notFoundTitle")}
              description={t("gatherings:gathering.notFoundDescription")}
              action={{
                label: t("gatherings:prototypeComingSoon.browseCta"),
                to: routes.events,
              }}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}

/** Live recap: real event header + the live photo album (real photos + attach). */
function LiveGatheringRecap({ gathering }: { gathering: GatheringDetail }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  // Attach is organizer-only server-side (mirrors GatheringPhotosLive).
  const isOrganizer = Boolean(gathering.viewerIsOrganizer);
  return (
    <AppShell>
      <header className={styles.hero} data-plum>
        <div className="wrap">
          <div className={styles.eyebrow}>{t("gatherings:recap.eyebrow")}</div>
          <div className={styles.title}>{gathering.title}</div>
          <div className={styles.meta}>
            {fmt.date(gathering.date, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {gathering.hood}
          </div>
        </div>
      </header>
      <div className={styles.body}>
        <div className="wrap">
          <GatheringPhotosLive
            slug={gathering.slug}
            isOrganizer={isOrganizer}
            gatheringTitle={gathering.title}
          />
          <MoreFromHost
            hostSlug={gathering.hostSlug}
            hostName={gathering.host}
            excludeSlug={gathering.slug}
            seriesId={gathering.series?.id ?? null}
          />
        </div>
      </div>
    </AppShell>
  );
}

/** The full static recap prototype — unchanged demo experience. */
function DemoGatheringRecap({
  prototype,
  loading,
}: {
  prototype: RecapPrototype;
  loading: boolean;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { showToast } = useToast();
  const uploadPhoto = useUploadImage("gathering-photo");
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadedPhoto = useRef<{ key: string; previewUrl: string } | null>(
    null,
  );
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submittedPhotos, setSubmittedPhotos] = useState<SubmittedPhoto[]>([]);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  // "Submit yours" opens a real file picker. The picked file is validated,
  // EXIF-stripped and uploaded (durable in live mode); the caption is then
  // collected in the existing modal.
  //
  // Unlike the single-slot editors elsewhere (avatar, work image, story
  // cover), this page accumulates a *gallery* of photos: each accepted
  // upload's preview must go on staying visible in `submittedPhotos`
  // alongside every earlier one, so this component must NOT eagerly revoke a
  // preview just because a newer upload started — that would break whichever
  // earlier photo is still on screen. The only exception is an in-flight
  // pick that never gets confirmed via `addPhoto` (the modal is dismissed, or
  // a second file is picked before the first is confirmed); that abandoned
  // preview is revoked here. Anything actually added to the gallery is left
  // for `useUploadImage`'s own unmount sweep to revoke when this page goes
  // away.
  /** Shared tail of both upload paths (direct GIF path + post-reframe path). */
  async function uploadAndStage(file: File, crop?: CropRect) {
    setUploading(true);
    try {
      const { key, previewUrl } = await uploadPhoto(file, { crop });
      if (uploadedPhoto.current) {
        URL.revokeObjectURL(uploadedPhoto.current.previewUrl);
      }
      uploadedPhoto.current = { key, previewUrl };
      setUploadOpen(true);
    } catch (err) {
      // The upload hook throws an `ImageProcessingError` whose message is a
      // catalog key, so the toast resolves that key in the member's language.
      showToast(
        err instanceof ImageProcessingError
          ? t(err.i18nKey, err.values)
          : t("gatherings:recap.uploadErrorToast"),
        "error",
      );
    } finally {
      setUploading(false);
    }
  }

  function handleFile(file: File | undefined) {
    if (!file) return;
    // GIFs bypass the reframer entirely (animation would be destroyed by the
    // crop/re-encode path) and upload directly, as before.
    if (file.type === "image/gif") {
      void uploadAndStage(file);
      return;
    }
    setPendingFile(file);
  }

  async function handleCropConfirmed(crop: CropRect) {
    if (!pendingFile) return;
    const fileToUpload = pendingFile;
    setPendingFile(null);
    await uploadAndStage(fileToUpload, crop);
  }

  function addPhoto(photo: RecapPhoto) {
    setSubmittedPhotos((prev) => [
      ...prev,
      {
        ...photo,
        imageKey: uploadedPhoto.current?.key,
        imagePreviewUrl: uploadedPhoto.current?.previewUrl,
      },
    ]);
    uploadedPhoto.current = null;
    showToast(t("gatherings:recap.photoAddedToast"), "success");
  }

  return (
    <AppShell>
      <header className={styles.hero} data-plum>
        <div className="wrap">
          <div className={styles.eyebrow}>{t("gatherings:recap.eyebrow")}</div>
          <div className={styles.title}>
            {prototype.title}: <em>{prototype.subtitle}</em>
          </div>
          <div className={styles.meta}>
            {fmt.date(prototype.date, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {prototype.venue}
          </div>
          <div className={styles.attendedChip}>
            <FiCheck />{" "}
            {t("gatherings:recap.attendedCount", {
              count: prototype.attendedCount,
            })}
          </div>
        </div>
      </header>

      <div className={styles.body}>
        <div className="wrap">
          <div className={styles.layout}>
            <GatheringRecapMain
              loading={loading}
              submittedPhotos={submittedPhotos}
              onSubmitPhoto={() => {
                if (!uploading) fileRef.current?.click();
              }}
            />
            <GatheringRecapSidebar
              onCopyLink={() =>
                showToast(t("gatherings:recap.linkCopiedToast"), "success")
              }
            />
          </div>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        aria-label={t("gatherings:recap.submitYoursCta")}
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {uploadOpen && (
        <PhotoUploadModal
          onClose={() => setUploadOpen(false)}
          onSubmit={addPhoto}
        />
      )}

      {pendingFile && (
        <PhotoReframeModal
          file={pendingFile}
          kind="gathering-photo"
          onCancel={() => setPendingFile(null)}
          onConfirm={(crop) => void handleCropConfirmed(crop)}
        />
      )}
    </AppShell>
  );
}
