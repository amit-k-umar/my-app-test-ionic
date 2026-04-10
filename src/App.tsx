import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import NoteDetail from './pages/NoteDetail'
import { useEffect } from 'react';
import { App as AppDL } from '@capacitor/app';

function App() {
    //const history = useHistory();

    console.log('App');

  useEffect(() => {
    AppDL.addListener('appUrlOpen', (event) => {
      const url = event.url;

      console.log('Deep link:', url);

      // Extract path
      const slug = url.split('.club').pop();
      console.log('Slug:', slug);


      // if (slug) {
      //   history.push(slug);
      // }
    });
  }, []);
  return (
    <div className="notesContainer">
      <header style={{ display: 'flex', justifyContent: 'center' }}>
        <h1>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Notesssss</Link>
        </h1>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/note/:id" element={<NoteDetail />} />
      </Routes>
    </div>
  )
}

export default App
