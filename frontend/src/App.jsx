import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import ClientDashboard from "./pages/client/ClientDashboard";
import CoachDashboard from "./pages/coach/CoachDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ExerciseCatalog from "./pages/client/ExerciseCatalog";
import CreateWorkoutPage from "./pages/client/CreateWorkoutPage";
import ViewWorkoutPage from "./pages/client/ViewWorkoutPage";
import CurrentWorkoutPage from "./pages/client/CurrentWorkoutPage";
import EditWorkoutPage from "./pages/client/EditWorkoutPage";

import Signup from "./pages/Signup";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/coach/dashboard" element={<CoachDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/client/exercises" element={<ExerciseCatalog />} />
        <Route path="/client/workouts" element={<CreateWorkoutPage />} />
        <Route path="/client/view-workout" element={<ViewWorkoutPage />} />
        <Route
          path="/client/current-workout/:id"
          element={<CurrentWorkoutPage />}
        />
        <Route path="/client/edit-workout/:id" element={<EditWorkoutPage />} />
      </Routes>
    </Router>
  );
}

/*
 * DEFAULT EXPORT
 * --------------------------------------------------------------------
 * Use "export default" when this file has ONE main component.
 *
 * Import Without curly braces:
 *      import Footer from "./Footer";
 *
 * The imported name can be anything:
 *      import MyFooter from "./Footer";
 *
 * Default exports are commonly used for React page and UI components.
 */

/*
 * NAME EXPORT
 * --------------------------------------------------------------------
 * Use a named export when a file exports MULTIPLE items.
 *
 * Example:
 *      export function Footer() {}
 *      export function Navbar() {}
 *
 * Import with curly braces:
 *      import { Footer, Navbar } from "./components";
 *
 * The imported name MUST match the exported name exactly.
 */

/*
 * React Router uses client-side routing
 *
 * Instead of requesting a new HTML page from Spring Boot,
 * React changes the displayed component inside the browser.
 *
 * This creates a faster user experience because the page
 * does not fully reload during the navigation
 *
 * Spring Boot only handles API requests, while
 * React handles page navigations
 */
