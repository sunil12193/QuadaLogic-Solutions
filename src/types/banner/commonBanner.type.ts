export interface BreadcrumbItem {
  label: string;
  href?: string;
}
export interface Hero {
    badge: string;
    heading: string;
    description: string;
    image: string;
}


export interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
}