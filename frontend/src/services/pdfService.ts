import Api from "./api-fetch";
const pdfAPI = new Api<any>("/PDF");
interface WorkDocketPDF {
  clientId: number;
  pdfFile: File;
}

export const SendWorkDocketToClient = async (workDocketData: any) => {
  const sendWorkDocketToClient = new Api<any>("/PDF/SendWorkDocketToClient");
  const pdf = await sendWorkDocketToClient.postMultiForm(workDocketData);
  return pdf;
};
export const SendServiceReportToClient = async (serviceReportData: any) => {
  const sendServiceReportToClient = new Api<any>(
    "/PDF/SendServiceReportToClient"
  );
  const pdf = await sendServiceReportToClient.postMultiForm(serviceReportData);
  return pdf;
};
