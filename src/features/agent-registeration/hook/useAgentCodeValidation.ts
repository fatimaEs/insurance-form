import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { UseFormReturn } from "react-hook-form";
import axios from "axios";
import type { CheckAgentCodeErrorDetails } from "../types";
import type { AgentFormValues } from "../schema";
import { checkAgentCode } from "../api";

function getApiErrorMessage(error: unknown): string | null {
  if (!axios.isAxiosError(error) || !error.response?.data) return null;
  const data = error.response.data as { error_details?: CheckAgentCodeErrorDetails };
  const faDetails = data.error_details?.fa_details;
  if (typeof faDetails === "string") return faDetails;
  if (Array.isArray(faDetails) && faDetails.length > 0) return faDetails[0] ?? null;
  return null;
}

export type AgentCodeStatus = "idle" | "checking" | "valid" | "invalid";

interface UseAgentCodeValidationParams {
  form: UseFormReturn<AgentFormValues>;
}

interface UseAgentCodeValidationResult {
  agentCodeStatus: AgentCodeStatus;
  agentCodeMessage: string | null;
}

export function useAgentCodeValidation(
  params: UseAgentCodeValidationParams,
): UseAgentCodeValidationResult {
  const {
    watch,
    setError,
    clearErrors,
  } = params.form;

  const agentCodeValue: string = watch("agent_code");

  const checkAgentCodeMutation = useMutation({
    mutationFn: async (code: string) => checkAgentCode(code),
  });

  const [agentCodeStatus, setAgentCodeStatus] =
    useState<AgentCodeStatus>("idle");
  const [agentCodeMessage, setAgentCodeMessage] =
    useState<string | null>(null);
  const [lastCheckedAgentCode, setLastCheckedAgentCode] =
    useState<string | null>(null);

  useEffect(() => {
    const trimmed: string = agentCodeValue?.trim() ?? "";

    if (!trimmed) {
      setAgentCodeStatus("idle");
      setAgentCodeMessage(null);
      setLastCheckedAgentCode(null);
      clearErrors("agent_code");
      return;
    }

    if (trimmed === lastCheckedAgentCode) {
      return;
    }

    setAgentCodeStatus("checking");
    setAgentCodeMessage(null);

    const timerId: number = window.setTimeout(async () => {
      try {
        await checkAgentCodeMutation.mutateAsync(trimmed);
        setLastCheckedAgentCode(trimmed);
        setAgentCodeStatus("valid");
        setAgentCodeMessage(null);
        clearErrors("agent_code");
      } catch (error: unknown) {
        setLastCheckedAgentCode(trimmed);
        setAgentCodeStatus("invalid");

        const apiMessage: string | null = getApiErrorMessage(error);
        const message: string =
          apiMessage ?? (error instanceof Error ? error.message : "خطا در بررسی کد نمایندگی");

        setAgentCodeMessage(message);

        setError("agent_code", {
          type: "server",
          message,
        });
      }
    }, 500);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [agentCodeValue, lastCheckedAgentCode, clearErrors, setError]);

  return {
    agentCodeStatus,
    agentCodeMessage,
  };
}