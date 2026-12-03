import { ErrorBoundary } from "react-error-boundary";

import UserProfile from "../components/CustomFallback/UserProfile";
import CustomFallback from "../components/CustomFallback/CustomFallback";

function DashboardFallback({ error }) {
  return (
    <div className="rounded-lg bg-red-100 p-5 text-red-700">
      <h2 className="font-bold">Dashboard Error</h2>
      <p>{error.message}</p>

    </div>
  );
}

function ProfileFallback({ error }) {
  return (
    <div className="rounded-lg bg-yellow-100 p-5 text-yellow-700">
      <h2 className="font-bold">Profile Error</h2>

      <p>{error.message}</p>

    </div>
  );
}

const Task12_CustomFallback = () => {
  return (
    <div className="space-y-5 p-10">
      <ErrorBoundary FallbackComponent={DashboardFallback}>
        <CustomFallback />
      </ErrorBoundary>

      <ErrorBoundary FallbackComponent={ProfileFallback}>
        <UserProfile />
      </ErrorBoundary>
    </div>
  );
}

export default Task12_CustomFallback;