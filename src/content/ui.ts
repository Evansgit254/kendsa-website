// Interface labels that are the same on any site: they describe what a control
// does and say nothing about the client. Later phases add to this list as they
// build the parts that need them.
export const ui = {
  skipToContent: "Skip to main content",
  menu: "Menu",
  closeMenu: "Close menu",
  search: "Search",
  searchLabel: "Search this site",
  switchToDark: "Switch to dark mode",
  switchToLight: "Switch to light mode",
  breadcrumb: "Breadcrumb",
  pagination: "Pagination",
  previous: "Previous",
  next: "Next",
  backToTop: "Back to top",
  opensInNewTab: "opens in a new tab",
  latest: "Latest",
  readNotice: "Read notice",
  viewAllNotices: "View all notices",
  downloadAttachment: "Download attachment",
  noNotices: "There are no notices yet.",
  noDownloads: "There are no documents yet.",
} as const;
