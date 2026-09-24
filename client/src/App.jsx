import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import DiscoveryQuizPage from './pages/DiscoveryQuizPage';
import DiscoveryJourneyProvider from './features/discovery/DiscoveryJourneyProvider';
import RecommendationResultsPage from './pages/RecommendationResultsPage';
import GetStartedPage from './pages/GetStartedPage';

function App() {
  return (
    <DiscoveryJourneyProvider>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/discovery' element={<DiscoveryQuizPage/>}/>
        <Route path='/results' element={<RecommendationResultsPage/>}/>
        <Route path='/get-started' element={<GetStartedPage/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
      </Routes>
    </DiscoveryJourneyProvider>
  )
}

export default App;
