import {
Box,
Button,
Typography
} from "@mui/material";


const UserMenu=()=>{


return(

<Box

display="flex"

alignItems="center"

gap={2}

>


<Typography>

Admin

</Typography>


<Button

variant="outlined"

color="inherit"

>

Logout

</Button>


</Box>

)

}


export default UserMenu;