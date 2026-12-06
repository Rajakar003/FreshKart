Development Prompt: Product Listing Page with Advanced Filters

Develop a modern, responsive Product Listing Page (PLP) with advanced filtering, sorting, and product discovery functionality based on the existing project.

1. First Understand the Existing Project

Before writing any code:

Analyze the existing project structure, framework, and architecture.
Identify the existing UI components, design system, styling conventions, and reusable components.
Review existing product models, APIs, mock data, and state management.
Understand the current routing and navigation structure.
Reuse existing components, libraries, utilities, and patterns wherever possible.
Maintain the existing project's visual identity and coding standards.
Do not unnecessarily modify existing pages or break existing functionality.
2. Product Listing Page Layout

Create a professional e-commerce product listing page with the following sections:

A. Page Header
Breadcrumb navigation.
Dynamic category title.
Category description (if available).
Total number of products.
Optional category banner or promotional section.
B. Filter Sidebar

Create a responsive filter sidebar with collapsible filter groups.

Include the following filters wherever supported by the existing product data:

Category
Parent and subcategories.
Multi-select checkboxes.
Price Range
Minimum and maximum price inputs.
Range slider.
Apply and reset options.
Brand
Multi-select checkboxes.
Search brands functionality.
Rating
5-star rating options.
Filter by minimum rating.
Availability
In stock.
Out of stock.
Discount
Discount percentage ranges.
Product Attributes
Dynamically generated based on category.
Examples: Size, Color, Material, Weight, etc.
Other Filters
Include relevant filters based on the existing product schema.
C. Product Listing Toolbar

Include:

Total product count.
Sort by dropdown:
Relevance
Popularity
Price: Low to High
Price: High to Low
Newest First
Highest Rated
Grid/List view toggle.
Mobile filter button.
Clear All Filters option.
D. Product Cards

Each product card should display:

Product image.
Product name.
Brand name.
Current price.
Original price (if discounted).
Discount percentage badge.
Star rating and review count.
Availability status.
Relevant product attributes.
Wishlist icon.
Quick View option.
Add to Cart button.

Ensure consistent card dimensions, image ratios, spacing, and typography.

3. Filtering Functionality

Implement fully functional filters rather than static UI.

Requirements:

Support multiple simultaneous filters.
Update the product list immediately when filters change.
Combine filters using appropriate AND/OR logic.
Update the product count dynamically.
Display selected filters as removable chips above the product grid.
Allow individual filter removal.
Provide a Clear All option.
Update available filter options dynamically where appropriate.
Prevent duplicate or conflicting filter selections.
Preserve filter selections when navigating between product pages where practical.
4. Sorting and Pagination

Implement:

Functional sorting.
Pagination or Load More functionality based on existing project conventions.
Configurable products per page.
Preserve applied filters and sorting when changing pages.
Display an appropriate empty state when no products match the selected criteria.
5. Responsive Design

Desktop:

Left-side filter sidebar.
Main product grid on the right.
Four or more product columns depending on available space.

Tablet:

Compact filter sidebar or filter drawer.
Responsive product grid.

Mobile:

Filters accessible through a bottom sheet or slide-in drawer.
Sort and filter controls easily accessible.
Two-column product grid where appropriate.
Touch-friendly controls.
Sticky filter/sort toolbar if suitable.
6. UI/UX Requirements
Follow the existing project's design system.
Create a clean, modern, premium e-commerce experience.
Use consistent spacing, typography, colors, and borders.
Include skeleton loaders while products load.
Include empty states and error states.
Add subtle hover and transition effects.
Ensure accessible labels and keyboard navigation.
Avoid unnecessary animations and visual clutter.
7. Technical Requirements
Use the existing framework and technology stack.
Reuse existing API integrations and product data.
Avoid hardcoded product information when real data or APIs are available.
Keep filtering, sorting, and pagination logic reusable.
Use appropriate state management based on the existing architecture.
Keep components modular and maintainable.
Avoid unnecessary dependencies.
Ensure performance with large product collections.
Use URL query parameters for filters, sorting, and pagination if appropriate.
8. Suggested Component Structure

Create reusable components following the existing project architecture:

ProductListingPage
ProductListingHeader
ProductFilterSidebar
FilterAccordion
PriceRangeFilter
CategoryFilter
BrandFilter
RatingFilter
SelectedFilterChips
ProductToolbar
ProductGrid
ProductList
ProductCard
ProductSortDropdown
ProductPagination
MobileFilterDrawer
EmptyProductState
ProductSkeleton

Adapt this structure to the existing project rather than forcing a new architecture.

9. Expected Deliverables
Fully functional Product Listing Page.
Working multi-select filters.
Dynamic product count.
Sorting functionality.
Selected filter chips.
Clear All Filters functionality.
Responsive mobile filter drawer.
Grid/List view functionality.
Pagination or Load More.
Loading, error, and empty states.
10. Important Implementation Instructions
Start by analyzing the current project.
Explain the existing architecture briefly before implementation.
Identify the files that need modification or creation.
Implement the complete feature using existing conventions.
Do not replace the existing tech stack.
Do not create a separate demo application.
Do not introduce unnecessary changes to unrelated modules.
Ensure all buttons, filters, dropdowns, and interactions actually work.
Run the available linting, type checking, and build commands.
Fix any errors introduced by the implementation.

Final Goal: Deliver a production-ready, visually polished, responsive e-commerce Product Listing Page that integrates seamlessly into the current project.