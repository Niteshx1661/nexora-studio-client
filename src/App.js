// import logo from './logo.svg';
// import './App.css';
import LandingPage from "./pages/LandingPage";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import AddProject from "./admin/AddProject";
import AddClient from "./admin/AddClient";
import Contacts from "./admin/Contacts";
import Subscribers from "./admin/Subscribers";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-blue-500">
//       <h1 className="text-white text-4xl font-bold">
//         Nexora Studio is Live 🚀
//       </h1>
//     </div>
//   );
// }

// function App() {
//   return <LandingPage />;
// }


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-project" element={<AddProject />} />
          <Route path="add-client" element={<AddClient />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="subscribers" element={<Subscribers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
