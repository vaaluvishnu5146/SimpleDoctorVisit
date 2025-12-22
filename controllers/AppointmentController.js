const checkAppointmentPermission = require("../middleware/appointment");
const {
  checkAppointmentCreateAccess,
} = require("../middleware/webmiddlewares");
const {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  createAppointmentForWeb,
} = require("../service/AppointmentService");

// Create a Appointment Controller including Create, Read, Update, Delete functions for Appointments
const AppointmentRouter = require("express").Router();

const checkCreatePermission = checkAppointmentPermission("create");
const checkReadAllPermission = checkAppointmentPermission("readAll");
const checkReadPermission = checkAppointmentPermission("read");
const checkUpdatePermission = checkAppointmentPermission("update");
const checkDeletePermission = checkAppointmentPermission("delete");

AppointmentRouter.post("/create", checkCreatePermission, createAppointment);

AppointmentRouter.post(
  "/app/create",
  checkAppointmentCreateAccess,
  createAppointmentForWeb
);

AppointmentRouter.get("/all", checkReadAllPermission, getAllAppointments);

AppointmentRouter.get("/byId/:id", checkReadPermission, getAppointmentById);

AppointmentRouter.patch("/:id", checkUpdatePermission, updateAppointment);

AppointmentRouter.delete("/:id", checkDeletePermission, deleteAppointment);

module.exports = AppointmentRouter;
