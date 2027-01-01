export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/careers', label: 'Careers', pageFile: 'CareersPage' },
  { path: '/blog', label: 'Blog', pageFile: 'BlogPage' },
  { path: '/privacy-policy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
  { path: '/terms-of-service', label: 'Terms of Service', pageFile: 'TermsOfServicePage' },
];
