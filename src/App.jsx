import { Routes, Route, Link } from "react-router-dom";

function Page({ title }) {
  return (
    <div className="container">
      <h2>{title}</h2>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function Landing() {
  return (
    <div className="container">
      <h1>Trust-Graph</h1>
      <p>Connect and coordinate neighborhood service infrastructure.</p>

      <div className="card">
        <h3>👷 Self-Employed Worker</h3>
        <Link to="/auth"><button>Select</button></Link>
      </div>

      <div className="card">
        <h3>🏢 Agency</h3>
        <Link to="/auth"><button>Select</button></Link>
      </div>

      <div className="card">
        <h3>🏠 Customer</h3>
        <Link to="/auth"><button>Select</button></Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Page title="Authentication Screen" />} />
      <Route path="/worker" element={<Page title="Worker Dashboard" />} />
      <Route path="/agency" element={<Page title="Agency Dashboard" />} />
      <Route path="/customer" element={<Page title="Customer Dashboard" />} />
    </Routes>
  );
}