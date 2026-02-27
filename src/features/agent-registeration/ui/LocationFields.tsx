import type { ReactElement } from "react";
import type { Control } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { AgentFormValues } from "../schema";

interface SelectOption {
  label: string;
  value: string;
}

interface LocationFieldsProps {
  control: Control<AgentFormValues>;
  provinces: SelectOption[];
  cities: SelectOption[];
  isProvincesLoading: boolean;
  isCitiesLoading: boolean;
}

export function LocationFields(props: LocationFieldsProps): ReactElement {
  const { control, provinces, cities, isProvincesLoading, isCitiesLoading } =
    props;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={control}
          name="province"
          render={({ field }) => (
            <FormItem>
              <Select
                dir="rtl"
                onValueChange={field.onChange}
                value={field.value}
                disabled={isProvincesLoading}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="استان" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {provinces.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <Select
                dir="rtl"
                onValueChange={field.onChange}
                value={field.value}
                disabled={isCitiesLoading}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="شهر" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {cities.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={control}
        name="address"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Textarea
                placeholder="آدرس (حداکثر ۱۰۰ کاراکتر)"
                className="min-h-[80px] resize-y"
                maxLength={100}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
