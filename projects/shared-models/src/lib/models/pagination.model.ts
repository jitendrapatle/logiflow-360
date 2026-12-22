export interface PaginatedResponse<T> {

  items: T[];

  totalRecords: number;

  totalPages: number;

  page: number;

  pageSize: number;

}

// Why use generics?
// We can reuse this model for future Equipment, Alerts and User Management modules.

// PaginatedResponse<Parcel>
// PaginatedResponse<Equipment>
// This is a practical enterprise-level example of TypeScript generics.
