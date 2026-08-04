export interface SubMenuItem {
  id: number;
  title: string;
  href: string;
}

export interface NavItem {
  id: number;
  title: string;
  href?: string;
  hasMegaMenu?: boolean;
  children?: SubMenuItem[];
}