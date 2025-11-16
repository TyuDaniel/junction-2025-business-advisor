import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { IntakeProvider } from './context/IntakeContext';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import LandingPage from './pages/LandingPage';
import IntakeWizard from './components/Intake/IntakeWizard';
import Dashboard from './components/Results/Dashboard';
import AdvisorBrief from './components/Advisor/AdvisorBrief';

function App() {
  return (
    <LanguageProvider>
      <IntakeProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen dark">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/intake/step/:stepNumber" element={<IntakeWizard />} />
                <Route path="/intake" element={<IntakeWizard />} />
                <Route path="/results" element={<Dashboard />} />
                <Route path="/advisor-brief" element={<AdvisorBrief />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </IntakeProvider>
    </LanguageProvider>
  );
}

export default App;
