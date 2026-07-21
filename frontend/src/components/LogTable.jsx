import { useState } from "react";

import Button from "@mui/material/Button";

import LogDetailsDialog from "./LogDetailsDialog";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";



const LogTable = ({ logs }) => {


  const [selectedLog, setSelectedLog] = useState(null);

  const [open, setOpen] = useState(false);



  const handleOpen = (log) => {

    setSelectedLog(log);

    setOpen(true);

  };



  const handleClose = () => {

    setOpen(false);

  };



  return (

    <>


      <TableContainer

        component={Paper}

        sx={{

          mt:3,

          borderRadius:3,

          boxShadow:3,

          overflow:"hidden"

        }}

      >


        <Table>



          <TableHead>


            <TableRow

              sx={{

                backgroundColor:"#1976d2",

                "& th":{

                  color:"white",

                  fontWeight:"bold"

                }

              }}

            >

              <TableCell>
                Actor
              </TableCell>


              <TableCell>
                Action
              </TableCell>


              <TableCell>
                Resource
              </TableCell>


              <TableCell>
                Severity
              </TableCell>


              <TableCell>
                Status
              </TableCell>


              <TableCell>
                Timestamp
              </TableCell>


              <TableCell>
                Actions
              </TableCell>


            </TableRow>


          </TableHead>





          <TableBody>


            {

              logs.length > 0 ?


              logs.map((log)=>(


                <TableRow

                  key={log._id}

                  hover

                >



                  <TableCell>
                    {log.actor}
                  </TableCell>



                  <TableCell>
                    {log.action}
                  </TableCell>



                  <TableCell>
                    {log.resourceType}
                  </TableCell>



                  <TableCell>


                    <Chip

                      label={log.severity}

                      size="small"

                      color={
                        log.severity==="HIGH"
                        ?
                        "error"
                        :
                        log.severity==="MEDIUM"
                        ?
                        "warning"
                        :
                        "success"
                      }

                    />


                  </TableCell>




                  <TableCell>


                    <Chip

                      label={log.status}

                      size="small"

                      color={
                        log.status==="Resolved"
                        ?
                        "success"
                        :
                        "warning"
                      }

                    />


                  </TableCell>





                  <TableCell>

                    {
                      new Date(
                        log.timestamp
                      ).toLocaleString()
                    }

                  </TableCell>




                  <TableCell>


                    <Button

                      variant="outlined"

                      size="small"

                      onClick={()=>handleOpen(log)}

                    >

                      View

                    </Button>


                  </TableCell>



                </TableRow>


              ))



              :



              <TableRow>

                <TableCell

                  colSpan={7}

                  align="center"

                >

                  No logs found

                </TableCell>


              </TableRow>


            }



          </TableBody>



        </Table>



      </TableContainer>





      <LogDetailsDialog

        open={open}

        onClose={handleClose}

        log={selectedLog}

      />



    </>

  );

};


export default LogTable;