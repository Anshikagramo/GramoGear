import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./pages/navBar";
import HeroSection from "./pages/heroSection";
import OurStory from "./pages/ourStory";
import OurCollections from "./pages/ourCollections";
import OurRoots from "./pages/ourRoots";
import OurFoundation from "./pages/ourFoundation";
import Leadership from "./pages/leadership";
import Connect from "./pages/connect";
import Footer from "./pages/footer";
import Register from "./pages/registration";
import Login from "./pages/login";
import Logout from "./pages/logout";
import ComingSoon from "./pages/comingSoon";
import ForgotPassword from "./pages/forgotPassword";

const Home = () => {
  return (
    <>
      <NavBar />
      <HeroSection />
      <OurStory />
      <OurCollections />
      <OurRoots />
      <OurFoundation />
      <Leadership />
      <Connect />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/coming-soon" element={<ComingSoon />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  );
};

export default App;