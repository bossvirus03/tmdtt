import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppContext, AppProvider } from "./Context/ContextData";
import RouterWrapper from "./router/Router"; // Import RouterWrapper
import { useContext } from "react";
import vi from "./locales/vi.json";
import en from "./locales/en.json";
import { IntlProvider } from "react-intl";

const queryClient = new QueryClient();
const messages = { vi, en };
function AppContent() {
  const { locale } = useContext(AppContext);

  return (
    <>
      <IntlProvider locale={locale} messages={messages[locale]}>
        <RouterWrapper />
      </IntlProvider>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
