import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import DiscoveryQuizPage from './pages/DiscoveryQuizPage';
import DiscoveryJourneyProvider from './features/discovery/DiscoveryJourneyProvider';
import RecommendationResultsPage from './pages/RecommendationResultsPage';
import GetStartedPage from './pages/GetStartedPage';
import AccountPage from './pages/AccountPage';
import InstrumentFamiliarizationPage from './pages/InstrumentFamiliarizationPage';
import InstrumentCatalogPage from './pages/InstrumentCatalogPage';
import InstrumentComparisonPage from './pages/InstrumentComparisonPage';
import ProductComingSoonPage from './pages/ProductComingSoonPage';
import ProtectedRoute from './components/ProtectedRoute';
import SignedOutRoute from './components/SignedOutRoute';
import AuthProvider from './features/auth/AuthProvider';

function App() {
  return (
    <AuthProvider>
      <DiscoveryJourneyProvider>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route element={<SignedOutRoute/>}>
            <Route path='/account' element={<AccountPage/>}/>
          </Route>
          {/* Add all future product-only routes inside this shared guard. */}
          <Route element={<ProtectedRoute/>}>
            <Route path='/instruments' element={<InstrumentCatalogPage/>}/>
            <Route path='/instruments/:instrumentId' element={<InstrumentFamiliarizationPage informational/>}/>
            <Route path='/compare' element={<InstrumentComparisonPage/>}/>
            <Route path='/discovery' element={<DiscoveryQuizPage/>}/>
            <Route path='/results' element={<RecommendationResultsPage/>}/>
            <Route path='/choose/:instrumentId' element={<InstrumentFamiliarizationPage/>}/>
            <Route path='/get-started' element={<GetStartedPage/>}/>
            <Route path='/learn' element={<ProductComingSoonPage stage="learn"/>}/>
            <Route path='/progress' element={<ProductComingSoonPage stage="progress"/>}/>
          </Route>
          <Route path='*' element={<NotFoundPage/>}/>
        </Routes>
      </DiscoveryJourneyProvider>
    </AuthProvider>
  )
}

export default App;
