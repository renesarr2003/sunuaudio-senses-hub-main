
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import LivePage from "./pages/LivePage";
import CatalogPage from "./pages/CatalogPage";
import PlaylistPage from "./pages/PlaylistPage";
import ArtistPage from "./pages/ArtistPage";
import AuthPage from "./pages/AuthPage";
import PurchasesPage from "./pages/PurchasesPage";
import ConnectivityPage from "./pages/ConnectivityPage";
import VideosPage from "./pages/VideosPage";
import VideoCatalogPage from "./pages/VideoCatalogPage";
import ArtistLibraryPage from "./pages/ArtistLibraryPage";
import ArtistRegistrationPage from "./pages/ArtistRegistrationPage";
import ArtistDashboard from "./pages/ArtistDashboard";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/live" element={<LivePage />} />
            <Route path="/catalog" element={<ProtectedRoute><CatalogPage /></ProtectedRoute>} />
            <Route path="/playlists" element={<ProtectedRoute><PlaylistPage /></ProtectedRoute>} />
            <Route path="/artists" element={<ProtectedRoute><ArtistPage /></ProtectedRoute>} />
            <Route path="/purchases" element={<ProtectedRoute><PurchasesPage /></ProtectedRoute>} />
            <Route path="/connectivity" element={<ConnectivityPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/artist-registration" element={<ArtistRegistrationPage />} />
        <Route path="/artist-dashboard" element={<ArtistDashboard />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/video-catalog" element={<ProtectedRoute><VideoCatalogPage /></ProtectedRoute>} />
            <Route path="/library" element={<ProtectedRoute><ArtistLibraryPage /></ProtectedRoute>} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
