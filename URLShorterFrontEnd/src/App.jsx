import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import ShortUrlsPage from "./ShortUrlsPage";
import Header from "./Header";
import ShortUrlDetails from "./ShortUrlDetails";
function App() {
    
    return (
        <Router>
            <Header/>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/shorturls" element={<ShortUrlsPage />} />
                <Route path="/shorturldetails/:id" element={<ShortUrlDetails />} />
            </Routes>
        </Router>
    )
}

export default App
