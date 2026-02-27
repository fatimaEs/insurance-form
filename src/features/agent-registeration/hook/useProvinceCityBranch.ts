import { useEffect, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";

import { fetchBranches, fetchCities, fetchProvinces } from "../api";
import type {
  BranchesResponse,
  CityItem,
  ProvinceItem,
} from "../types";
import type { AgentFormValues } from "../schema";

export interface SelectOption {
  label: string;
  value: string;
}

export interface UseProvinceCityBranchReturn {
  provinces: SelectOption[];
  cities: SelectOption[];
  branches: SelectOption[];
  isProvincesLoading: boolean;
  isCitiesLoading: boolean;
  isBranchesLoading: boolean;
  branchSearch: string;
  setBranchSearch: (value: string) => void;
  selectedProvince: string;
  selectedCity: string;
}

export function useProvinceCityBranch(
  form: UseFormReturn<AgentFormValues>,
): UseProvinceCityBranchReturn {
  const { watch, setValue } = form;

  const selectedProvince: string = watch("province");
  const selectedCity: string = watch("city");

  const [branchSearch, setBranchSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useEffect(() => {
    const timerId: number = window.setTimeout(() => {
      setDebouncedSearch(branchSearch);
    }, 400);

    return () => window.clearTimeout(timerId);
  }, [branchSearch]);

  const provincesQuery = useQuery<ProvinceItem[]>({
    queryKey: ["provinces"],
    queryFn: fetchProvinces,
  });

  const citiesQuery = useQuery<CityItem[]>({
    queryKey: ["cities", selectedProvince],
    queryFn: async () => fetchCities(selectedProvince),
    enabled: selectedProvince !== "",
  });

  const branchesQuery = useQuery<BranchesResponse>({
    queryKey: ["branches", selectedProvince, debouncedSearch],
    queryFn: async () => fetchBranches(selectedProvince, debouncedSearch),
    enabled: selectedProvince !== "" && debouncedSearch.length >= 2,
  });

  useEffect(() => {
    setValue("city", "");
  }, [selectedProvince, setValue]);

  useEffect(() => {
    setBranchSearch("");
    setValue("insurance_branch", "");
  }, [selectedProvince, selectedCity, setValue]);

  const provinces: SelectOption[] =
    provincesQuery.data?.map((province) => ({
      label: province.name,
      value: String(province.id),
    })) ?? [];

  const cities: SelectOption[] =
    citiesQuery.data?.map((city) => ({
      label: city.name,
      value: String(city.id),
    })) ?? [];

  const branches: SelectOption[] =
    branchesQuery.data?.response?.map((branch) => ({
      label: branch.name,
      value: String(branch.id),
    })) ?? [];

  return {
    provinces,
    cities,
    branches,
    isProvincesLoading: provincesQuery.isPending,
    isCitiesLoading: citiesQuery.isPending,
    isBranchesLoading: branchesQuery.isPending,
    branchSearch,
    setBranchSearch,
    selectedProvince,
    selectedCity,
  };
}
