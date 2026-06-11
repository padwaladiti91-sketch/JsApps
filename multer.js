const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    if (file.fieldname === "photo") {
      cb(null, "uploads/photos");
    }

    else if (file.fieldname === "signature") {
      cb(null, "uploads/signatures");
    }

    else if (file.fieldname === "document") {
      cb(null, "uploads/documents");
    }
  },

  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + file.originalname;

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {

  const allowedImage =
    /jpg|jpeg|png/;

  const allowedDoc =
    /pdf|jpg|jpeg|png/;

  const ext =
    path.extname(file.originalname).toLowerCase();

  if (
    file.fieldname === "photo" ||
    file.fieldname === "signature"
  ) {

    if (allowedImage.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG JPEG PNG allowed"));
    }
  }

  else if (file.fieldname === "document") {

    if (allowedDoc.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF JPG PNG allowed"));
    }
  }
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;