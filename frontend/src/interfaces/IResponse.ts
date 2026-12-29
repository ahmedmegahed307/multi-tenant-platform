export default interface IResponseData {
  code: any;
  status: any;
  message: any;
  data: any;
}
export interface IPagedData<TEntity> {
  count: number; // total records in the database
  page: number; // current page index
  size: number; // size of current page
  listItems: TEntity[]; // list of current items
  nextPage: boolean;
  prevPage: boolean;
}
