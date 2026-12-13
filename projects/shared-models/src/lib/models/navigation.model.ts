import type { Permission } from './permission.model';

export interface NavigationItem {

  label: string;

  route: string;

  permission?: Permission;

  disabled?: boolean;

}