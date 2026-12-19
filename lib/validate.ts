export type Enquiry = {
  studentName: string;
  classApplying: string;
  parentName: string;
  phone: string;
  email: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(v: Partial<Enquiry>): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!v.studentName || v.studentName.trim().length < 2) e.studentName = "Enter the student's full name.";
  if (!v.classApplying) e.classApplying = "Choose the class.";
  if (!v.parentName || v.parentName.trim().length < 2) e.parentName = "Enter the parent or guardian's name.";
  const phone = (v.phone || "").replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
  if (!/^[6-9]\d{9}$/.test(phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.message && v.message.length > 600) e.message = "Keep the message under 600 characters.";
  return e;
}
