import axios, { AxiosRequestConfig } from "axios";
import ResponseData from "../interfaces/IResponse";
import { ApplicationUrl } from "../statics/StaticData";

type QueryParams = Record<string, string | number | boolean | number[]>;

export const api = axios.create({
  baseURL: ApplicationUrl.LOCAL,
  headers: {
    "Access-Control-Allow-Origins": "*",
    "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    "Content-Type": "application/json",
  },
});

const apiFormData = axios.create({
  baseURL: ApplicationUrl.LOCAL,
  headers: {
    "Access-Control-Allow-Origins": "*",
    "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    "Content-Type": "multipart/form-data",
  },
});

class Api<TRequest> {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
    this.setToken();
  }

  getToken = (): string | null => {
    return localStorage.getItem("token");
  };

  setToken = (): void => {
    const token = this.getToken();
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      apiFormData.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  };

  removeToken = (): void => {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    delete apiFormData.defaults.headers.common["Authorization"];
  };

  getAll = (isActive?: boolean, companyId?: number): Promise<ResponseData> => {
    const queryParams = new URLSearchParams();

    if (isActive !== undefined) {
      queryParams.set("isActive", isActive.toString());
    }

    if (companyId !== undefined) {
      queryParams.set("companyId", companyId.toString());
    }

    // Construct the URL based on the presence of query parameters
    const queryString = queryParams.toString();
    const url = queryString ? `${this.endpoint}?${queryString}` : this.endpoint;

    return api.get<ResponseData>(url).then((res) => res.data);
  };

  get = (params?: QueryParams): Promise<ResponseData> => {
    return api
      .get<ResponseData>(this.endpoint, { params })
      .then((res) => res.data);
  };

  post = (data: TRequest): Promise<ResponseData> => {
    return api.post<ResponseData>(this.endpoint, data).then((res) => res.data);
  };
  postWithBodyAndParams = (
    text: string,
    companyId: number,
    userId: number,
  ): Promise<ResponseData> => {
    const queryParams = new URLSearchParams();
    queryParams.set("companyId", companyId.toString());
    queryParams.set("userId", userId.toString());

    const queryString = queryParams.toString();

    const config: AxiosRequestConfig = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    return api
      .post<ResponseData>(`${this.endpoint}?${queryString}`, { text }, config)
      .then((res) => res.data);
  };

  postMultiForm = (
    data: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<ResponseData> => {
    return apiFormData
      .post<ResponseData>(this.endpoint, data, config)
      .then((res) => res.data);
  };

  postQuery = (): Promise<ResponseData> => {
    return api.post<ResponseData>(this.endpoint).then((res) => res.data);
  };

  update = (id: number | null, data: TRequest): Promise<ResponseData> => {
    // Construct the URL based on whether id is provided or not
    const url = id ? `${this.endpoint}/${id}` : this.endpoint;

    return api.put<ResponseData>(url, data).then((res) => res.data);
  };

  updateMultiForm = (
    id: number | null,
    data: TRequest,
  ): Promise<ResponseData> => {
    const url = id ? `${this.endpoint}/${id}` : this.endpoint;

    return apiFormData.put<ResponseData>(url, data).then((res) => res.data);
  };

  restore = (id: number): Promise<ResponseData> => {
    return api
      .post<ResponseData>(`${this.endpoint}/${id}`)
      .then((res) => res.data);
  };
  delete = (id: number): Promise<ResponseData> => {
    return api
      .delete<ResponseData>(`${this.endpoint}/${id}`)
      .then((res) => res.data);
  };

  //clientPortal
  getClientPortalAll = (
    jobStatusId?: number,
    clientId?: number,
  ): Promise<ResponseData> => {
    const queryParams = new URLSearchParams();
    if (clientId !== undefined) {
      queryParams.set("clientId", clientId.toString());
    }
    if (jobStatusId !== undefined) {
      queryParams.set("jobStatusId", jobStatusId.toString());
    }

    const queryString = queryParams.toString();

    return api
      .get<ResponseData>(`${this.endpoint}?${queryString}`)
      .then((res) => res.data);
  };
}

export default Api;
