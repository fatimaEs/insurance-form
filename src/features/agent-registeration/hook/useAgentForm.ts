import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { agentFormSchema, type AgentFormValues } from "../schema";
import { submitAgentSignup } from "../api";
import type { AgentSignupPayload } from "../types";
import { useAgentCodeValidation } from "./useAgentCodeValidation";
import { useProvinceCityBranch } from "./useProvinceCityBranch";

export function useAgentForm() {
  const form = useForm<AgentFormValues>({
    resolver: zodResolver(agentFormSchema),
    defaultValues: {
      agent_code: "",
      first_name: "",
      last_name: "",
      province: "",
      city: "",
      city_code: "",
      phone_number: "",
      phone: "",
      insurance_branch: "",
      address: "",
      agency_type: "real",
      name: "",
    },
  });

  const { watch, setValue, handleSubmit } = form;
  const selectedAgencyType: "real" | "legal" = watch("agency_type");

  const { agentCodeStatus, agentCodeMessage } = useAgentCodeValidation({
    form,
  });

  const provinceCityBranch = useProvinceCityBranch(form);

  useEffect(() => {
    if (selectedAgencyType === "real") {
      setValue("name", "");
    }
  }, [selectedAgencyType, setValue]);

  const onSubmit = handleSubmit(async (values: AgentFormValues) => {
    const payload: AgentSignupPayload = {
      address: values.address,
      agency_type: values.agency_type,
      agent_code: values.agent_code,
      city_code: values.city_code,
      county: values.city,
      first_name: values.first_name,
      insurance_branch: values.insurance_branch,
      last_name: values.last_name,
      phone: values.phone,
      phone_number: values.phone_number,
      province: values.province,
      name: values.name,
    };

    const token: string | undefined = await submitAgentSignup(payload);
    console.log("TOKEN:", token);
  });

  return {
    ...form,
    onSubmit,

    ...provinceCityBranch,

    agentCodeStatus,
    agentCodeMessage,

    selectedAgencyType,
  };
}
