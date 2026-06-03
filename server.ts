import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// In-memory fallback dataset for when Supabase is not connected or as starter
let localCourses = [
  {
    id: "d9e84b7a-92bc-4cbe-b4ef-5e7e39a3f301",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Cpu",
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "f83a218d-f75d-45f8-b3bc-d1839db08c3d",
    title: "System Design & Architecture",
    progress: 42,
    icon_name: "Layers",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "a6b5c4d3-01ef-4231-89ab-76cd54eaef1a",
    title: "High-Performance CSS & Canvas",
    progress: 90,
    icon_name: "Zap",
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "b2c3d4e5-56fa-450b-871d-ea5c43d2ef99",
    title: "Next-Gen Database Schemas",
    progress: 15,
    icon_name: "Database",
    created_at: new Date().toISOString()
  }
];

// Lazy Supabase client getter
let supabaseClient: any = null;
let supabaseConfigured = false;

function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_ANON_KEY || "";
  
  if (url && key && url !== "YOUR_SUPABASE_URL" && key !== "YOUR_SUPABASE_ANON_KEY") {
    try {
      supabaseClient = createClient(url, key);
      supabaseConfigured = true;
      return supabaseClient;
    } catch (err) {
      console.error("Failed to initialize Supabase client", err);
    }
  }
  return null;
}

// API Routes
app.get("/api/config", (req, res) => {
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_ANON_KEY || "";
  const isConfigured = !!(url && key && url !== "YOUR_SUPABASE_URL" && key !== "YOUR_SUPABASE_ANON_KEY");
  
  res.json({
    configured: isConfigured,
    supabaseUrl: url ? `${url.substring(0, 15)}...` : null,
  });
});

app.get("/api/courses", async (req, res) => {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("courses")
        .select("*")
        .order("created_at", { ascending: true });
        
      if (error) {
        return res.json({
          connected: true,
          usingFallback: true,
          error: error.message,
          errorDetails: "Connected to Supabase but could not query 'courses' table. Ensure the table exists and Row Level Security permissions allow read access.",
          courses: localCourses
        });
      }
      
      // If table is empty, auto-seed with mock or return empty list
      if (!data || data.length === 0) {
        return res.json({
          connected: true,
          usingFallback: false,
          isEmpty: true,
          error: "No courses found in database.",
          errorDetails: "The 'courses' table was created but has no rows. Click 'Seed Database' in the UI to insert sample course rows.",
          courses: localCourses
        });
      }
      
      return res.json({
        connected: true,
        usingFallback: false,
        courses: data
      });
    } catch (err: any) {
      return res.json({
        connected: false,
        usingFallback: true,
        error: err.message || String(err),
        courses: localCourses
      });
    }
  } else {
    // Return mock data with nice notice
    return res.json({
      connected: false,
      usingFallback: true,
      error: "Supabase URL and Anon Key are missing or incomplete.",
      errorDetails: "To fetch live data, save your SUPABASE_URL and SUPABASE_ANON_KEY in the Secrets / Environment variable settings.",
      courses: localCourses
    });
  }
});

app.post("/api/courses/update-progress", async (req, res) => {
  const { id, progress } = req.body;
  if (typeof progress !== "number" || progress < 0 || progress > 100) {
    return res.status(400).json({ error: "Invalid progress value" });
  }
  
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("courses")
        .update({ progress })
        .eq("id", id)
        .select();
        
      if (error) {
        updateLocalCourse(id, progress);
        return res.json({
          success: false,
          error: error.message,
          synced: false,
          courses: localCourses
        });
      }
      
      return res.json({
        success: true,
        synced: true,
        courses: data
      });
    } catch (err: any) {
      updateLocalCourse(id, progress);
      return res.json({
        success: false,
        error: err.message,
        synced: false,
        courses: localCourses
      });
    }
  } else {
    updateLocalCourse(id, progress);
    return res.json({
      success: true,
      synced: false,
      courses: localCourses
    });
  }
});

function updateLocalCourse(id: string, progress: number) {
  localCourses = localCourses.map(course => 
    course.id === id ? { ...course, progress } : course
  );
}

app.post("/api/courses/seed", async (req, res) => {
  const client = getSupabaseClient();
  if (!client) {
    return res.status(400).json({
      success: false,
      error: "Supabase not configured. Set environment variables to run actual seeding query."
    });
  }
  
  try {
    const seedRows = localCourses.map(c => ({
      title: c.title,
      progress: c.progress,
      icon_name: c.icon_name,
      created_at: c.created_at
    }));
    
    // Delete existing rows first to avoid primary key/unique clashes
    await client.from("courses").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    
    const { data, error } = await client
      .from("courses")
      .insert(seedRows)
      .select();
      
    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
        details: "Ensure your 'courses' table exists with columns (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), title TEXT, progress INTEGER, icon_name TEXT, created_at TIMESTAMPTZ)."
      });
    }
    
    // Update local courses also to align with Supabase ids if returned
    if (data && data.length > 0) {
      localCourses = data;
    }
    
    return res.json({
      success: true,
      courses: localCourses
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message || String(err)
    });
  }
});

// Start server and handle Vite HMR/Static Files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
