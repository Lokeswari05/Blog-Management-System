import {Routes, Route} from "react-router-dom"
import Home from '../pages/Home.jsx'
import CreateBlog from '../pages/CreateBlog.jsx'
import EditBlog from '../pages/EditBlog.jsx'
import BlogDetails from '../pages/BlogDetails.jsx'
import Navbar from '../components/Navbar.jsx'


function App() {
  return (
    <>
    <Navbar />

    <main>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/create" element={<CreateBlog/>} />
        <Route path="/edit/:id" element={<EditBlog/>} />
        <Route path="/blog/:id" element={<BlogDetails/>} />
      </Routes>
    </main>
    </>
  )
}

export default App;
