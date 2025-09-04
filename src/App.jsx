import './App.css';
import Header from "./component/Header.jsx";
import { Routes,Route } from 'react-router-dom';
import Home from "./component/Home.jsx";
import About from "./component/About.jsx";
import Contact from './component/Contact.jsx';
import Project from './component/Project.jsx';
import ProfileCard from './component/ProfileCard.jsx';

function App() {
    let CardData = [
  {
    "albumId": 1,
    "id": 1,
    "title": "rohit marriage",
    "url": "https://im.indiatimes.in/media/content/2015/Dec/rohitritikamehandi_1450076421.jpg",
  },
  {
    "albumId": 2,
    "id": 2,
    "title": "smart cricket player",
    "url": "https://english.cdn.zeenews.com/sites/default/files/2022/06/23/1056831-rohit-2.jpg",
   
  },
  {
    "albumId": 3,
    "id": 3,
    "title": "No any word",
    "url": "https://cdn.sweatthestyle.com/wp-content/uploads/2015/01/SweatTheStyle_GabrielaBloomgarden_10.jpg",
    
  },
  {
    "albumId": 4,
    "id": 4,
    "title": "Mumbai cha.. raja",
    "url": "https://english.cdn.zeenews.com/sites/default/files/2022/06/23/1056831-rohit-2.jpg",
    
  },
  {
    "albumId": 4,
    "id": 4,
    "title": "Mumbai cha.. raja",
    "url": "https://english.cdn.zeenews.com/sites/default/files/2022/06/23/1056831-rohit-2.jpg",
    
  },
  {
    "albumId": 4,
    "id": 4,
    "title": "Mumbai cha.. raja",
    "url": "https://english.cdn.zeenews.com/sites/default/files/2022/06/23/1056831-rohit-2.jpg",
    
  },
  {
    "albumId": 4,
    "id": 4,
    "title": "Mumbai cha.. raja",
    "url": "https://english.cdn.zeenews.com/sites/default/files/2022/06/23/1056831-rohit-2.jpg",
    
  },
]

  return (
  <>
 

  <Header/>

  <Routes>
   <Route path='/home' element={<Home/>}/>
   <Route path='/about' element={<About/>}/>
   <Route path='/contact' element={<Contact/>}/>
   <Route path='/project' element={<Project/>}/>
   <Route path='/card' element={<ProfileCard memberData={CardData}/>}/>
   

  </Routes>
  </>
     
  )
}

export default App;
