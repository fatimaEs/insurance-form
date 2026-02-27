export interface ProvinceItem {
  id: number;
  name: string;
}

export interface CityItem {
  id: number;
  name: string;
}

export interface BranchItem {
  id: number;
  name: string;
}

export interface BranchesResponse {
  status_code: number;
  message: string;
  is_success: boolean;
  error_details: unknown;
  response: BranchItem[];
}

/** پاسخ خطای API بررسی کد نمایندگی (مسیر: error_details.fa_details) */
export interface CheckAgentCodeErrorDetails {
  fa_details?: string | string[];
}

export interface AgentSignupPayload {
  address: string;
  agency_type: "real" | "legal";
  agent_code: string;
  city_code: string;
  county: string;
  first_name: string;
  insurance_branch: string;
  last_name: string;
  phone: string;
  phone_number: string;
  province: string;
  name?: string;
}

