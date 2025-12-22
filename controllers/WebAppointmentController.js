const {
  checkAndDecodeToken,
  checkAppointmentCreateAccess,
} = require("../middleware/webmiddlewares");
const { createAppointmentForWeb } = require("../service/AppointmentService");

const WebAppointmentRouter = require("express").Router();

WebAppointmentRouter.post(
  "/create",
  checkAndDecodeToken,
  checkAppointmentCreateAccess,
  createAppointmentForWeb
);

module.exports = WebAppointmentRouter;
