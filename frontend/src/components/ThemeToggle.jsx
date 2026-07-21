import IconButton from "@mui/material/IconButton";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";


const ThemeToggle = ({ darkMode, setDarkMode }) => {


  return (

    <IconButton

      onClick={() => setDarkMode(!darkMode)}

      color="inherit"

    >

      {

        darkMode

        ?

        <LightModeIcon />

        :

        <DarkModeIcon />

      }


    </IconButton>

  );

};


export default ThemeToggle;