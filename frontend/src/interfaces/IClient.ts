import { IEntityBase } from "./IEntityBase";
import { IAsset } from "./IAsset";
import { IContact } from "./IContact";

export interface IClient extends IEntityBase {
  name?: string;
  code?: string;
  primaryContactEmail?: string;
  primaryContactPhone?: string;
  primaryFinancialName?: string;
  primaryFinancialEmail?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  parentClientId?: number;
  parentClient?: IClient;
  childClients?: IClient[];
  postCode?: string;
  latitude?: number;
  longitude?: number;
  currency?: string;
  vatRate?: string;
  vatNumber?: string;
  vatValue?: string;
  fax?: string;
  logoUrl?: string;
  email?: string;
  phone?: string;
  companyId?: number;
  siteType?: string;
  contacts?: IContact[];
  assets?: IAsset[];
}
