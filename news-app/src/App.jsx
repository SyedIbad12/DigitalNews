import React from 'react'
import NavBar from './components/NavBar'
import NewsComponent from './components/NewsComponent'
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

const App = () => {
  
    const pageSize = 10;
    const apiKey = "9999e892a2cf42469ebbe4458a5894c3";
   
  
  
    return (
      <div>
        <NavBar />
       
      <Routes>

  <Route
    path="/"
    element={
      <NewsComponent  apiKey={apiKey}  
        key="general"
        pageSize={pageSize}
        country="us"
        category="general"
      />
    }
  />

  <Route
    path="/Business"
    element={
      <NewsComponent  apiKey={apiKey}  
        key="business"
        pageSize={pageSize}
        country="us"
        category="business"
      />
    }
  />

  <Route
    path="/Technology"
    element={
      <NewsComponent  apiKey={apiKey}  
        key="technology"
        pageSize={pageSize}
        country="us"
        category="technology"
      />
    }
  />

  <Route
    path="/Entertainment"
    element={
      <NewsComponent  apiKey={ apiKey}  
        key="entertainment"
        pageSize={ pageSize}
        country="us"
        category="entertainment"
      />
    }
  />

  <Route
    path="/Sports"
    element={
      <NewsComponent  apiKey={ apiKey}  
        key="sports"
        pageSize={ pageSize}
        country="us"
        category="sports"
      />
    }
  />

  <Route
    path="/Science"
    element={
      <NewsComponent  apiKey={ apiKey}  
        key="science"
        pageSize={ pageSize}
        country="us"
        category="science"
      />
    }
  />

  <Route
    path="/Health"
    element={
      <NewsComponent  apiKey={ apiKey}  
        key="health"
        pageSize={ pageSize}
        country="us"
        category="health"
      />
    }
  />

</Routes>
      </div>
    )
  }

export default App  