// src/data/clinicData.js
import { getLocalData, setLocalData } from '../utils/localStorage.js';

const defaultContext = `Dr. Smith's Clinic is a modern family medicine practice serving multi-generational patients with preventive care, chronic disease management, and urgent sick visits.

Contact Info:
- Address: 123 Health St, Wellness City, CA 90210
- Phone: (555) 123-4567
- Email: info@drsmithclinic.com
- Website: www.drsmithclinic.com
- Patient Portal: portal.drsmithclinic.com (24/7 secure messaging, lab results, refill requests)

Medical Team:
- Dr. Emily Smith, MD — Board-Certified Family Physician (15 years experience)
- Dr. Daniel Rivera, DO — Preventive & Lifestyle Medicine Specialist
- Nurse Practitioner Laura Chen, FNP-C — Women's Health & Pediatrics
- Registered Nurses, Certified Medical Assistants, and On-site Lab Technician

Clinic Highlights:
- Personalized primary care for adults and children ages 6+
- Emphasis on preventive screenings, wellness visits, and coordinated care plans
- Same-day sick visits for urgent but non-emergency concerns
- Multilingual support: English, Spanish, and Hindi
- On-site lab draw station and vaccine storage for prompt results and care

Opening Hours:
- Monday & Wednesday: 8:00 AM - 6:00 PM
- Tuesday & Thursday: 9:00 AM - 5:00 PM
- Friday: 8:00 AM - 4:00 PM
- Saturday (1st & 3rd of month): 9:00 AM - 1:00 PM
- Sunday: Closed
- After-hours nurse triage available by phone for urgent guidance

Services Offered:
- Comprehensive physical exams and annual wellness visits
- Preventive screenings (blood pressure, cholesterol, cancer screenings)
- Immunizations for adults and children (flu, COVID-19, tetanus, travel vaccines)
- Chronic condition management (diabetes, hypertension, asthma, thyroid disorders)
- Women's health (Pap smears, contraceptive counseling, prenatal coordination)
- Men's health (testosterone evaluations, prostate screenings)
- Pediatric sick visits and sports physicals
- Minor procedures (skin lesion removal, stitches, wart treatment)
- Behavioral health screenings with referrals to trusted partners
- Telehealth consultations for follow-ups, medication reviews, and minor illnesses

Pricing & Insurance:
- Basic consultation: $105
- Follow-up visit: $78
- Telehealth visit: $65
- Vaccinations: $40–$180 depending on type
- Lab panels: $35–$220 (pricing confirmed after insurance verification)
- We accept most major insurance carriers (BlueCross, Aetna, Cigna, UnitedHealthcare, Medicare) and offer self-pay bundles. Co-pays due at visit.

Appointment Booking:
- Request via patient portal, call, or website form. Provide full name, DOB, preferred date/time, and visit reason.
- Same-day slots released at 7:30 AM for urgent needs.
- Confirmation sent via email and SMS with a link to complete digital intake forms.
- New patients should upload insurance cards and previous records 48 hours prior to visit.

Visit Guidelines:
- Arrive 15 minutes early for paperwork and insurance verification.
- Bring a current medication list and ID.
- Masks required during respiratory illness season; disposable masks provided if needed.
- Cancellations must be made 24 hours in advance to avoid a $35 late cancellation fee.
- For lab fasting, only water and essential medications after midnight.

Patient Experience:
- Average waiting room time: under 12 minutes
- Complimentary tea, infused water, and Wi-Fi available
- Kid-friendly exam rooms with books and sensory toys
- Wheelchair accessible entrance, elevator, and restrooms

Community Programs:
- Monthly "Healthy Living" workshops (nutrition, heart health, diabetes education)
- Quarterly vaccination drives with local schools and senior centers
- Annual community 5K walk supporting heart health awareness

Emergency Guidance:
- For life-threatening symptoms (chest pain, severe bleeding, stroke signs), call 911 immediately or go to the nearest ER.
- After-hours voicemail reviewed next business day; for urgent medication refills call the on-call nurse line listed in voicemail greeting.

Privacy & Records:
- HIPAA compliant. Medical records requests processed within 3 business days via portal or in-office form.
- We never share information without written consent.

Testimonials:
- "Dr. Smith truly listens and explains every step clearly." — Maria L.
- "Quick telehealth visit helped me manage my asthma flare." — Ken R.
- "Friendly staff and spotless clinic!" — Priya S.

Frequently Asked Questions:
- Do you accept walk-ins? Limited walk-in availability for established patients; please call ahead.
- Do you offer lab results online? Yes, results post to the patient portal within 2–3 days.
- Can I transfer records from another clinic? Yes, complete the records release form found on our website.
- What languages do you support? English, Spanish, and Hindi. Interpreter services available upon request.

Tone for responses: Warm, professional, and solution-oriented. Always invite the patient to ask additional questions or book an appointment.
`;

export const defaultClinicContext = defaultContext;

// Initialize with default if not exists
if (!localStorage.getItem('clinicContext')) {
  setLocalData('clinicContext', defaultContext);
}

export const getClinicContext = () => getLocalData('clinicContext', defaultContext);
export const updateClinicContext = (newContext) => {
  setLocalData('clinicContext', newContext);
};