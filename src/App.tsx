import AppRoutes from "./routes/AppRoutes.tsx";
import Sidebar from "./components/Sidebar.tsx";
import Footer from "./components/Footer.tsx";
import Header from "./components/Header.tsx";
import { useEffect } from "react";
import SearchModal from "./components/SearchModal.tsx";

function App() {
  useEffect(() => {}, []);

  return (
    <>
      <div className="flex grow">
        <Sidebar />
        <div className="wrapper flex grow flex-col">
          <Header />
          <main className="grow content pt-5" id="content">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </div>
      <SearchModal />
    </>
  );
}

export default App;
