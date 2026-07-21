const Log = require("../models/Log");


// ===============================
// Bulk Upload Logs (10,000 max)
// ===============================
const uploadLogs = async (req, res) => {

  try {

    const logs = req.body;


    if (!Array.isArray(logs)) {

      return res.status(400).json({

        success:false,

        message:"Request body must be an array."

      });

    }



    if (logs.length === 0) {

      return res.status(400).json({

        success:false,

        message:"No logs found to upload."

      });

    }



    if (logs.length > 10000) {

      return res.status(400).json({

        success:false,

        message:"Maximum 10,000 logs can be uploaded in one request."

      });

    }



    const result = await Log.insertMany(logs, {

      ordered:false

    });



    res.status(201).json({

      success:true,

      message:`${result.length} logs uploaded successfully.`

    });



  }

  catch(error){


    console.error(error);


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};




// ===============================
// Get Logs
// Server Pagination
// Server Search
// Server Filter
// Server Sort
// ===============================

const getLogs = async (req,res)=>{


  try {


    let {

      page = 1,

      limit = 20,

      search = "",

      severity,

      status,

      role,

      region,

      sort = "timestamp",

      order = "desc"


    } = req.query;



    page = Number(page);

    limit = Number(limit);



    // Safety

    if(page < 1) page = 1;


    if(limit < 1 || limit > 100){

      limit = 20;

    }



    const query = {};




    // Search

    if(search){


      query.$or=[


        {
          actor:{
            $regex:search,
            $options:"i"
          }
        },


        {
          action:{
            $regex:search,
            $options:"i"
          }
        },


        {
          resource:{
            $regex:search,
            $options:"i"
          }
        },


        {
          ipAddress:{
            $regex:search,
            $options:"i"
          }
        }


      ];


    }




    // Filters


    if(severity){

      query.severity = severity;

    }



    if(status){

      query.status = status;

    }



    if(role){

      query.role = role;

    }



    if(region){

      query.region = region;

    }




    // Total records


    const totalLogs = await Log.countDocuments(query);


    

    // Sorting


    const sortQuery = {};


    sortQuery[sort] = order === "asc" ? 1 : -1;





    // Fetch data


    const logs = await Log.find(query)


      .sort(sortQuery)


      .skip((page-1) * limit)


      .limit(limit);





    res.status(200).json({


      success:true,


      logs,


      pagination:{


        currentPage:page,


        limit,


        totalLogs,


        totalPages:Math.ceil(totalLogs / limit)


      }


    });



  }


  catch(error){


    console.error(error);


    res.status(500).json({


      success:false,

      message:error.message


    });


  }


};




module.exports={

  uploadLogs,

  getLogs

};