import { Route, Routes, useLocation } from "react-router-dom";
import PublicLayout from "./public_website/layouts/PublicLayout";
import HomePage from "./public_website/pages/HomePage";
import AboutUsPage from "./public_website/pages/AboutUsPage";
import ProgramsPage from "./public_website/pages/ProgramsPage";
import { useEffect } from "react";
import ImpactPage from "./public_website/pages/ImpactPage";
import GetInvolvedPage from "./public_website/pages/GetInvolvedPage";
import ResourcesPage from "./public_website/pages/ResourcesPage";
import ContactPage from "./public_website/pages/ContactPage";
import PartnerPage from "./public_website/pages/PartnerPage";
import CSRPage from "./public_website/pages/CSRPage";
import SupportPage from "./public_website/pages/SupportPage";
import ApplyPage from "./public_website/pages/ApplyPage";
import TrackApplicationPage from "./public_website/pages/TrackApplicationPage";
import ProgramDetailPage from "./public_website/pages/ProgramDetailPage";
import ResourceDetailPage from "./public_website/pages/ResourceDetailPage";
import PrivacyPage from "./public_website/pages/legal/PrivacyPage";
import TermsPage from "./public_website/pages/legal/TermsPage";
import NotFoundPage from "./public_website/pages/NotFoundPage";
import SchoolNominationPage from "./public_website/pages/SchoolNominationPage";
import VolunteerRegistrationPage from "./public_website/pages/VolunteerRegistrationPage";
import UpdatesPage from "./public_website/pages/UpdatesPage";
import ExamCalendarPage from "./public_website/pages/ExamCalendarPage";
import AccessibilityPage from "./public_website/pages/legal/AccessibilityPage";
import ChildSafeguardingPage from "./public_website/pages/legal/ChildSafeguardingPage";
import GrievancePage from "./public_website/pages/GrievancePage";
import ApplicationAppealPage from "./public_website/pages/ApplicationAppealPage";
import AuthLayout from "./admin_website/layouts/AuthLayout";
import AdminLoginPage from "./admin_website/pages/auth/AdminLoginPage";
import ForgotPasswordPage from "./admin_website/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./admin_website/pages/auth/ResetPasswordPage";
import AdminLayout from "./admin_website/layouts/AdminLayout";
import AdminDashboardPage from "./admin_website/pages/AdminDashboardPage";
import ApplicationsPage from "./admin_website/pages/ApplicationsPage";
import ApplicationDetailsPage from "./admin_website/pages/ApplicationDetailsPage";
import ProgrammesPage from "./admin_website/pages/ProgrammesPage";
import AddProgrammePage from "./admin_website/pages/AddProgrammePage";
import EditProgrammePage from "./admin_website/pages/EditProgrammePage";
import ProgrammeDetailsPage from "./admin_website/pages/ProgrammeDetailsPage";
import SettingsPage from "./admin_website/pages/SettingsPage";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);
};

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/school-nomination" element={<SchoolNominationPage />} />
          <Route
            path="/volunteer-registration"
            element={<VolunteerRegistrationPage />}
          />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/exam-calendar" element={<ExamCalendarPage />} />
          <Route path="/updates" element={<UpdatesPage />} />
          <Route path="/resources/:slug" element={<ResourceDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/csr-partnerships" element={<CSRPage />} />
          <Route path="/support-our-mission" element={<SupportPage />} />

          <Route path="/apply" element={<ApplyPage />} />
          <Route path="/apply/:slug" element={<ApplyPage />} />
          <Route path="/track-application" element={<TrackApplicationPage />} />
          <Route
            path="/track-application/:reference"
            element={<TrackApplicationPage />}
          />
          <Route
            path="/application-appeal"
            element={<ApplicationAppealPage />}
          />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route
            path="/child-safeguarding"
            element={<ChildSafeguardingPage />}
          />
          <Route path="/grievance" element={<GrievancePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>


        <Route path="/admin" element={<AuthLayout />}>
          <Route index element={<AdminLoginPage />} />
          <Route path="login" element={<AdminLoginPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />} >
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="applications" element={<ApplicationsPage />} />
          <Route path="applications/:applicationSlug" element={<ApplicationDetailsPage />} />
          <Route path="programs" element={<ProgrammesPage />} />
          <Route path="programs/new" element={<AddProgrammePage />} />
          <Route path="programs/:programmeSlug/edit" element={<EditProgrammePage />}/>
          <Route path="programs/:programmeSlug" element={<ProgrammeDetailsPage />}/>
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
