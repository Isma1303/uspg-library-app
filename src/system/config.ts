import type { IConfiguration } from "./shared/interface/config.interface";

export const configuration: IConfiguration = {
  apiURL: import.meta.env.VITE_API_URL,
};
