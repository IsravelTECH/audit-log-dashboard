import { createTheme } from "@mui/material/styles";


const getTheme = (mode) => {

  return createTheme({

    palette:{
      mode: mode,

      primary:{
        main:"#1976d2"
      },

      background:{
        default:
          mode === "dark"
          ? "#121212"
          : "#f5f7fb"
      }

    },

    typography:{

      fontFamily:
      "Roboto, Arial, sans-serif"

    },


    shape:{
      borderRadius:12
    }


  });

};


export default getTheme;