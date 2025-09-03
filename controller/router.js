var express = require("express");
var router = express.Router();
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");
const regschema = require("../model/user_schema");
const conschema = require("../model/contact_schema");
const addSchema = require("../model/assignment_schema");
const notSchema = require("../model/notice_schema");
const fs = require("fs");
const path = require("path");
const fetchnotice = require("../middleware/fetchnotice");
const e = require("express");
const csv = require("csv-parser");
const bcrypt = require("bcrypt");  // add at top
const { Parser } = require("json2csv");  // add at top of router.js
// router.get('/',fetchnotice(4),(req,res)=>{
//     res.render('index',{notices: res.locals.notices});
// });
router.get("/", async (req, res) => {
  try {
    // Fetch ALL notices from the database
    const allNotices = await notSchema.find({}).sort({ date: -1 }); // Sort by newest first

    // Render the index page and pass the full list of notices
    res.render("index", { notices: allNotices });
  } catch (error) {
    console.error("Error fetching notices for homepage:", error);
    res.render("index", { notices: [] }); // Render with empty array on error
  }
});
router.get("/login", (req, res) => {
  res.render("login");
});
// Add this new route to handle the "All Notices" page
router.get("/notices", fetchnotice(0), (req, res) => {
  res.render("allnotice", { notices: res.locals.notices });
});

router.get("/about", (req, res) => {
  res.render("about");
});
router.get("/admissions", (req, res) => {
  res.render("admissions");
});
router.get("/apply", (req, res) => {
  res.render("applynow");
});
router.get("/contact", (req, res) => {
  res.render("contact");
});
router.post("/contact", (req, res) => {
  var contact = {
    yourname: req.body.yourname,
    email: req.body.email,
    subject: req.body.subject,
    message: req.body.message,
  };
  var regpost = new conschema(contact);
  regpost.save().then(() =>
    //res.redirect("login"))
    res.json("register successfully")
  );
});
// contact delete id
router.get("/delete_2/:id", async (req, res) => {
  try {
    const condata = await conschema.findByIdAndDelete(req.params.id);
    res.redirect("/contacts");
  } catch (err) {
    console.log(err);
  }
});
router.get("/login", (req, res) => {
  res.render("login");
});
router.get("/logout", (req, res) => {
  if (req.session.user && req.cookies.user_sid) {
    res.clearCookie("user_sid");
    res.redirect("/");
  } else {
    res.redirect("/login");
  }
});
router.post("/login", async (req, res) => {
  var email = req.body.email;
  password = req.body.password;
  try {
    const user = await regschema.findOne({ email: email });

    if (!user) {
      res.redirect("/login");
    }
    user.comparePassword(password, (err, match) => {
      if (!match) {
        res.redirect("/login");
      }
    });
    req.session.user = user;
    res.redirect("/dashboard");
  } catch (err) {
    console.log(err);
  }
});
// register create api
router.post("/register", (req, res) => {
  var register = {
    fullname: req.body.fullname,
    rollno: req.body.rollno,
    class: req.body.class,
    email: req.body.email,
    phoneno: req.body.phoneno,
    password: req.body.password,
  };
  var regpost = new regschema(register);
  regpost.save().then(() =>
    //res.redirect("login"))
    res.json("register successfully")
  );
});
// register delete api
router.get("/delete/:id", async (req, res) => {
  try {
    const regdata = await regschema.findByIdAndDelete(req.params.id);
    res.redirect("/view");
  } catch (err) {
    console.log(err);
  }
});
//router edit api
router.get("/edit/:id", async (req, res) => {
  try {
    const regdata = await regschema.findById(req.params.id);
    res.render("dashboard/edit-view", { regdata: regdata });
  } catch (err) {
    console.log(err);
  }
});
router.post("/edit/:id", async (req, res) => {
  const itemID = req.params.id;
  const updateData = {
    fullname: req.body.fullname,
    rollno: req.body.rollno,
    class: req.body.class,
    email: req.body.email,
    phoneno: req.body.phoneno,
    password: req.body.password,
  };
  try {
    const updatedItem = await regschema.findByIdAndUpdate(itemID, updateData, {
      new: true,
    });
    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.redirect("/view");
  } catch (err) {
    res.status(500).json({ message: "Error updating item" });
  }
});

router.get("/dashboard", (req, res) => {
  if (req.session.user && req.cookies.user_sid) {
    res.render("dashboard/index");
  } else {
    res.redirect("/login");
  }
});

router.get("/addassignment", (req, res) => {
  if (req.session.user && req.cookies.user_sid) {
    res.render("dashboard/addassignment");
  } else {
    res.redirect("/login");
  }
});
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./upload"); // Specify the directory to save the uploaded files
  },
  filename: function (req, file, cb) {
    //cb(null,file.originalname); // Use the original file name
    cb(null, uuidv4() + "-" + Date.now() + path.extname(file.originalname));
  },
});
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
  ];
  if (allowedFileTypes.includes(file.mimetype) || file.mimetype === 'text/csv') {
    cb(null, true); // Accept the file
  } else {
    cb(null, false); // Reject the file
  }
};
let upload = multer({ storage, fileFilter });


