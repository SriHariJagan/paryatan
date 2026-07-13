import cors from "cors";
import express from "express";
import "dotenv/config";
import {
  getAdminCollection,
  getBlogBySlug,
  getBlogs,
  getDestinationBySlug,
  getDestinations,
  getPackageBySlug,
  getPackages,
} from "./repositories.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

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

function handleError(res, error) {
  console.error(error);
  res.status(500).json({
    message: "Database request failed",
    detail: error.message,
  });
}

app.get("/api/packages", async (_req, res) => {
  try {
    res.json(await getPackages());
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/packages/:slug", async (req, res) => {
  try {
    const item = await getPackageBySlug(req.params.slug);
    if (!item) return res.status(404).json({ message: "Package not found" });
    res.json(item);
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/destinations", async (_req, res) => {
  try {
    res.json(await getDestinations());
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/destinations/:slug", async (req, res) => {
  try {
    const item = await getDestinationBySlug(req.params.slug);
    if (!item) return res.status(404).json({ message: "Destination not found" });
    res.json(item);
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/blogs", async (_req, res) => {
  try {
    res.json(await getBlogs());
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/blogs/:slug", async (req, res) => {
  try {
    const item = await getBlogBySlug(req.params.slug);
    if (!item) return res.status(404).json({ message: "Blog not found" });
    res.json(item);
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/admin/:collection", async (req, res) => {
  try {
    const collection = await getAdminCollection(req.params.collection);
    if (!collection) return res.status(404).json({ message: "Collection not found" });
    res.json(collection);
  } catch (error) {
    handleError(res, error);
  }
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
  });
});

app.listen(port, () => {
  console.log(`Backend listening on http://127.0.0.1:${port}`);
});
