const express = require("express");

const router = express.Router();


const {

 uploadLogs,

 getLogs

} = require("../controllers/logController");



// Bulk upload

router.post(
 "/upload",
 uploadLogs
);



// Get logs

router.get(
 "/",
 getLogs
);



module.exports = router;