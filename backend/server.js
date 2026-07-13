import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

const requirements = {
  features: [
    "Online Guide & Training Center",
    "Tourist Place Information",
    "Government Tourism Offers",
    "Student Tourism Packages",
    "Sports Tourism",
    "Interactive Animations for Training",
    "European Games & Culture Awareness",
    "Temple & Religious History",
    "Culture & Heritage Information",
    "Travel Connectivity Details",
    "Global Presentation/Promotion",
    "Famous Local Food Guide",
    "Trust & Awareness Building",
    "Banking Partner Package Offers",
    "Tour Package Booking & Management",
  ],
  priorities: [
    "Application and Web Designing",
    "YouTube Channel for Yoga Classes & Guide Training",
    "Bharat Bharti Membership",
    "Convert Bharat Bharti Members to Paryatan Bharti Members",
    "Tie-up with Gram Devta Temples & Dharamshalas",
    "Banking Group Integration",
    "Yoga Center Integration",
    "Resort & Hotel Partnerships",
    "Temple Donation through Bharat Bharti Members",
  ],
  operations: [
    "Bharati Domain Name Registration",
    "Create 20 Official PBT Email IDs",
    "Check & Purchase Domain Name ASAP",
  ],
};

const routes = [
  "/about",
  "/admin",
  "/admin/analytics",
  "/admin/banking",
  "/admin/blogs",
  "/admin/bookings",
  "/admin/destinations",
  "/admin/food",
  "/admin/gallery",
  "/admin/heritage",
  "/admin/notifications",
  "/admin/packages",
  "/admin/reports",
  "/admin/reviews",
  "/admin/schemes",
  "/admin/settings",
  "/admin/sports",
  "/admin/students",
  "/admin/temples",
  "/admin/training",
  "/admin/users",
  "/ai-planner",
  "/ai-planner/itinerary",
  "/ai-planner/preferences",
  "/ai-planner/processing",
  "/blogs",
  "/booking",
  "/bookings",
  "/contact",
  "/design-system",
  "/destinations",
  "/faq",
  "/notifications",
  "/packages",
  "/profile",
  "/reviews/new",
  "/search",
  "/wishlist",
];

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "paryatanbharati-backend" });
});

app.get("/api/requirements", (_req, res) => {
  res.json(requirements);
});

app.get("/api/routes", (_req, res) => {
  res.json({
    count: routes.length,
    routes: routes.map((path) => ({
      path,
      api: `/api/pages${path === "/" ? "/home" : path}`,
      status: "ready",
    })),
  });
});

app.get("/api/pages/*path", (req, res) => {
  const path = `/${(req.params.path ?? []).join("/")}`.replace(/\/+$/, "") || "/";
  res.json({
    path,
    title: path
      .split("/")
      .filter(Boolean)
      .map((part) => part.replace(/-/g, " "))
      .join(" / ") || "Home",
    requirements,
  });
});

app.listen(port, () => {
  console.log(`Backend listening on http://127.0.0.1:${port}`);
});
