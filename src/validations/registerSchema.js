import * as Yup from "yup";

export const registerSchema = Yup.object({
    // PERSONAL INFO - Usually required for identity & communication
    firstName: Yup.string()
        .trim()
        .min(2, "First name must be at least 2 characters")
        .max(50, "First name is too long (max 50 characters)")
        .required("First name is required"),
    // Customization: Make optional → remove .required()
    // Add regex for stricter names: .matches(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens, apostrophes")

    lastName: Yup.string()
        .trim()
        .min(2, "Last name must be at least 2 characters")
        .max(50, "Last name is too long (max 50 characters)")
        .required("Last name is required"),
    // Same customization as firstName

    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email is required"),
    // Customization: Add .lowercase() if you normalize emails in backend
    // Optional: .test("is-unique", "Email already taken", async (value) => {
    //   // Call your API to check uniqueness (debounced in Formik)
    // })

    phoneNumber: Yup.string()
        .trim()
        .matches(/^\+?\d{7,15}$/, "Please enter a valid phone number (7-15 digits, optional + prefix)")
        .required("Phone number is required"),
    // Why: International format support (e.g., +91 for India, +1 for US)
    // Customization: Make optional → remove .required()
    // For India-only: .matches(/^((\+91|91|0)?[6-9]\d{9})$/, "Valid Indian mobile number required")
    // Or use lib like libphonenumber-js for full parsing (server-side better)

    // SECURITY - Critical for account safety
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    // NIST 2025 recommendation: Focus on length over complexity
    // Customization: Increase min to 12 if you want stronger defaults
    // Optional add-ons (commented): 
    // .matches(/[a-z]/, "At least one lowercase letter")
    // .matches(/[A-Z]/, "At least one uppercase letter")
    // .matches(/[0-9]/, "At least one number")
    // .matches(/[!@#$%^&*]/, "At least one special character")

    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),

    // ADDITIONAL PROFILE INFO - Can be optional or required based on your product
    age: Yup.number()
        .typeError("Age must be a number")
        .positive("Age must be positive")
        .integer("Age must be a whole number")
        .min(13, "You must be at least 13 years old (COPPA compliance)")
        .max(120, "Please enter a realistic age")
        .required("Age is required"),
    // Customization: Change min to 18 if your app is for adults only
    // Or remove .required() to make optional

    gender: Yup.string()
        .oneOf(["male", "female", "other", "prefer-not-to-say"], "Please select a valid gender option")
        .required("Gender is required"),
    // Customization: Remove .required() if optional
    // Or add more options: "non-binary", "transgender", etc.

    interests: Yup.array()
        .of(Yup.string())
        .min(1, "Please select at least one interest")
        .required("Please select your interests"),
    // Why min(1): Encourages profile completion for better personalization
    // Customization: Remove .min(1) and .required() to make optional

    birthDate: Yup.date()
        .max(new Date(), "Birth date cannot be in the future")
        .required("Birth date is required")
        .nullable(),
    // Why: Often used for age verification or birthday features
    // Customization: Make optional → remove .required()
    // Add age match test (optional advanced):
    // .test("age-match", "Age does not match birth date", function (value) {
    //   const { age } = this.parent;
    //   if (!value || !age) return true;
    //   const birthYear = new Date(value).getFullYear();
    //   const currentYear = new Date().getFullYear();
    //   return (currentYear - birthYear) === Number(age);
    // }),

    // OPTIONAL EXTRA FIELDS (common in startups - add if needed)
    // termsAccepted: Yup.boolean()
    //   .oneOf([true], "You must accept the terms and conditions")
    //   .required("Required"),

    // referralCode: Yup.string().optional(), // or .matches(...) if format-specific
});

export default registerSchema;