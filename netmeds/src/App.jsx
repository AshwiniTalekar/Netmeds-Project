import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import './index.css'
// import Tabs from './Components/Tabs';
import HealthLibrary from './UI/HealthLibrary.jsx';
// import Beauty_fitness from './UI/beauty&fitness.jsx';
import HealthWellnessVideos from './UI/Health&Wellness Videos.jsx';
import HealthNews from './UI/Health News.jsx';
import InSeason from './UI/In Season.jsx';
// import { Tab } from 'bootstrap';

function App() {

  return (
    <>
{/* <Tabs/> */}
<HealthLibrary/>
{/* <Beauty_fitness/> */}
<HealthWellnessVideos/>
<HealthNews/>
<InSeason/>
{/* <TabsWithCards/> */}
    </>
  )
}

export default App
