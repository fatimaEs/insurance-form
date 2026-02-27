import {
  useEffect,
  useRef,
  type ReactElement,
} from "react";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAgentForm } from "@/features/agent-registeration/hook/useAgentForm";
import { AgentCodeField } from "@/features/agent-registeration/ui/AgentCodeField";
import { BranchField } from "@/features/agent-registeration/ui/BranchFields";
import { PhoneFields } from "@/features/agent-registeration/ui/PhoneFields";
import { AgencyTypeField } from "@/features/agent-registeration/ui/AgencyTypeField";
import { PersonalInfoFields } from "@/features/agent-registeration/ui/PersonalInfoFields";
import { LocationFields } from "@/features/agent-registeration/ui/LocationFields";

export default function AgentRegistrationPage(): ReactElement {
  const form = useAgentForm();

  const {
    control,
    onSubmit,
    branches,
    branchSearch,
    setBranchSearch,
    provinces,
    cities,
    isProvincesLoading,
    isCitiesLoading,
    selectedProvince,
    selectedCity,
    agentCodeStatus,
    agentCodeMessage,
    selectedAgencyType,
    formState: { isSubmitting },
  } = form;

  const lastAgentCodeErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      agentCodeStatus === "invalid" &&
      agentCodeMessage &&
      agentCodeMessage !== lastAgentCodeErrorRef.current
    ) {
      toast.warning(agentCodeMessage);
      lastAgentCodeErrorRef.current = agentCodeMessage;
    }
  }, [agentCodeStatus, agentCodeMessage]);

  return (
    <div className="relative w-full mt-16 mx-8 md:mx-16 z-10 rounded-3xl shadow-card bg-white">
      <main className="px-5 pb-6 pt-5">
        <Form {...form}>
          <form onSubmit={onSubmit} className="space-y-6">
            <AgentCodeField
              control={control}
              agentCodeStatus={agentCodeStatus}
            />

            <PersonalInfoFields control={control} />

            <LocationFields
              control={control}
              provinces={provinces}
              cities={cities}
              isProvincesLoading={isProvincesLoading}
              isCitiesLoading={isCitiesLoading}
            />

            <BranchField
              control={control}
              branches={branches}
              branchSearch={branchSearch}
              setBranchSearch={setBranchSearch}
              selectedProvince={selectedProvince}
              selectedCity={selectedCity}
            />

            <PhoneFields control={control} />

            <AgencyTypeField control={control} />

            {selectedAgencyType === "legal" ? (
              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="نام نمایندگی" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "در حال ارسال..." : "ثبت نام"}
            </Button>
          </form>
        </Form>
      </main>
    </div>
  );
}