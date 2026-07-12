"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProfileAvatar } from "@/features/profile/components/profile-avatar";
import { PROFILE_LABELS } from "@/features/profile/constants";
import { useRemoveAvatar, useUploadAvatar } from "@/features/profile/hooks";
import type { Profile } from "@/features/profile/types";
import { getAvatarAcceptAttribute, validateAvatarFile } from "@/features/profile/utils";
import { cn } from "@/lib/utils";

type AvatarUploaderProps = {
  profile: Profile;
  className?: string;
};

function AvatarUploader({ profile, className }: AvatarUploaderProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(profile.avatar);
  const [validationError, setValidationError] = useState<string | null>(null);
  const uploadAvatarMutation = useUploadAvatar();
  const removeAvatarMutation = useRemoveAvatar();

  useEffect(() => {
    setPreviewUrl(profile.avatar);
  }, [profile.avatar]);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:") && previewUrl !== profile.avatar) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl, profile.avatar]);

  const isLoading =
    uploadAvatarMutation.isPending || removeAvatarMutation.isPending;

  const displayProfile: Profile = {
    ...profile,
    avatar: previewUrl,
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    setValidationError(null);

    try {
      validateAvatarFile(file);
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);
      await uploadAvatarMutation.mutateAsync({ file });
    } catch (error) {
      setPreviewUrl(profile.avatar);

      if (error instanceof Error) {
        setValidationError(error.message);
      } else {
        setValidationError("Unable to upload this image. Please try again.");
      }
    }
  };

  const handleRemove = async () => {
    setValidationError(null);

    try {
      await removeAvatarMutation.mutateAsync();
      setPreviewUrl(null);
    } catch (error) {
      if (error instanceof Error) {
        setValidationError(error.message);
      } else {
        setValidationError("Unable to remove your profile photo. Please try again.");
      }
    }
  };

  const successMessage = uploadAvatarMutation.isSuccess
    ? PROFILE_LABELS.avatarUpdated
    : removeAvatarMutation.isSuccess
      ? PROFILE_LABELS.avatarRemoved
      : null;

  return (
    <section
      aria-label={PROFILE_LABELS.avatarTitle}
      className={cn("space-y-4", className)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <ProfileAvatar profile={displayProfile} size="lg" />

        <div className="space-y-3">
          <p className="text-muted-foreground text-sm">
            {PROFILE_LABELS.avatarDescription}
          </p>

          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              id={inputId}
              type="file"
              accept={getAvatarAcceptAttribute()}
              className="sr-only"
              disabled={isLoading}
              onChange={(event) => void handleFileChange(event)}
            />

            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              aria-busy={uploadAvatarMutation.isPending}
              onClick={() => inputRef.current?.click()}
            >
              {uploadAvatarMutation.isPending
                ? PROFILE_LABELS.uploadingPhoto
                : PROFILE_LABELS.chooseFile}
            </Button>

            {previewUrl ? (
              <Button
                type="button"
                variant="ghost"
                disabled={isLoading}
                aria-busy={removeAvatarMutation.isPending}
                onClick={() => void handleRemove()}
              >
                {removeAvatarMutation.isPending
                  ? PROFILE_LABELS.removingPhoto
                  : PROFILE_LABELS.removePhoto}
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {validationError ? (
        <p className="text-destructive text-sm" role="alert">
          {validationError}
        </p>
      ) : null}

      {successMessage ? (
        <p className="text-sm" role="status" aria-live="polite">
          {successMessage}
        </p>
      ) : null}
    </section>
  );
}

export { AvatarUploader };
