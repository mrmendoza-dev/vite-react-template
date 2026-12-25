import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { ErrorScreen } from "@/components/feedback/ErrorScreen";

export const NotFoundPage = () => (
  <ErrorScreen title="Page not found" message="There's nothing at this URL." />
);

/** Shown when a page fails to load, throws a response or crashes. */
export const RouteErrorPage = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return error.status === 404 ? (
      <NotFoundPage />
    ) : (
      <ErrorScreen title={`${error.status} ${error.statusText}`} />
    );
  }

  return <ErrorScreen error={error} />;
};