router.post('/upload-csv', upload.single('csvFile'), async (req, res) => {
    try {
        if (!req.file) {
            console.error('No file uploaded.');
            return res.redirect('/view');
        }

        const filePath = req.file.path;
        const records = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                const normalizedRow = {};
                for (let key in row) {
                    normalizedRow[key.toLowerCase().trim()] = String(row[key]).trim();
                }

                const fullname = normalizedRow.fullname || normalizedRow["full name"] || "";

                if (fullname.length > 0) {
                    const studentRecord = {
                        fullname: fullname,
                        rollno: normalizedRow.rollno,
                        class: normalizedRow.class,
                        email: normalizedRow.email,
                        phoneno: normalizedRow.phoneno,
                        password: normalizedRow.password, // will hash later
                    };
                    records.push(studentRecord);
                } else {
                    console.log("Skipping row due to missing or empty fullname:", row);
                }
            })
            .on('end', async () => {
                try {
                    if (records.length > 0) {
                        // 🔑 Hash each password before saving
                        for (let student of records) {
                            if (student.password) {
                                const salt = await bcrypt.genSalt(10);
                                student.password = await bcrypt.hash(student.password, salt);
                            }
                        }

                        await regschema.insertMany(records);
                        console.log("Inserted records:", records);
                    }
                    fs.unlinkSync(filePath);
                    res.redirect('/view');
                } catch (err) {
                    console.error("Error inserting data", err);
                    fs.unlinkSync(filePath);
                    res.redirect('/view');
                }
            });

    } catch (err) {
        console.error(err);
        res.status(500).send("Something went wrong");
    }
});


router.post("/addassignment", upload.single("img"), (req, res) => {
  var add = {
    subject: req.body.subject,
    title: req.body.title,
    class: req.body.class,
    dueDate: req.body.dueDate,
    description: req.body.description,
    img: req.file.filename,
  };
  var regpost = new addSchema(add);
  regpost.save().then(() =>
    //res.redirect("login"))
    res.json("register successfully")
  );
});
router.get("/edit-assi/:id", async (req, res) => {
  try {
    const conassi = await addSchema.findById(req.params.id);
    res.render("dashboard/edit-assi", { conassi: conassi });
  } catch (err) {
    console.log(err);
  }
});
router.post("/edit-assi/:id", upload.single("img"), async (req, res) => {
  const itemID1 = req.params.id;

  try {
    // Get the existing assignment
    const existingAssignment = await addSchema.findById(itemID1);
    if (!existingAssignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Prepare updated data
    const updateData1 = {
      subject: req.body.subject,
      title: req.body.title,
      class: req.body.class,
      dueDate: req.body.dueDate,
      description: req.body.description,
    };
    if (req.file) {
      // Delete old file if it exists
      if (existingAssignment.img) {
        const oldImagePath = path.join(
          __dirname,
          "..",
          "upload",
          existingAssignment.img
        );
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateData1.img = req.file.filename;
    } else {
      updateData1.img = existingAssignment.img; // keep old image
    }

    // Update in DB
    const updatedItem1 = await addSchema.findByIdAndUpdate(
      itemID1,
      updateData1,
      { new: true }
    );

    if (!updatedItem1) {
      return res.status(404).json({ message: "Item not found after update" });
    }

    res.redirect("/viewassignment");
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating item" });
  }
});

router.get("/addnotice", (req, res) => {
  if (req.session.user && req.cookies.user_sid){
  res.render("dashboard/addnotice");}
else {
    res.redirect("/login");}
});
router.post("/addnotice", upload.single("noticeimg"), (req, res) => {
  var addnotice = {
    title: req.body.title,
    noticeimg: req.file.filename,
    date: req.body.date,
    detail: req.body.detail,
  };
  let regpost = new notSchema(addnotice);
  regpost.save().then(() =>
    //res.redirect("login"))
    res.json("register successfully")
  );
});
router.get("/noticedetail/:id", async (req, res) => {
  try {
    const notice = await notSchema.findById(req.params.id);
    res.render("noticedetail", { notice: notice });
  } catch (err) {
    console.log(err);
  }
});
router.get("/addresult", (req, res) => {
  if (req.session.user && req.cookies.user_sid){
  res.render("dashboard/addresult");}
  else {
    res.redirect("/login");
  }
});
router.get("/edit-view", (req, res) => {
  res.render("dashboard/edit-view");
});
router.get("/view", async (req, res) => {
  if (req.session.user && req.cookies.user_sid){
  try {
    const regdata = await regschema.find({});
    res.render("dashboard/view", { regdata: regdata });
    console.log(regdata);
  } catch (err) {
    console.log(err);
  }}
  else {
    res.redirect("/login");
  }
});
router.get("/contacts", async (req, res) => {
  if (req.session.user && req.cookies.user_sid) {
  try {
    const condata = await conschema.find({});
    res.render("dashboard/contacts", { condata: condata });
    console.log(condata);
  } catch (err) {
    console.log(err);
  }}
  else {
    res.redirect("/login");
  }
});
router.get("/contacts", (req, res) => {
  if (req.session.user && req.cookies.user_sid){
  res.render("dashboard/contacts");}
  else {
    res.redirect("/login");
  }
});
router.get("/viewassignment", async (req, res) => {
  if (req.session.user && req.cookies.user_sid){
  try {
    const conassi = await addSchema.find({});
    res.render("dashboard/viewassignment", { conassi: conassi });
    console.log(conassi);
  } catch (err) {
    console.log(err);
  }}
  else {
    res.redirect("/login");
  }
});
router.get("/sindex", (req, res) => {
  res.render("sdashboard/sindex");
});
router.get("/view-assignments", (req, res) => {
  res.render("sdashboard/view-assignments");
});


router.get("/download-csv", async (req, res) => {
  try {
    const students = await regschema.find({}).lean(); // fetch all students

    if (!students || students.length === 0) {
      return res.status(404).send("No data available to download");
    }

    // Select fields for CSV
    const fields = ["fullname", "rollno", "class", "email", "phoneno", "password"];
    const opts = { fields };

    const parser = new Parser(opts);
    const csv = parser.parse(students);

    res.header("Content-Type", "text/csv");
    res.attachment("students.csv");
    return res.send(csv);
  } catch (err) {
    console.error("Error generating CSV:", err);
    res.status(500).send("Error generating CSV");
  }
});

module.exports = router;
