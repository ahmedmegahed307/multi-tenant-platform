import { IContactUsMessage } from "../interfaces/IContactUsMessage";
import Api from "./api-fetch";

const ContactUsApi = new Api<any>("/Marketing/ContactUsMessage");

export const createContactUsMessage = async(contactUsMessage: IContactUsMessage) => {
    const newContactUsMessage = await ContactUsApi.post(contactUsMessage);
    return newContactUsMessage;
}