const permission = {
  appointment: {
    create: ["admin", "manager", "receptionist"],
    readAll: ["admin", "manager", "receptionist", "doctor"],
    read: ["admin", "manager", "receptionist", "doctor", "patient"],
    update: ["admin", "manager", "receptionist"],
    delete: ["admin", "manager"],
  },
};

module.exports = permission;
