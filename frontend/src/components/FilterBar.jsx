import {
  Paper,
  Grid,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";


const FilterBar = ({
  searchText,
  setSearchText,
  handleSearch,

  severity,
  setSeverity,

  status,
  setStatus,
}) => {


return (

<Paper

sx={{

p:3,

mt:3,

borderRadius:3

}}

elevation={3}

>


<Grid container spacing={2}>


{/* Search Actor / Action */}

<Grid size={{ xs:12, md:4 }}>

<TextField

fullWidth

label="Search"

placeholder="Actor, Action..."

value={searchText}

onChange={(e)=>
setSearchText(e.target.value)
}

/>

</Grid>





{/* Severity */}

<Grid size={{xs:12,md:3}}>


<TextField

select

fullWidth

label="Severity"

value={severity}

onChange={(e)=>
setSeverity(e.target.value)
}

>


<MenuItem value="">
All
</MenuItem>


<MenuItem value="HIGH">
HIGH
</MenuItem>


<MenuItem value="MEDIUM">
MEDIUM
</MenuItem>


<MenuItem value="LOW">
LOW
</MenuItem>


</TextField>


</Grid>







{/* Status */}

<Grid size={{xs:12,md:3}}>


<TextField

select

fullWidth

label="Status"

value={status}

onChange={(e)=>
setStatus(e.target.value)
}

>


<MenuItem value="">
All
</MenuItem>


<MenuItem value="Resolved">
Resolved
</MenuItem>


<MenuItem value="Unresolved">
Unresolved
</MenuItem>


</TextField>


</Grid>








{/* Search Button */}

<Grid size={{xs:12,md:2}}>


<Button

variant="contained"

fullWidth

onClick={handleSearch}

sx={{

height:"56px"

}}

>

Search

</Button>


</Grid>




</Grid>


</Paper>


);


};


export default FilterBar;