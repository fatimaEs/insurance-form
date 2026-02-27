import { memo, type ReactElement } from "react";
import type { Control } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { AgentFormValues } from "../schema";

interface AgencyTypeFieldProps {
  control: Control<AgentFormValues>;
}

function AgencyTypeFieldComponent(
  props: AgencyTypeFieldProps,
): ReactElement {
  const { control } = props;

  return (
    <FormField
      control={control}
      name="agency_type"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <div className="flex items-center gap-6">
              <FormLabel className="mb-0 whitespace-nowrap">
                نوع نمایندگی:
              </FormLabel>
              <RadioGroup
                className="flex gap-4"
                onValueChange={field.onChange}
                value={field.value ?? "real"}
                dir="rtl"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="real" id="agency-type-real" />
                  <Label htmlFor="agency-type-real">حقیقی</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="legal" id="agency-type-legal" />
                  <Label htmlFor="agency-type-legal">حقوقی</Label>
                </div>
              </RadioGroup>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export const AgencyTypeField = memo(AgencyTypeFieldComponent);