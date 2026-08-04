export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
}