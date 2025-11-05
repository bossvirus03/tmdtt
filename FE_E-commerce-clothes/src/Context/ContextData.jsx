import { createContext, useState } from "react";

import { useGetListSellProducts } from "../hooks/useGetListSellProduct";

export const AppContext = createContext();
export const AppProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [locale, setLocale] = useState(() => localStorage.getItem("locale") || "vi"); // Thêm state locale
  const [refetchCart, setRefetchCart] = useState(() => () => {}); // default là hàm rỗng


  const setLocaleAndSave = (lang) => {
    setLocale(lang);
    localStorage.setItem("locale", lang);
  };

  return (
    <AppContext.Provider
      value={{
        isAuth, setIsAuth, locale,
        setLocale: setLocaleAndSave,
        refetchCart, setRefetchCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
