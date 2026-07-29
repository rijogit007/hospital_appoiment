/* 
=========================================
CAREPLUS HOSPITAL - LOCALSTORAGE DATA STORE
=========================================
*/

(function() {
  // SVG avatars representing doctors to avoid placeholders
  const doctorAvatars = {
    male1: `<svg viewBox="0 0 100 100" class="w-100 h-100"><rect width="100" height="100" fill="#CAF0F8"/><circle cx="50" cy="40" r="22" fill="#00B4D8"/><path d="M20 85 C 20 60, 80 60, 80 85 Z" fill="#0077B6"/><rect x="42" y="55" width="16" height="15" fill="#E0F7FA"/><rect x="40" y="70" width="20" height="15" fill="#0096B4"/><circle cx="50" cy="72" r="3" fill="#FFF"/></svg>`,
    male2: `<svg viewBox="0 0 100 100" class="w-100 h-100"><rect width="100" height="100" fill="#CAF0F8"/><circle cx="50" cy="40" r="22" fill="#48CAE4"/><path d="M20 85 C 20 60, 80 60, 80 85 Z" fill="#0096B4"/><rect x="42" y="55" width="16" height="15" fill="#E0F7FA"/><rect x="38" y="70" width="24" height="15" fill="#0077B6"/><circle cx="48" cy="75" r="2" fill="#FFF"/><circle cx="52" cy="75" r="2" fill="#FFF"/></svg>`,
    female1: `<svg viewBox="0 0 100 100" class="w-100 h-100"><rect width="100" height="100" fill="#CAF0F8"/><circle cx="50" cy="42" r="20" fill="#90E0EF"/><path d="M20 85 C 20 65, 80 65, 80 85 Z" fill="#00B4D8"/><path d="M35 30 Q 50 15, 65 30 Q 50 25, 35 30" fill="#0077B6"/><rect x="43" y="55" width="14" height="15" fill="#E0F7FA"/><rect x="39" y="70" width="22" height="15" fill="#48CAE4"/><circle cx="50" cy="73" r="2.5" fill="#FFF"/></svg>`,
    female2: `<svg viewBox="0 0 100 100" class="w-100 h-100"><rect width="100" height="100" fill="#CAF0F8"/><circle cx="50" cy="42" r="20" fill="#00B4D8"/><path d="M20 85 C 20 65, 80 65, 80 85 Z" fill="#0077B6"/><path d="M30 35 C 30 20, 70 20, 70 35 C 70 35, 30 35, 30 35" fill="#03045E"/><rect x="44" y="56" width="12" height="15" fill="#E0F7FA"/><rect x="41" y="71" width="18" height="15" fill="#90E0EF"/></svg>`,
  };

  const defaultDoctors = [
    {
      doctor_id: "doc1",
      doctor_name: "Dr. John Smith",
      specialization: "Cardiology",
      qualification: "MD, FACC",
      experience: "12 Years",
      available_days: "Monday - Friday",
      available_time: "09:00 AM - 01:00 PM",
      fee: 150,
      languages: "English, Spanish",
      rating: "4.9",
      avatar: doctorAvatars.male1
    },
    {
      doctor_id: "doc2",
      doctor_name: "Dr. Sarah Wilson",
      specialization: "Dermatology",
      qualification: "MD, FAAD",
      experience: "8 Years",
      available_days: "Tuesday, Thursday",
      available_time: "02:00 PM - 06:00 PM",
      fee: 120,
      languages: "English, French",
      rating: "4.8",
      avatar: doctorAvatars.female1
    },
    {
      doctor_id: "doc3",
      doctor_name: "Dr. David Brown",
      specialization: "Neurology",
      qualification: "MD, PhD",
      experience: "15 Years",
      available_days: "Monday - Wednesday",
      available_time: "10:00 AM - 02:00 PM",
      fee: 200,
      languages: "English, German",
      rating: "4.9",
      avatar: doctorAvatars.male2
    },
    {
      doctor_id: "doc4",
      doctor_name: "Dr. Emily Clark",
      specialization: "Pediatrics",
      qualification: "MD, FAAP",
      experience: "10 Years",
      available_days: "Monday - Friday",
      available_time: "08:00 AM - 12:00 PM",
      fee: 100,
      languages: "English",
      rating: "4.7",
      avatar: doctorAvatars.female2
    },
    {
      doctor_id: "doc5",
      doctor_name: "Dr. Michael Johnson",
      specialization: "Orthopedics",
      qualification: "MS, MCh (Ortho)",
      experience: "14 Years",
      available_days: "Wednesday, Friday",
      available_time: "01:00 PM - 05:00 PM",
      fee: 180,
      languages: "English",
      rating: "4.8",
      avatar: doctorAvatars.male1
    },
    {
      doctor_id: "doc6",
      doctor_name: "Dr. Sophia Lee",
      specialization: "Gynecology",
      qualification: "MD, IBCLC",
      experience: "11 Years",
      available_days: "Tuesday - Friday",
      available_time: "09:00 AM - 02:00 PM",
      fee: 160,
      languages: "English, Korean",
      rating: "4.9",
      avatar: doctorAvatars.female1
    },
    {
      doctor_id: "doc7",
      doctor_name: "Dr. James Miller",
      specialization: "ENT Specialist",
      qualification: "MS (Otolaryngology)",
      experience: "9 Years",
      available_days: "Monday - Thursday",
      available_time: "03:00 PM - 07:00 PM",
      fee: 110,
      languages: "English",
      rating: "4.6",
      avatar: doctorAvatars.male2
    },
    {
      doctor_id: "doc8",
      doctor_name: "Dr. Olivia White",
      specialization: "Dentistry",
      qualification: "DDS, Orthodontist",
      experience: "7 Years",
      available_days: "Monday - Friday",
      available_time: "09:00 AM - 05:00 PM",
      fee: 90,
      languages: "English, Spanish",
      rating: "4.8",
      avatar: doctorAvatars.female2
    }
  ];

  const defaultAppointments = [
    {
      appointment_id: "app101",
      patient_name: "Robert Downey",
      patient_age: "48",
      patient_gender: "Male",
      patient_phone: "9876543210",
      patient_email: "robert@rdj.com",
      patient_address: "10880 Malibu Point, CA",
      doctor_id: "doc1",
      department: "Cardiology",
      appointment_date: "2026-07-15",
      appointment_time: "10:30 AM",
      symptoms: "Mild chest tightness and high heart rate during workouts",
      status: "Confirmed"
    },
    {
      appointment_id: "app102",
      patient_name: "Emma Watson",
      patient_age: "32",
      patient_gender: "Female",
      patient_phone: "8765432109",
      patient_email: "emma@watson.com",
      patient_address: "Flat 4B, London, UK",
      doctor_id: "doc2",
      department: "Dermatology",
      appointment_date: "2026-07-18",
      appointment_time: "03:00 PM",
      symptoms: "Allergic skin rash on arms",
      status: "Pending"
    },
    {
      appointment_id: "app103",
      patient_name: "Bruce Banner",
      patient_age: "45",
      patient_gender: "Male",
      patient_phone: "7654321098",
      patient_email: "bruce@avengers.org",
      patient_address: "Gamma Lab, NM",
      doctor_id: "doc3",
      department: "Neurology",
      appointment_date: "2026-07-20",
      appointment_time: "11:00 AM",
      symptoms: "Frequent headaches and anger management issues",
      status: "Confirmed"
    }
  ];

  const defaultUsers = [
    {
      email: "admin@careplus.com",
      password: "admin123",
      role: "admin",
      name: "Super Administrator"
    },
    {
      email: "patient@careplus.com",
      password: "patient123",
      role: "patient",
      name: "John Doe"
    }
  ];

  const defaultContacts = [
    {
      contact_id: "con1",
      name: "Alice Smith",
      email: "alice@gmail.com",
      phone: "9123456780",
      subject: "Inquiry about MRI scan cost",
      message: "Hello, could you please let me know the cost of a full body MRI and availability?"
    }
  ];

  // Initialize LocalStorage Collections
  function initStore() {
    if (!localStorage.getItem("cp_doctors")) {
      localStorage.setItem("cp_doctors", JSON.stringify(defaultDoctors));
    }
    if (!localStorage.getItem("cp_appointments")) {
      localStorage.setItem("cp_appointments", JSON.stringify(defaultAppointments));
    }
    if (!localStorage.getItem("cp_users")) {
      localStorage.setItem("cp_users", JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem("cp_contacts")) {
      localStorage.setItem("cp_contacts", JSON.stringify(defaultContacts));
    }
  }

  // Create namespaces
  window.CarePlusDB = {
    init: initStore,
    
    // Doctors API
    getDoctors: function() {
      return JSON.parse(localStorage.getItem("cp_doctors")) || [];
    },
    saveDoctor: function(doc) {
      const docs = this.getDoctors();
      if (!doc.doctor_id) {
        doc.doctor_id = "doc" + (docs.length + 1);
        doc.avatar = doc.gender === "Female" ? doctorAvatars.female1 : doctorAvatars.male1;
        docs.push(doc);
      } else {
        const idx = docs.findIndex(d => d.doctor_id === doc.doctor_id);
        if (idx !== -1) docs[idx] = doc;
      }
      localStorage.setItem("cp_doctors", JSON.stringify(docs));
      return doc;
    },
    deleteDoctor: function(id) {
      let docs = this.getDoctors();
      docs = docs.filter(d => d.doctor_id !== id);
      localStorage.setItem("cp_doctors", JSON.stringify(docs));
    },

    // Appointments API
    getAppointments: function() {
      return JSON.parse(localStorage.getItem("cp_appointments")) || [];
    },
    addAppointment: function(app) {
      const apps = this.getAppointments();
      app.appointment_id = "app" + (apps.length + 101);
      app.status = app.status || "Pending";
      apps.push(app);
      localStorage.setItem("cp_appointments", JSON.stringify(apps));
      return app;
    },
    updateAppointmentStatus: function(id, status) {
      const apps = this.getAppointments();
      const idx = apps.findIndex(a => a.appointment_id === id);
      if (idx !== -1) {
        apps[idx].status = status;
        localStorage.setItem("cp_appointments", JSON.stringify(apps));
        return true;
      }
      return false;
    },
    deleteAppointment: function(id) {
      let apps = this.getAppointments();
      apps = apps.filter(a => a.appointment_id !== id);
      localStorage.setItem("cp_appointments", JSON.stringify(apps));
    },

    // Authentication API
    getUsers: function() {
      return JSON.parse(localStorage.getItem("cp_users")) || [];
    },
    registerPatient: function(user) {
      const users = this.getUsers();
      if (users.find(u => u.email === user.email)) {
        return { success: false, message: "Email is already registered!" };
      }
      user.role = "patient";
      users.push(user);
      localStorage.setItem("cp_users", JSON.stringify(users));
      return { success: true };
    },
    authenticateUser: function(email, password) {
      const users = this.getUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (user) {
        localStorage.setItem("cp_current_session", JSON.stringify(user));
        return { success: true, role: user.role, name: user.name };
      }
      return { success: false, message: "Invalid email or password!" };
    },
    getCurrentSession: function() {
      return JSON.parse(localStorage.getItem("cp_current_session")) || null;
    },
    logout: function() {
      localStorage.removeItem("cp_current_session");
    },

    // Contacts API
    getContacts: function() {
      return JSON.parse(localStorage.getItem("cp_contacts")) || [];
    },
    addContact: function(con) {
      const cons = this.getContacts();
      con.contact_id = "con" + (cons.length + 1);
      cons.push(con);
      localStorage.setItem("cp_contacts", JSON.stringify(cons));
      return con;
    }
  };

  // Run initialization
  window.CarePlusDB.init();
})();
