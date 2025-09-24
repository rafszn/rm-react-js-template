/* eslint-disable no-unused-vars */
import { Route } from "react-router-dom";
import HomePage from "../pages/HomePage";

export const routes = [{ path: "/", element: HomePage, public: true }];

export function createRoutes(routes) {
  return routes.map(
    (
      {
        path,
        children,
        index: isIndex,
        public: isPublic,
        element: Component,
        protected: isProtected,
      },
      idx
    ) => {
      let wrappedElement = <Component />;
      // handle protected and public routes

      if (isIndex) {
        return <Route key={idx} index element={wrappedElement} />;
      }

      return (
        <Route key={idx} path={path} element={wrappedElement}>
          {children && createRoutes(children)}
        </Route>
      );
    }
  );
}
