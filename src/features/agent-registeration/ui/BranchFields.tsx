import { useState, type ReactElement, type ChangeEvent } from "react";
import type { Control } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { AgentFormValues } from "../schema";

interface BranchOption {
  label: string;
  value: string;
}

interface BranchFieldProps {
  control: Control<AgentFormValues>;
  branches: BranchOption[];
  branchSearch: string;
  setBranchSearch: (value: string) => void;
  selectedProvince: string;
  selectedCity: string;
}

export function BranchField(
  props: BranchFieldProps,
): ReactElement {
  const {
    control,
    branches,
    branchSearch,
    setBranchSearch,
    selectedProvince,
    selectedCity,
  } = props;

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const value: string = event.target.value;
    setBranchSearch(value);
    setIsOpen(value.length >= 2);
  };

  return (
    <FormField
      control={control}
      name="insurance_branch"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <div className="space-y-2">
              <Input
                id="branch-search"
                placeholder="شعبه بیمه"
                value={branchSearch}
                onChange={handleChange}
                disabled={!selectedProvince || !selectedCity}
              />
              {isOpen && branches.length > 0 ? (
                <div className="max-h-40 overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-sm">
                  {branches.map((branch) => (
                    <button
                      key={branch.value}
                      type="button"
                      className="flex w-full items-center px-3 py-2 text-sm text-right hover:bg-accent hover:text-accent-foreground"
                      onClick={() => {
                        field.onChange(branch.value);
                        setBranchSearch(branch.label);
                        setIsOpen(false);
                      }}
                    >
                      {branch.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}