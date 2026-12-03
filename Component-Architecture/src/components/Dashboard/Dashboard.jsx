import { ErrorBoundary } from "react-error-boundary";

import WeatherWidget from "./WeatherWidget";
import SalesWidget from "./SalesWidget";
import ErrorFallback from "./ErrorFallback";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-2 gap-5 p-5">
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <WeatherWidget />
      </ErrorBoundary>

      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <SalesWidget />
      </ErrorBoundary>
    </div>
  );
}

export default Dashboard;