/* BoloSaathi BoloForm - demo form scenarios.
 * Each scenario is a real everyday Indian form turned into spoken questions.
 * Fields are asked one at a time, answers are validated, then read back
 * for an explicit voice confirmation before "submit".
 */
const SCENARIOS = [
  {
    id: "doctor",
    emoji: "\u{1F3E5}",
    name: { hi: "Doctor ki appointment", en: "Doctor appointment" },
    desc: {
      hi: "Sarkari aspatal mein OPD appointment book karein",
      en: "Book an OPD appointment at a government hospital",
    },
    confirm: {
      hi: "Aapki appointment request taiyaar hai.",
      en: "Your appointment request is ready.",
    },
    fields: [
      {
        key: "patient_name", type: "name",
        label: { hi: "Mareez ka naam", en: "Patient name" },
        ask: { hi: "Mareez ka poora naam kya hai?", en: "What is the patient's full name?" },
        hint: { hi: "Jaise: Ramesh Kumar Sharma", en: "For example: Ramesh Kumar Sharma" },
      },
      {
        key: "age", type: "number",
        label: { hi: "Umra", en: "Age" },
        ask: { hi: "Mareez ki umra kya hai?", en: "What is the patient's age?" },
        hint: { hi: "Sirf number boliye, jaise paintalees", en: "Say just the number, like forty five" },
        min: 0, max: 120,
      },
      {
        key: "department", type: "choice",
        label: { hi: "Vibhaag", en: "Department" },
        ask: { hi: "Kis vibhaag mein appointment chahiye?", en: "Which department do you need?" },
        hint: { hi: "Physician, kaan-naak-gala, aankh, daant, ya haddi", en: "Physician, ENT, eye, dental, or bone" },
        choices: [
          { id: "physician", hi: "General physician", en: "General physician", keys: ["physician", "general", "daktar", "doctor", "fizishan"] },
          { id: "ent", hi: "Kaan-naak-gala (ENT)", en: "ENT", keys: ["ent", "kaan", "naak", "gala", "ear", "nose", "throat"] },
          { id: "eye", hi: "Aankh", en: "Eye", keys: ["aankh", "eye", "ankh", "nayan"] },
          { id: "dental", hi: "Daant", en: "Dental", keys: ["daant", "dant", "dental", "teeth", "tooth"] },
          { id: "ortho", hi: "Haddi (Ortho)", en: "Orthopaedic", keys: ["haddi", "ortho", "bone", "hadi"] },
        ],
      },
      {
        key: "visit_date", type: "date",
        label: { hi: "Aane ki tareekh", en: "Visit date" },
        ask: { hi: "Kis tareekh ko aana chahenge? Kal ya parso bhi bol sakte hain.", en: "Which date would you like to come? You can also say tomorrow." },
        hint: { hi: "Jaise: kal, ya 15 December", en: "For example: tomorrow, or 15 December" },
      },
      {
        key: "phone", type: "phone",
        label: { hi: "Mobile number", en: "Mobile number" },
        ask: { hi: "Das ankon ka mobile number boliye.", en: "Please say your ten digit mobile number." },
        hint: { hi: "Ek-ek ank bol sakte hain", en: "You can say the digits one by one" },
      },
    ],
  },
  {
    id: "complaint",
    emoji: "\u{1F3D9}",
    name: { hi: "Nagar nigam shikayat", en: "Municipal complaint" },
    desc: {
      hi: "Streetlight, kuda ya paani ki leakage ki shikayat darj karein",
      en: "Report a streetlight, garbage or water-leak issue",
    },
    confirm: {
      hi: "Aapki shikayat darj karne ke liye taiyaar hai.",
      en: "Your complaint is ready to be registered.",
    },
    fields: [
      {
        key: "name", type: "name",
        label: { hi: "Aapka naam", en: "Your name" },
        ask: { hi: "Aapka poora naam kya hai?", en: "What is your full name?" },
        hint: { hi: "Jaise: Sita Devi", en: "For example: Sita Devi" },
      },
      {
        key: "issue", type: "choice",
        label: { hi: "Shikayat ka type", en: "Complaint type" },
        ask: { hi: "Kya samasya hai? Streetlight, kuda, paani leakage ya sadak ka gaddha?", en: "What is the problem? Streetlight, garbage, water leak, or a pothole?" },
        hint: { hi: "Ek chunein: streetlight, kuda, leakage, gaddha", en: "Pick one: streetlight, garbage, leak, pothole" },
        choices: [
          { id: "streetlight", hi: "Streetlight kharab", en: "Streetlight not working", keys: ["streetlight", "light", "batt", "batti", "lamp"] },
          { id: "garbage", hi: "Kuda nahi uthaya", en: "Garbage not collected", keys: ["kuda", "kooda", "garbage", "kachra", "gandagi"] },
          { id: "leak", hi: "Paani ki leakage", en: "Water leak", keys: ["leak", "leakage", "paani", "pani", "water", "pipe"] },
          { id: "pothole", hi: "Sadak par gaddha", en: "Pothole on road", keys: ["gaddha", "gadda", "pothole", "sadak", "road"] },
        ],
      },
      {
        key: "location", type: "text",
        label: { hi: "Jagah / ward", en: "Location / ward" },
        ask: { hi: "Samasya kis jagah hai? Mohalla, gali ya ward number boliye.", en: "Where is the problem? Say the locality, street or ward number." },
        hint: { hi: "Jaise: Gandhi Nagar, gali number 4", en: "For example: Gandhi Nagar, street number 4" },
      },
      {
        key: "details", type: "text",
        label: { hi: "Thodi detail", en: "Some detail" },
        ask: { hi: "Samasya ke baare mein thoda aur bataiye.", en: "Tell me a little more about the problem." },
        hint: { hi: "Ek-do line kaafi hai", en: "One or two lines is enough" },
      },
      {
        key: "phone", type: "phone",
        label: { hi: "Mobile number", en: "Mobile number" },
        ask: { hi: "Das ankon ka mobile number boliye, taaki update mil sake.", en: "Say your ten digit mobile number so you can get updates." },
        hint: { hi: "Ek-ek ank bol sakte hain", en: "You can say the digits one by one" },
      },
    ],
  },
  {
    id: "scholarship",
    emoji: "\u{1F393}",
    name: { hi: "Scholarship registration", en: "Scholarship registration" },
    desc: {
      hi: "Chhatravritti ke liye basic registration",
      en: "Basic registration for a scholarship",
    },
    confirm: {
      hi: "Aapka scholarship registration taiyaar hai.",
      en: "Your scholarship registration is ready.",
    },
    fields: [
      {
        key: "student_name", type: "name",
        label: { hi: "Vidyaarthi ka naam", en: "Student name" },
        ask: { hi: "Vidyaarthi ka poora naam kya hai?", en: "What is the student's full name?" },
        hint: { hi: "Jaise: Anjali Verma", en: "For example: Anjali Verma" },
      },
      {
        key: "level", type: "choice",
        label: { hi: "Padhaai ka star", en: "Study level" },
        ask: { hi: "Vidyaarthi kis star par padhta hai?", en: "What level is the student studying at?" },
        hint: { hi: "School (9-10), school (11-12), ya college", en: "School (9-10), school (11-12), or college" },
        choices: [
          { id: "school910", hi: "School (9-10)", en: "School (class 9-10)", keys: ["nau", "das", "ninth", "tenth", "9", "10", "school nau", "school das"] },
          { id: "school1112", hi: "School (11-12)", en: "School (class 11-12)", keys: ["gyarah", "barah", "eleventh", "twelfth", "11", "12"] },
          { id: "college", hi: "College", en: "College", keys: ["college", "ba", "bsc", "bcom", "graduation", "degree"] },
        ],
      },
      {
        key: "income", type: "number",
        label: { hi: "Saalaana aay (rs)", en: "Annual family income (rs)" },
        ask: { hi: "Parivaar ki saalaana aay kitni hai? Rupaye mein boliye.", en: "What is the annual family income? Say it in rupees." },
        hint: { hi: "Jaise: assi hazaar, ya dedh lakh", en: "For example: eighty thousand, or one and a half lakh" },
        min: 0, max: 100000000,
      },
      {
        key: "phone", type: "phone",
        label: { hi: "Mobile number", en: "Mobile number" },
        ask: { hi: "Das ankon ka mobile number boliye.", en: "Please say your ten digit mobile number." },
        hint: { hi: "Ek-ek ank bol sakte hain", en: "You can say the digits one by one" },
      },
    ],
  },
];
