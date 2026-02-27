import { z } from "zod"

export const agentFormSchema = z
  .object({
    agent_code: z.string().min(1, "کد نمایندگی الزامی است"),
    first_name: z.string().min(1, "نام الزامی است"),
    last_name: z.string().min(1, "نام خانوادگی الزامی است"),
    phone_number: z.string().min(1, "شماره موبایل الزامی است"),
    phone: z.string().min(1, "تلفن ثابت الزامی است"),
    province: z.string().min(1, "استان الزامی است"),
    city: z.string().min(1, "شهر الزامی است"),
    city_code: z.string().min(1, "کد شهر الزامی است"),
    insurance_branch: z.string().min(1, "شعبه بیمه الزامی است"),
    address: z
      .string()
      .min(1, "آدرس الزامی است")
      .max(100, "حداکثر ۱۰۰ کاراکتر مجاز است"),
    agency_type: z.enum(["real", "legal"]),
    name: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.agency_type === "legal") {
        return !!data.name
      }
      return true
    },
    {
      message: "نام نمایندگی الزامی است",
      path: ["name"],
    }
  )

export type AgentFormValues = z.infer<typeof agentFormSchema>