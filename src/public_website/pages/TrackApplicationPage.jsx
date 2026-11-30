import { useEffect } from "react";
import ApplicationTracker from "../components/portal/ApplicationTracker";
const TrackApplicationPage = () => {
  useEffect(() => {
    document.title = "Track Your Application | ScaleZen Foundation";
  }, []);
  return <ApplicationTracker />;
};
export default TrackApplicationPage;
