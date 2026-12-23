import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import { AppRoutes } from "./App";

/** HTML d'une page, calculé à la compilation : voir vite.config.js. */
export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <AppRoutes />
    </StaticRouter>
  );
