import { IContact } from "../interfaces/IContact";
import ResponseData from "../interfaces/IResponse";
import useAuthStore from "../store/AuthStore";
import Api from "./api-fetch";

const contactApi = new Api<any>("/Contact");

export const getAllContacts = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const contacts = await contactApi.getAll(isActive, companyId);
  return contacts.data;
};

export const getAllContactsByClientId = async (
  clientId: number,
): Promise<IContact[]> => {
  const { user } = useAuthStore();
  const queryParams = {
    clientId: clientId,
    companyId: user.companyId,
  };
  const contactsApi = new Api<any>("/Contact/GetAllByClientId");
  const contacts = await contactsApi.get(queryParams);
  return contacts.data;
};

export const createContact = async (contactData: IContact) => {
  const newContact = await contactApi.post(contactData);
  return newContact;
};

export const updateContact = async (contactId: number, updatedData: any) => {
  const updatedContact = await contactApi.update(contactId, updatedData);
  return updatedContact;
};

export const deleteContact = async (
  contactId: number,
): Promise<ResponseData> => {
  const responseData = await contactApi.delete(contactId);
  return responseData;
};
