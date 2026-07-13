import { Link, Route as RouterRoute, Routes } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getBackendRoutes } from "./lib/api";
import { Route as HomeRoute } from "./routes";
import { Route as AboutRoute } from "./routes/about";
import { Route as AdminRoute } from "./routes/admin";
import { Route as AdminIndexRoute } from "./routes/admin.index";
import { Route as AdminAnalyticsRoute } from "./routes/admin.analytics";
import { Route as AdminBankingRoute } from "./routes/admin.banking";
import { Route as AdminBlogsRoute } from "./routes/admin.blogs";
import { Route as AdminBookingsRoute } from "./routes/admin.bookings";
import { Route as AdminDestinationsRoute } from "./routes/admin.destinations";
import { Route as AdminFoodRoute } from "./routes/admin.food";
import { Route as AdminGalleryRoute } from "./routes/admin.gallery";
import { Route as AdminHeritageRoute } from "./routes/admin.heritage";
import { Route as AdminNotificationsRoute } from "./routes/admin.notifications";
import { Route as AdminPackagesRoute } from "./routes/admin.packages";
import { Route as AdminReportsRoute } from "./routes/admin.reports";
import { Route as AdminReviewsRoute } from "./routes/admin.reviews";
import { Route as AdminSchemesRoute } from "./routes/admin.schemes";
import { Route as AdminSettingsRoute } from "./routes/admin.settings";
import { Route as AdminSportsRoute } from "./routes/admin.sports";
import { Route as AdminStudentsRoute } from "./routes/admin.students";
import { Route as AdminTemplesRoute } from "./routes/admin.temples";
import { Route as AdminTrainingRoute } from "./routes/admin.training";
import { Route as AdminUsersRoute } from "./routes/admin.users";
import { Route as AiPlannerRoute } from "./routes/ai-planner";
import { Route as AiPlannerItineraryRoute } from "./routes/ai-planner.itinerary";
import { Route as AiPlannerPreferencesRoute } from "./routes/ai-planner.preferences";
import { Route as AiPlannerProcessingRoute } from "./routes/ai-planner.processing";
import { Route as BlogsRoute } from "./routes/blogs";
import { Route as BlogDetailsRoute } from "./routes/blogs.$slug";
import { Route as BookingRoute } from "./routes/booking";
import { Route as BookingsRoute } from "./routes/bookings";
import { Route as CancelRoute } from "./routes/cancel.$id";
import { Route as ContactRoute } from "./routes/contact";
import { Route as DesignSystemRoute } from "./routes/design-system";
import { Route as DestinationDetailsRoute } from "./routes/destinations.$slug";
import { Route as DestinationsRoute } from "./routes/destinations";
import { Route as FaqRoute } from "./routes/faq";
import { Route as NotificationsRoute } from "./routes/notifications";
import { Route as PackageDetailsRoute } from "./routes/packages.$slug";
import { Route as PackagesRoute } from "./routes/packages";
import { Route as ProfileRoute } from "./routes/profile";
import { Route as NewReviewRoute } from "./routes/reviews.new";
import { Route as SearchRoute } from "./routes/search";
import { Route as TripDetailsRoute } from "./routes/trips.$id";
import { Route as WishlistRoute } from "./routes/wishlist";

const Home = HomeRoute.component;
const About = AboutRoute.component;
const Admin = AdminRoute.component;
const AdminIndex = AdminIndexRoute.component;
const AdminAnalytics = AdminAnalyticsRoute.component;
const AdminBanking = AdminBankingRoute.component;
const AdminBlogs = AdminBlogsRoute.component;
const AdminBookings = AdminBookingsRoute.component;
const AdminDestinations = AdminDestinationsRoute.component;
const AdminFood = AdminFoodRoute.component;
const AdminGallery = AdminGalleryRoute.component;
const AdminHeritage = AdminHeritageRoute.component;
const AdminNotifications = AdminNotificationsRoute.component;
const AdminPackages = AdminPackagesRoute.component;
const AdminReports = AdminReportsRoute.component;
const AdminReviews = AdminReviewsRoute.component;
const AdminSchemes = AdminSchemesRoute.component;
const AdminSettings = AdminSettingsRoute.component;
const AdminSports = AdminSportsRoute.component;
const AdminStudents = AdminStudentsRoute.component;
const AdminTemples = AdminTemplesRoute.component;
const AdminTraining = AdminTrainingRoute.component;
const AdminUsers = AdminUsersRoute.component;
const AiPlanner = AiPlannerRoute.component;
const AiPlannerItinerary = AiPlannerItineraryRoute.component;
const AiPlannerPreferences = AiPlannerPreferencesRoute.component;
const AiPlannerProcessing = AiPlannerProcessingRoute.component;
const Blogs = BlogsRoute.component;
const BlogDetails = BlogDetailsRoute.component;
const Booking = BookingRoute.component;
const Bookings = BookingsRoute.component;
const Cancel = CancelRoute.component;
const Contact = ContactRoute.component;
const DesignSystem = DesignSystemRoute.component;
const DestinationDetails = DestinationDetailsRoute.component;
const Destinations = DestinationsRoute.component;
const Faq = FaqRoute.component;
const Notifications = NotificationsRoute.component;
const PackageDetails = PackageDetailsRoute.component;
const Packages = PackagesRoute.component;
const Profile = ProfileRoute.component;
const NewReview = NewReviewRoute.component;
const Search = SearchRoute.component;
const TripDetails = TripDetailsRoute.component;
const Wishlist = WishlistRoute.component;

