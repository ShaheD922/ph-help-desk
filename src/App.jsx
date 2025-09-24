import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import IssuesManagement from "./Components/IssuesManagement";
import Loading from "./Components/Loading";

const fetchIssues = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

function App() {
  const fetchPromise = fetchIssues();

  return (
    <div>
      <Navbar />
      <IssuesManagement fetchPromise={fetchPromise} />
      <Footer />
    </div>
  );
}

export default App;
