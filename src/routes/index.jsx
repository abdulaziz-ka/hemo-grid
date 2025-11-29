import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Homepage from "../Pages/Home";
import About from "../Pages/About";
import WorkProcess from "../Pages/WorkProcess"
import FindDonorPage from "../Pages/DonorPage"
import RequestBloodPage from "../Pages/RequestBlood"
import DonorLoginPage from "../Pages/login"
// import Register from "../Pages/register"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/about", element: <About /> },
      { path: "/WorkProcess", element: <WorkProcess /> },
      { path: "/DonorPage", element: <FindDonorPage /> },
      { path: "/RequestBlood", element: <RequestBloodPage /> },
        // { path: "/register", element: <Register /> },
      { path: "/login", element: <DonorLoginPage /> },
    
    ],
  },
]);

export default router;
