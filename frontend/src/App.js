import './App.css';
import {BrowserRouter,Routes,Route}from 'react-router-dom';
import Accueil from './Pages/Accueil.jsx';
import SiteCatégorie from './Pages/SiteCatégorie.jsx';
import Produit from './Pages/Prdoduit.jsx';
import Panier from './Pages/Panier.jsx';
import ConnexionInscription from './Pages/ConnexionInscription.jsx'
import Navbar from './Components/Navbar/Navbar.jsx';
import Foooter from './Components/Footer/Foooter.jsx';
import men_banner from './Components/Assets/banner_mens.png'
import women_banner from './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.png'

function App() {
  return (
    <div>
      <BrowserRouter>
      
<Navbar/>
<Routes>
<Route path='/'     element={<Accueil/>}/>
<Route path='/homme' element={<SiteCatégorie banner={men_banner} categorie='men' />}/>
<Route path='/femme' element={<SiteCatégorie banner={women_banner} categorie='women'/>}/>
<Route path='/enfant' element={<SiteCatégorie banner={kid_banner} categorie='kid'/>}/>
<Route path='/produit' element={<Produit/>}>
<Route path=':productId' element={<Produit/>}/>
</Route> 
<Route path='/panier' element={<Panier/>}/>
<Route path='/connexion' element={<ConnexionInscription/>}/>



</Routes>
<Foooter/>
</BrowserRouter>
    </div>
  );
}

export default App;
