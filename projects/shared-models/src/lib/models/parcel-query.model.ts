
import type {
  Parcel,
  ParcelStatus
} from './parcel.model';

import type {
  PaginatedResponse
} from './pagination.model';

export type ParcelSortField =
  | 'id'
  | 'destination'
  | 'location'
  | 'status';

export type SortOrder = 'asc' | 'desc';

export interface ParcelQuery {

  facilityId: string;

  search: string;

  status: ParcelStatus | '';

  page: number;

  pageSize: number;

  sortBy: ParcelSortField;

  sortOrder: SortOrder;

}

export interface ParcelStatistics {

  total: number;

  inTransit: number;

  delayed: number;

  dispatched: number;

  processing: number;

  delivered: number;

}

export interface ParcelResponse
  extends PaginatedResponse<Parcel> {

  statistics: ParcelStatistics;

}
