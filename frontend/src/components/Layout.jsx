import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div id="app-layout" className="app-layout">
      <Navbar />
      <main id="page-content" className="page-content">
        {children}
      </main>
    </div>
  );
}
