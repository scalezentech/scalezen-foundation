import { useEffect } from "react";
import ApplicationWizard from "../components/portal/ApplicationWizard";
const ApplyPage = () => {
  useEffect(() => {
    document.title = "Apply for Educational Support | ScaleZen Foundation";
  }, []);
  return <ApplicationWizard />;
};
export default ApplyPage;
