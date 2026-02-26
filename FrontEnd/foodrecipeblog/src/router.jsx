import {createBrowserRouter} from 'react-router-dom';
import { Home } from './pages/home';
import { MainNavigation } from './componenets/MainNavigation';
import axios from 'axios'
async function getAllrecipeDate(){
    const data= await axios.get("http://localhost:5000/recipe/");
    console.log("data fetched "+data);
    return data.data;
}

const router = createBrowserRouter([
    {path:"/",element:<MainNavigation></MainNavigation> ,children:[
          {path:'/',element:<Home  ></Home> ,loader:getAllrecipeDate},
        
          
    ]}
])

export default router;