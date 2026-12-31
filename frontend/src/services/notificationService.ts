import { INotification } from "../interfaces/INotification";
import ResponseData from "../interfaces/IResponse";
import { api } from "./api-fetch";

const _api = api;

const setToken = (): void => {
  const token = localStorage.getItem("token");
  if (token) {
    _api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
};

export const getAllNotifications = async ({ queryKey }: any) => {
  const [, { tenantId, seen }] = queryKey;
  setToken();
  const response = await _api.get<ResponseData>(
    `/Notification/GetAllWithSeen?tenantId=${tenantId}&seen=${seen}`,
  );
  return response.data.data;
};

export const markNotificationsAsRead = async (notificationIds: number[]) => {
  setToken();
  const response = await _api.put(
    `/Notification/MarkAsRead`,
    JSON.stringify(notificationIds),
  );
  return response;
};

export const deleteNotifications = async (notificationIds: number[]) => {
  setToken();
  const response = await _api.put(
    `/Notification/DeleteBulk`,
    JSON.stringify(notificationIds),
  );
  return response;
};

export const createNotification = async (notificationData: INotification) => {
  setToken();
  const newNotification = await _api.post(
    "/Notification",
    JSON.stringify(notificationData),
  );
  return newNotification.data;
};
