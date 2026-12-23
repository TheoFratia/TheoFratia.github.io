import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { Footer, Navbar } from "./components";
import PageTitle from "./components/PageTitle";
import ScrollToTop from "./components/ScrollToTop";
import { About, Home, NotFound, ProjectDetail, Projects } from "./pages";

/** Le site sans son routeur : le navigateur et la compilation ont chacun le leur. */
export const AppRoutes = () => (
  <main className='bg-slate-300/20'>
    <ScrollToTop />
    <PageTitle />
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route
        path='/*'
        element={
          <>
            <Routes>
              <Route path='/about' element={<About />} />
              <Route path='/projects' element={<Projects />} />
              <Route path='/projects/:slug' element={<ProjectDetail />} />
              <Route path='*' element={<NotFound />} />
            </Routes>
            <Footer />
          </>
        }
      />
    </Routes>
  </main>
);

const App = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;
