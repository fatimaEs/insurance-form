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

interface PhoneFieldsProps {
  control: Control<AgentFormValues>;
}

export function PhoneFields(
  props: PhoneFieldsProps,
): ReactElement {
  const { control } = props;

  return (
    <div className="flex gap-4">
      <FormField
        control={control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input className="w-full" placeholder="تلفن ثابت" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="city_code"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input className="w-20" placeholder="کد شهر" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}