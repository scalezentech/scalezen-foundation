import { Route, Routes, useLocation } from "react-router-dom"
import PublicLayout from "./public_website/layouts/PublicLayout"
import HomePage from "./public_website/pages/HomePage"
import AboutUsPage from "./public_website/pages/AboutUsPage"
import ProgramsPage from "./public_website/pages/ProgramsPage"
import { useEffect } from "react"
import ImpactPage from "./public_website/pages/ImpactPage"
import GetInvolvedPage from "./public_website/pages/GetInvolvedPage"
import ResourcesPage from "./public_website/pages/ResourcesPage"
import ContactPage from "./public_website/pages/ContactPage"
import PartnerPage from "./public_website/pages/PartnerPage"
import CSRPage from "./public_website/pages/CSRPage"
import SupportPage from "./public_website/pages/SupportPage"
import ApplyPage from "./public_website/pages/ApplyPage"
import TrackApplicationPage from "./public_website/pages/TrackApplicationPage"

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    })
  }, [pathname])
}

const App = () => {

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/csr-partnerships" element={<CSRPage />} />
          <Route path="/support-our-mission" element={<SupportPage />} />

          <Route path="/apply" element={<ApplyPage />} />
          <Route path="//track-application" element={<TrackApplicationPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
