/**
 * App.tsx — Zait Pay PWA
 * Design: Deep Navy Premium
 * Roteamento baseado em estado (sem URL routing — comportamento de app nativo)
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AppProvider, useApp } from "./contexts/AppContext";
import ErrorBoundary from "./components/ErrorBoundary";

// Pages
import SplashScreen from "./pages/SplashScreen";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import PixSendPage from "./pages/PixSendPage";
import PixReceivePage from "./pages/PixReceivePage";
import ExtractPage from "./pages/ExtractPage";
import QRCodePage from "./pages/QRCodePage";
import ProfilePage from "./pages/ProfilePage";
import BottomNav from "./components/BottomNav";

function AppRouter() {
  const { currentPage, user } = useApp();

  // Pages that show bottom nav
  const showNav = user && ["home", "pix-send", "extract", "qrcode", "profile"].includes(currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case "splash": return <SplashScreen />;
      case "login": return <LoginPage />;
      case "home": return <HomePage />;
      case "pix-send": return <PixSendPage />;
      case "pix-receive": return <PixReceivePage />;
      case "extract": return <ExtractPage />;
      case "qrcode": return <QRCodePage />;
      case "profile": return <ProfilePage />;
      default: return <LoginPage />;
    }
  };

  return (
    <div
      style={{
        maxWidth: "430px",
        margin: "0 auto",
        minHeight: "100dvh",
        position: "relative",
        background: "#0A0F1E",
        overflow: "hidden",
      }}
    >
      {/* Desktop frame shadow */}
      <div style={{
        position: "fixed",
        top: 0, bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "430px",
        boxShadow: "0 0 80px rgba(0,0,0,0.8)",
        pointerEvents: "none",
        zIndex: 100,
      }} />

      {renderPage()}
      {showNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <AppProvider>
          <TooltipProvider>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: "rgba(15,23,42,0.95)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#F8FAFC",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                },
              }}
            />
            <AppRouter />
          </TooltipProvider>
        </AppProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
