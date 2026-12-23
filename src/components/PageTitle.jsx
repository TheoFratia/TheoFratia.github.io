import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { getPage } from "../constants/pages";

/** Titre de l'onglet, mis à jour quand on change de page sans recharger. */
const PageTitle = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = getPage(pathname).title;
  }, [pathname]);
  return null;
};

export default PageTitle;
