export const AppStrings = {
  brand: {
    name: 'GetMyServ',
    tagline: 'UAE Services Marketplace',
    headerCta: 'Request a Quote',
    headerNavBrowse: 'Browse Requests',
    headerNavSubmit: 'New Request',
  },
  page: {
    eyebrow: 'Request a Quote',
    title: 'Trusted service quotes across the UAE',
    subtitle:
      'Submit your service requirements with a target AED budget and review incoming quote activity by category.',
    steps: [
      'Describe your requirement',
      'Set your AED budget',
      'Compare provider quotes',
    ],
    heroImageAlt:
      'Sunlit contemporary UAE residence featuring clean architectural design and emerald-teal accents',
    heroCaptionTitle: 'Quality Service Requests',
    heroCaptionSubtitle: 'Dubai · Abu Dhabi · Sharjah · Ajman',
    formTitle: 'Submit a Quote Request',
    formSubtitle:
      'Provide the key details to begin receiving quotes from qualified service providers.',
    listTitle: 'Open Quote Requests',
    footerText:
      'GetMyServ — Connect with trusted home and business service providers across the United Arab Emirates.',
    footerCopyright: '© 2026 GetMyServ. All rights reserved.',
  },
  filters: {
    allCategories: 'All',
    searchPlaceholder: 'Search by title, category, or city…',
    searchLabel: 'Search quote requests',
    clearSearch: 'Clear search',
    resetFilter: 'Show all categories',
    categoryGroupLabel: 'Filter requests by category',
  },
  form: {
    titleLabel: 'Request title',
    titlePlaceholder: 'e.g. Deep move-in cleaning for 2BR apartment',
    titleHint: 'Summarize the scope clearly for accurate estimates.',
    categoryLabel: 'Service category',
    categoryPlaceholder: 'Select a category',
    budgetLabel: 'Estimated budget (AED)',
    budgetPlaceholder: 'e.g. 1500',
    budgetPrefix: 'AED',
    budgetHint: 'Target budget in United Arab Emirates Dirhams.',
    cityLabel: 'Location (Emirate)',
    cityPlaceholder: 'Select a UAE city',
    submitLabel: 'Submit Quote Request',
    submittingLabel: 'Submitting request…',
  },
  validation: {
    titleRequired: 'Please enter a request title.',
    titleMin: 'Title must be at least 5 characters.',
    titleMax: 'Title cannot exceed 120 characters.',
    categoryRequired: 'Please select a service category.',
    budgetRequired: 'Please enter an estimated budget.',
    budgetInvalid: 'Enter a valid AED amount with up to 2 decimal places.',
    budgetPositive: 'Budget must be greater than 0 AED.',
    budgetMax: 'Budget cannot exceed 10,000,000 AED.',
    cityRequired: 'Please select a UAE city.',
  },
  feedback: {
    loadingRequests: 'Loading quote requests…',
    createSuccessTitle: 'Quote Request Submitted',
    createSuccessMessage:
      'Your request has been saved and is now listed under Open Quote Requests.',
    createSuccessToast: 'Quote request submitted successfully.',
    createErrorTitle: 'Submission Failed',
    createErrorFallback:
      'Something went wrong while saving your request. Please review your details and try again.',
    loadErrorTitle: 'Unable to Load Requests',
    loadErrorFallback:
      'We could not retrieve quote requests right now. Please try again.',
    emptyTitle: 'No requests in this category yet',
    emptyDescription:
      'Select another category or submit the first quote request using the form.',
    searchEmptyTitle: 'No matching requests found',
    searchEmptyDescription:
      'Try adjusting your search keywords or clearing your active filter.',
    offlineTitle: 'Connection Offline',
    offlineMessage:
      'Check your internet connection and retry to sync the latest quote requests.',
    retryLabel: 'Retry',
    dismissLabel: 'Done',
    closeLabel: 'Close',
    networkError:
      'Unable to reach the server. Please verify your connection and try again.',
  },
  cards: {
    budgetLabel: 'Estimated Budget',
    quotesZero: 'No quotes yet',
    quotesSingular: '1 quote',
    quotesPlural: (count: number) => `${count} quotes`,
    showingSingle: 'Showing 1 request',
    showingPlural: (count: number) => `Showing ${count} requests`,
  },
} as const;
