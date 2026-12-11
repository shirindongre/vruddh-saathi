/* Generated data. Edit carefully or use tools/refresh_schemes.py to review changes. */
window.SCHEMES_DATA = {
 "meta": {
  "generatedAt": "2026-12-11",
  "staleAfterDays": 90,
  "procedures": [
   [
    "any",
    "Anything / not sure"
   ],
   [
    "heart",
    "Heart"
   ],
   [
    "cancer",
    "Cancer"
   ],
   [
    "kidney",
    "Kidney & dialysis"
   ],
   [
    "joints",
    "Knee / hip / joints"
   ],
   [
    "eye",
    "Eyes (cataract etc.)"
   ],
   [
    "brain",
    "Brain & nerves"
   ],
   [
    "aids",
    "Hearing, teeth & walking aids"
   ],
   [
    "general",
    "General hospital stay"
   ],
   [
    "checkup",
    "Check-ups & screening"
   ]
  ]
 },
 "schemes": [
  {
   "id": "pmjay-vay-vandana",
   "name": "Ayushman Vay Vandana Card (AB PM-JAY, age 70+)",
   "level": "Central",
   "minAge": 70,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids"
   ],
   "conditional": false,
   "headline": "Free hospital treatment up to ₹5 lakh a year for everyone aged 70 or more, whatever your income.",
   "benefit": "Cashless cover of up to ₹5 lakh per year at empanelled government and private hospitals for 1,900+ procedures (heart, cancer, kidney, joint replacement, brain surgery, ICU and more). Pre-existing illnesses are covered from day one. If your family is already in PM-JAY, 70+ members get an extra top-up of ₹5 lakh for themselves.",
   "eligibility": "Indian citizens aged 70 or above. No income limit. Aadhaar-based age check. If you have CGHS, ECHS or Ayushman CAPF you must choose one of them or PM-JAY; ESIC and private insurance can continue alongside.",
   "apply": [
    "Go to an empanelled hospital's Ayushman Mitra desk, or visit beneficiary.nha.gov.in.",
    "Aadhaar is checked to confirm that you are 70+; an OTP comes to your Aadhaar-linked mobile.",
    "You get a separate Vay Vandana card in your own name."
   ],
   "documents": [
    "Aadhaar card",
    "Mobile number linked to Aadhaar",
    "Existing PM-JAY card (if your family has one)"
   ],
   "helpline": "14555",
   "site": "https://beneficiary.nha.gov.in",
   "note": "Delhi and Odisha started the 70+ cover in 2025. West Bengal had not joined as of the last report we read, so check the status locally if you live there.",
   "sources": [
    {
     "label": "PIB: Cabinet approval for 70+ cover",
     "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053881"
    },
    {
     "label": "National Health Authority beneficiary portal",
     "url": "https://beneficiary.nha.gov.in"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "pmjay-family",
   "name": "Ayushman Bharat PM-JAY (family cover, any age)",
   "level": "Central",
   "minAge": 0,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids"
   ],
   "conditional": true,
   "headline": "₹5 lakh a year of free hospital cover for families on the government's eligibility list.",
   "benefit": "Cashless treatment up to ₹5 lakh per family per year at empanelled hospitals. Works at any age.",
   "eligibility": "Depends on your family being on the government's eligibility (SECC-based) list or a state's expanded list. Check your name on the official portal.",
   "apply": [
    "Check eligibility at mera.pmjay.gov.in or call 14555.",
    "Visit an Ayushman Mitra desk at an empanelled hospital or a Common Service Centre with your Aadhaar.",
    "Get your Ayushman card."
   ],
   "documents": [
    "Aadhaar card",
    "Ration card or other family ID"
   ],
   "helpline": "14555",
   "site": "https://mera.pmjay.gov.in",
   "note": "If you are 70 or older you may not need a family listing at all: the Vay Vandana card above covers you regardless.",
   "sources": [
    {
     "label": "PM-JAY eligibility check",
     "url": "https://mera.pmjay.gov.in"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "cghs",
   "name": "CGHS: Central Government Health Scheme",
   "level": "Central (employment-linked)",
   "minAge": 0,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids",
    "checkup"
   ],
   "conditional": true,
   "headline": "Health care for central government employees and pensioners and their families.",
   "benefit": "Outpatient care, medicines, tests and hospital treatment at CGHS wellness centres and empanelled hospitals.",
   "eligibility": "Retired or serving central government employees and eligible dependants. At age 70+, you pick either CGHS or PM-JAY, not both.",
   "apply": [
    "Apply through your pension office or your department using the CGHS portal (cghs.gov.in).",
    "Pay the one-time or annual contribution set for your pay level."
   ],
   "documents": [
    "Pension payment order (PPO) or service ID",
    "Aadhaar",
    "Family details"
   ],
   "helpline": "",
   "site": "https://cghs.gov.in",
   "note": "Only relevant if you or your spouse worked for the central government.",
   "sources": [
    {
     "label": "PIB: 70+ cover and choosing between schemes",
     "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053881"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "echs",
   "name": "ECHS: Ex-Servicemen Contributory Health Scheme",
   "level": "Central (employment-linked)",
   "minAge": 0,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids",
    "checkup"
   ],
   "conditional": true,
   "headline": "Cashless care for armed-forces pensioners and their dependants.",
   "benefit": "Treatment at ECHS polyclinics and empanelled hospitals across the country.",
   "eligibility": "Ex-servicemen who draw a pension, and their dependants. At 70+, choose either ECHS or PM-JAY.",
   "apply": [
    "Apply at your nearest ECHS polyclinic with your discharge book and PPO."
   ],
   "documents": [
    "Discharge book / PPO",
    "Aadhaar"
   ],
   "helpline": "",
   "site": "https://echs.gov.in",
   "note": "Only relevant if you or your spouse served in the armed forces.",
   "sources": [
    {
     "label": "PIB: 70+ cover and choosing between schemes",
     "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053881"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "esic",
   "name": "ESIC: Employees' State Insurance",
   "level": "Central (employment-linked)",
   "minAge": 0,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids",
    "checkup"
   ],
   "conditional": true,
   "headline": "Medical care for insured workers and their families. Can run alongside the 70+ PM-JAY card.",
   "benefit": "Medical care through ESIC dispensaries and hospitals.",
   "eligibility": "Workers insured under ESI and their dependants. A 70+ person may keep ESIC and also hold the PM-JAY Vay Vandana card.",
   "apply": [
    "Ask your employer or visit the nearest ESIC branch office."
   ],
   "documents": [
    "ESIC insurance number",
    "Aadhaar"
   ],
   "helpline": "",
   "site": "https://www.esic.gov.in",
   "note": "Only relevant if you were an ESI-insured worker.",
   "sources": [
    {
     "label": "PIB: 70+ cover and choosing between schemes",
     "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053881"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "rvy",
   "name": "Rashtriya Vayoshri Yojana: free aids for senior citizens",
   "level": "Central",
   "minAge": 60,
   "gender": "any",
   "states": [],
   "procedures": [
    "aids",
    "eye"
   ],
   "conditional": true,
   "headline": "Free walking sticks, walkers, wheelchairs, hearing aids, spectacles and dentures for seniors in need.",
   "benefit": "Free physical aids and assisted-living devices: walking sticks, elbow crutches, walkers, tripods, hearing aids, artificial dentures, spectacles, wheelchairs, commode chairs, knee braces, spinal supports, cervical collars, foot-care kits and more.",
   "eligibility": "Senior citizens (60+) who are below the poverty line or earn no more than ₹15,000 a month, and who have an age-related problem such as low vision, hearing loss, missing teeth or difficulty walking.",
   "apply": [
    "Camps are organised by the Ministry of Social Justice with ALIMCO and your district social welfare office. Ask the District Social Welfare Officer when the next camp is."
   ],
   "documents": [
    "Aadhaar",
    "BPL card or income proof",
    "Age proof",
    "Passport-size photographs"
   ],
   "helpline": "14567",
   "site": "https://socialjustice.gov.in",
   "note": "14567 is the national Elder Helpline run by the Ministry of Social Justice, useful for finding the nearest camp.",
   "sources": [
    {
     "label": "PIB: Rashtriya Vayoshri Yojana",
     "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=1806506"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "nphce",
   "name": "NPHCE: National Programme for Health Care of the Elderly",
   "level": "Central / State",
   "minAge": 60,
   "gender": "any",
   "states": [],
   "procedures": [
    "checkup",
    "general",
    "joints",
    "eye"
   ],
   "conditional": false,
   "headline": "Check-ups, treatment and rehabilitation for older people in government hospitals, close to home.",
   "benefit": "Health promotion, preventive care, outpatient and inpatient treatment of age-related illnesses, day care, rehabilitation and home-based care. District hospitals have a dedicated geriatric ward; there are Regional Geriatric Centres in 19 medical colleges.",
   "eligibility": "Older people (60+). Services are delivered through government facilities, so no insurance card is needed.",
   "apply": [
    "Visit the geriatric clinic at your district hospital, or your nearest Ayushman Arogya Mandir / Health & Wellness Centre, and ask for the elderly (geriatric) OPD."
   ],
   "documents": [
    "Aadhaar or any ID",
    "Old prescriptions and reports"
   ],
   "helpline": "",
   "site": "https://dghs.mohfw.gov.in/national-programme-for-the-health-care-of-the-elderly.php",
   "note": "Availability of specific services varies from district to district.",
   "sources": [
    {
     "label": "DGHS: NPHCE",
     "url": "https://dghs.mohfw.gov.in/national-programme-for-the-health-care-of-the-elderly.php"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": false
  },
  {
   "id": "psu-mediclaim",
   "name": "Senior-citizen mediclaim from public-sector insurers (paid)",
   "level": "Insurance (you pay a premium)",
   "minAge": 60,
   "gender": "any",
   "states": [],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids"
   ],
   "conditional": true,
   "headline": "Not free, but government-owned insurers sell mediclaim policies for seniors, renewable for life.",
   "benefit": "Hospital cover for older people from companies such as New India Assurance, National Insurance and United India. Cover amounts, waiting periods and premiums differ. One published example is about ₹24,700 a year before tax for ₹5 lakh cover at age 60-65 in a metro zone.",
   "eligibility": "Entry ages and limits differ by insurer (for example New India covers entry at 60-80; United India's new entry closes at 65). Pre-existing illnesses usually have a waiting period.",
   "apply": [
    "Compare the policies on each insurer's own website or visit a branch.",
    "Ask about waiting periods for existing illnesses before you buy."
   ],
   "documents": [
    "Age proof",
    "Medical history",
    "Aadhaar / PAN"
   ],
   "helpline": "",
   "site": "https://www.newindia.co.in",
   "note": "Premiums and entry ages change often. Treat the figures above as an example, not a quote.",
   "sources": [
    {
     "label": "Summary of senior policies",
     "url": "https://www.bestworstinsurance.com/in/senior-health/government-schemes"
    }
   ],
   "lastVerified": "2026-12-11",
   "needsRecheck": true
  },
  {
   "id": "mjpjay",
   "name": "Mahatma Jyotirao Phule Jan Arogya Yojana (Maharashtra)",
   "level": "State",
   "minAge": 0,
   "gender": "any",
   "states": [
    "Maharashtra"
   ],
   "procedures": [
    "general",
    "heart",
    "cancer",
    "kidney",
    "joints",
    "eye",
    "brain",
    "aids"
   ],
   "conditional": true,
   "headline": "Maharashtra's own cashless hospital scheme for eligible families, run alongside PM-JAY.",
   "benefit": "Cashless treatment for listed surgeries and therapies at empanelled hospitals in Maharashtra. Recent reports say the cover has been aligned with PM-JAY's ₹5 lakh per family.",
   "eligibility": "Families holding certain ration cards or listed by the state. Rules have been changing, so confirm locally.",
   "apply": [
    "Ask at your nearest empanelled hospital's Arogya Mitra desk or the district civil surgeon's office."
   ],
   "documents": [
    "Aadhaar",
    "Ration card",
    "Domicile or income proof"
   ],
   "helpline": "",
   "site": "https://www.jeevandayee.gov.in",
   "note": "Listed from general knowledge, not yet re-checked against the official site. Verify details with the Arogya Mitra desk.",
   "sources": [
    {
     "label": "Official scheme site",
     "url": "https://www.jeevandayee.gov.in"
    }
   ],
   "lastVerified": "2026-01-01",
   "needsRecheck": true
  },
  {
   "id": "npcbvi",
   "name": "Free cataract surgery (NPCB&VI)",
   "level": "Central / State",
   "minAge": 50,
   "gender": "any",
   "states": [],
   "procedures": [
    "eye"
   ],
   "conditional": false,
   "headline": "Cataract operations in government hospitals and partner eye hospitals, free or at very low cost.",
   "benefit": "Cataract screening and surgery, often with an intra-ocular lens, at district hospitals, medical-college eye departments and recognised NGO eye hospitals.",
   "eligibility": "Open to people with cataract, especially those aged 50+. Some centres give priority to low-income patients.",
   "apply": [
    "Ask for the eye (ophthalmology) OPD at your district hospital, or call the Elder Helpline 14567 for the nearest centre."
   ],
   "documents": [
    "Aadhaar or any ID",
    "Old eye prescription if any"
   ],
   "helpline": "14567",
   "site": "https://npcbvi.mohfw.gov.in",
   "note": "Listed from general knowledge, not yet re-checked against the official site.",
   "sources": [
    {
     "label": "NPCB&VI",
     "url": "https://npcbvi.mohfw.gov.in"
    }
   ],
   "lastVerified": "2026-01-01",
   "needsRecheck": true
  },
  {
   "id": "npncd",
   "name": "Free check-ups for diabetes, blood pressure and cancers (NP-NCD screening)",
   "level": "Central / State",
   "minAge": 30,
   "gender": "any",
   "states": [],
   "procedures": [
    "checkup",
    "cancer",
    "heart"
   ],
   "conditional": false,
   "headline": "Regular free screening at your local Ayushman Arogya Mandir. Women can also get breast and cervical screening.",
   "benefit": "Screening for high blood pressure, diabetes and common cancers (oral for everyone; breast and cervical for women) with free follow-up referral.",
   "eligibility": "Adults aged 30 and above. Women are screened for breast and cervical cancer in addition.",
   "apply": [
    "Walk in to your nearest Ayushman Arogya Mandir (Health & Wellness Centre) or sub-centre and ask for the NCD screening."
   ],
   "documents": [
    "Aadhaar or any ID"
   ],
   "helpline": "",
   "site": "https://nhm.gov.in",
   "note": "Listed from general knowledge, not yet re-checked against the official site.",
   "sources": [
    {
     "label": "National Health Mission",
     "url": "https://nhm.gov.in"
    }
   ],
   "lastVerified": "2026-01-01",
   "needsRecheck": true
  }
 ]
};
