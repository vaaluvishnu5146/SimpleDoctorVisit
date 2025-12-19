// Create a Mongoose schema for Appointment
const mongoose = require("mongoose");

// {
//   "patientId": "63a1f0e8b5d6c2a1e4f8a456",
//   "doctorId": "63a1f0e8b5d6c2a1e4f8a123",
//   "appointmentDate": "2024-07-15T10:00:00Z",
//   "status": "scheduled",
//   "notes": "Regular check-up"
// }
const AppointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      trim: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      trim: true,
    },
    appointmentDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["scheduled", "completed", "canceled", "no-show"],
      default: "scheduled",
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", AppointmentSchema);
