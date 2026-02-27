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

interface PersonalInfoFieldsProps {
  control: Control<AgentFormValues>;
}

export function PersonalInfoFields(
  props: PersonalInfoFieldsProps,
): ReactElement {
  const { control } = props;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField
        control={control}
        name="first_name"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input placeholder="نام" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="last_name"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input placeholder="نام خانوادگی" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="phone_number"
        render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <FormControl>
              <Input placeholder="شماره موبایل" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
