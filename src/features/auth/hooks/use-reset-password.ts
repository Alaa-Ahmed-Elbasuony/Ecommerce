"use client";

import { useMutation } from "@tanstack/react-query";

import { resetPassword } from "@/features/auth/services";
import type { ResetPasswordRequest } from "@/features/auth/types";

export function useResetPassword() {
  return useMutation({
    mutationFn: (payload: ResetPasswordRequest) => resetPassword(payload),
  });
}
