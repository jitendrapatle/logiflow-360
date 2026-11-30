export type ParcelStatus =
  | 'PROCESSING'
  | 'IN_TRANSIT'
  | 'DELAYED'
  | 'DISPATCHED'
  | 'DELIVERED';

export interface Parcel {

  id: string;
  facilityId: string;
  destination: string;
  location: string;
  status: ParcelStatus;

}