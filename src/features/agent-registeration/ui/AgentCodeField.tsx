import type { ReactElement } from "react";
import type { Control } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { AgentFormValues } from "../schema";
import type { AgentCodeStatus } from "../hook/useAgentCodeValidation";

interface AgentCodeFieldProps {
  control: Control<AgentFormValues>;
  agentCodeStatus: AgentCodeStatus;
}

export function AgentCodeField(
  props: AgentCodeFieldProps,
): ReactElement {
  const { control, agentCodeStatus } = props;

  return (
    <FormField
      control={control}
      name="agent_code"
      render={({ field }) => (
        <FormItem>
          <div className="relative">
            <FormControl>
              <Input placeholder="کد نمایندگی" {...field} />
            </FormControl>
            {agentCodeStatus === "valid" ? (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs text-white absolute left-3 top-1/2 -translate-y-1/2">
                ✓
              </span>
            ) : agentCodeStatus === "invalid" ? (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-white absolute left-3 top-1/2 -translate-y-1/2">
                !
              </span>
            ) : agentCodeStatus === "checking" ? (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs text-white absolute left-3 top-1/2 -translate-y-1/2">
                …
              </span>
            ) : null}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}