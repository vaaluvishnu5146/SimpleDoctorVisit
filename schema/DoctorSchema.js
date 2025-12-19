// Create a Mongoose schema for Doctor
const mongoose = require("mongoose");

// {
//   "userId": "63a1f0e8b5d6c2a1e4f8a123",
//   "specialization": "Cardiologist",
//   "availability": [
//     {
//       "day": "Monday",
//       "slots": ["09:00-11:00", "14:00-16:00"]
//     },
//     {
//       "day": "Wednesday",
//       "slots": ["10:00-12:00", "15:00-17:00"]
//     }
//   ]
// }
const DoctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      trim: true,
    },
    specialization: {
      type: String,
      required: true,
      trim: true,
    },
    availability: [
      {
        day: {
          type: String,
          required: true,
          trim: true,
        },
        slots: [
          {
            type: String,
            required: true,
            trim: true,
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", DoctorSchema);
