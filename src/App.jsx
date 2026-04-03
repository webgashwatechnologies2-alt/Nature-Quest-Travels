import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Destinations from './pages/Destinations';
import Himachal from './pages/Himachal';
import DestinationDetail from './pages/DestinationDetail';
import PackageDetail from './pages/PackageDetail';
import Tour from './pages/Tour';
import Pages from './pages/Pages';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PayNow from './pages/PayNow';
import Thanks from './pages/Thanks';
import Footer from './components/Footer';

function App() {
    return (
        <Router>
            <div className="app-container">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/destinations/:slug" element={<DestinationDetail />} />
                    <Route path="/destinations/:slug/:packageId" element={<PackageDetail />} />
                    <Route path="/tour" element={<Tour />} />
                    <Route path="/pages" element={<Pages />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/pay-now" element={<PayNow />} />
                    <Route path="/thanks" element={<Thanks />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