export default function App() {
  useQuery({
    queryKey: ["backend-routes"],
    queryFn: getBackendRoutes,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <Routes>
      <RouterRoute path="/" element={<Home />} />
      <RouterRoute path="/about" element={<About />} />
      <RouterRoute path="/admin" element={<Admin />}>
        <RouterRoute index element={<AdminIndex />} />
        <RouterRoute path="analytics" element={<AdminAnalytics />} />
        <RouterRoute path="banking" element={<AdminBanking />} />
        <RouterRoute path="blogs" element={<AdminBlogs />} />
        <RouterRoute path="bookings" element={<AdminBookings />} />
        <RouterRoute path="destinations" element={<AdminDestinations />} />
        <RouterRoute path="food" element={<AdminFood />} />
        <RouterRoute path="gallery" element={<AdminGallery />} />
        <RouterRoute path="heritage" element={<AdminHeritage />} />
        <RouterRoute path="notifications" element={<AdminNotifications />} />
        <RouterRoute path="packages" element={<AdminPackages />} />
        <RouterRoute path="reports" element={<AdminReports />} />
        <RouterRoute path="reviews" element={<AdminReviews />} />
        <RouterRoute path="schemes" element={<AdminSchemes />} />
        <RouterRoute path="settings" element={<AdminSettings />} />
        <RouterRoute path="sports" element={<AdminSports />} />
        <RouterRoute path="students" element={<AdminStudents />} />
        <RouterRoute path="temples" element={<AdminTemples />} />
        <RouterRoute path="training" element={<AdminTraining />} />
        <RouterRoute path="users" element={<AdminUsers />} />
      </RouterRoute>
      <RouterRoute path="/ai-planner" element={<AiPlanner />} />
      <RouterRoute path="/ai-planner/itinerary" element={<AiPlannerItinerary />} />
      <RouterRoute path="/ai-planner/preferences" element={<AiPlannerPreferences />} />
      <RouterRoute path="/ai-planner/processing" element={<AiPlannerProcessing />} />
      <RouterRoute path="/blogs" element={<Blogs />} />
      <RouterRoute path="/blogs/:slug" element={<BlogDetails />} />
      <RouterRoute path="/booking" element={<Booking />} />
      <RouterRoute path="/bookings" element={<Bookings />} />
      <RouterRoute path="/cancel/:id" element={<Cancel />} />
      <RouterRoute path="/contact" element={<Contact />} />
      <RouterRoute path="/design-system" element={<DesignSystem />} />
      <RouterRoute path="/destinations" element={<Destinations />} />
      <RouterRoute path="/destinations/:slug" element={<DestinationDetails />} />
      <RouterRoute path="/faq" element={<Faq />} />
      <RouterRoute path="/notifications" element={<Notifications />} />
      <RouterRoute path="/packages" element={<Packages />} />
      <RouterRoute path="/packages/:slug" element={<PackageDetails />} />
      <RouterRoute path="/profile" element={<Profile />} />
      <RouterRoute path="/reviews/new" element={<NewReview />} />
      <RouterRoute path="/search" element={<Search />} />
      <RouterRoute path="/trips/:id" element={<TripDetails />} />
      <RouterRoute path="/wishlist" element={<Wishlist />} />
      <RouterRoute path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
