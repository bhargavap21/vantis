import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './config/theme';
import { AuctionProvider } from './contexts/AuctionContext';
import { MainLayout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { HomePage } from './components/HomePage';
import { CreateAuctionPage } from './components/CreateAuctionPage';
import { AuctionPage } from './components/AuctionPage';
import { JoinAuctioneerPage } from './components/JoinAuctioneerPage';
import { JoinParticipantPage } from './components/JoinParticipantPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuctionProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/home"
              element={
                <MainLayout isParticipant={false} userRole="participant">
                  <HomePage />
                </MainLayout>
              }
            />
            <Route
              path="/create-auction"
              element={
                <MainLayout isParticipant={false} userRole="participant">
                  <CreateAuctionPage />
                </MainLayout>
              }
            />
            <Route
              path="/join-participant"
              element={
                <MainLayout isParticipant={false} userRole="participant">
                  <JoinParticipantPage />
                </MainLayout>
              }
            />
            <Route
              path="/join-auctioneer"
              element={
                <MainLayout isParticipant={false} userRole="participant">
                  <JoinAuctioneerPage />
                </MainLayout>
              }
            />
            <Route
              path="/auction/:contractAddress"
              element={
                <MainLayout isParticipant={false} userRole="participant">
                  <AuctionPage />
                </MainLayout>
              }
            />
          </Routes>
        </Router>
      </AuctionProvider>
    </ThemeProvider>
  );
}

export default App;