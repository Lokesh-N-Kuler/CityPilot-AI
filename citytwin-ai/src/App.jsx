import DashBoard from './pages/DashBoard.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import StatCard from './components/StatCard.jsx';
import CityMap from './components/CityMap.jsx';
import TrafficChart from './components/TrafficChart.jsx';
import AQIchart from './components/AQIchart.jsx';
import AIRecommendation from './components/AIRecommendation.jsx';
import './App.css';
import RecentAlerts from './components/RecentAlerts';
import Traffic from './pages/Traffic.jsx';
import Vnavbar from './pages/Vnavbar.jsx';
import Flood from './pages/Flood.jsx';
import Pollution from './pages/Pollution';
import Emergency from './pages/Emergency';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';

function App() {
  return (
    <div className="app-shell">
      <div className="mapnav" id="dashboard">
        <DashBoard />

        <div className="map-card">
          <h2>City Overview</h2>
          <CityMap />
        </div>

        <RecentAlerts />
      </div>

      <div className="dashboard-charts-grid">
        <TrafficChart />
        <AQIchart />
        <AIRecommendation />
      </div>

      <div className="navstat">
        <WeatherCard />
        <StatCard />
      </div>

      <Traffic />

      <Flood />

      <Pollution />

      <Emergency />

      <Analytics />

      <AIAssistant />

      <div id="fixednav">
        <Vnavbar />
      </div>
    </div>
  );
}

export default App;
