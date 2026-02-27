import axios from "axios";
import type {
  AgentSignupPayload,
  BranchesResponse,
  CityItem,
  ProvinceItem,
} from "./types.ts";

const API_BASE_URL: string = "https://stage-api.sanaap.co";

export async function checkAgentCode(agentCode: string): Promise<unknown> {
  const response = await axios.post(
    `${API_BASE_URL}/api/v2/app/DEY/agent/verification/signup/check_agency_code/`,
    { agent_code: agentCode },
  );
  return response.data;
}

export async function fetchProvinces(): Promise<ProvinceItem[]> {
  const response = await axios.get<ProvinceItem[]>(
    `${API_BASE_URL}/base/provinces_wop/`,
  );
  return response.data;
}

export async function fetchCities(
  provinceId: string,
): Promise<CityItem[]> {
  const response = await axios.get<CityItem[]>(
    `${API_BASE_URL}/base/counties_wop/`,
    {
      params: { province: provinceId },
    },
  );
  return response.data;
}

export async function fetchBranches(
  provinceId: string,
  query: string,
): Promise<BranchesResponse> {
  const response = await axios.get<BranchesResponse>(
    `${API_BASE_URL}/api/v2/app/selection_item/insurance_branch/wop_list/`,
    {
      params: {
        name: query,
        insurance: "DEY",
        province: provinceId,
      },
    },
  );
  return response.data;
}

export async function submitAgentSignup(
  payload: AgentSignupPayload,
): Promise<string | undefined> {
  const response = await axios.post<{
    access?: string;
  }>(
    `${API_BASE_URL}/api/v2/app/DEY/agent/verification/signup/`,
    payload,
  );

  return response.data.access;
}

