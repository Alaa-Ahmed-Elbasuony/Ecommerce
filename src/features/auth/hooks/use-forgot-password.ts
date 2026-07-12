"use client";

import { useMutation } from "@tanstack/react-query";

import { forgotPassword } from "@/features/auth/services";
import type { ForgotPasswordRequest } from "@/features/auth/types";

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordRequest) => forgotPassword(payload),
  });
}
