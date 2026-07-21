import { useState } from "react";

import {
  ThemeProvider,
  createTheme
} from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";

import Dashboard from "./pages/Dashboard";


function App() {


  const [darkMode, setDarkMode] = useState(false);



  const theme = createTheme({

    palette: {

      mode: darkMode
        ? "dark"
        : "light"

    }

  });



  return (

    <ThemeProvider theme={theme}>

      <CssBaseline />


      <Dashboard

        darkMode={darkMode}

        setDarkMode={setDarkMode}

      />


    </ThemeProvider>

  );

}


export default App;