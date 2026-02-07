// import React from "react";
// import { useFormik } from "formik";
// import { registerSchema } from "../../validations/registerSchema";

// const RegisterForm = () => {
//     const formik = useFormik({
//         initialValues: {
//             firstName: "",
//             lastName: "",
//             email: "",
//             phoneNumber: "",
//             password: "",
//             confirmPassword: "",
//             age: "",
//             gender: "",
//             interests: [],
//             birthDate: "",
//         },
//         validationSchema: registerSchema,
//         onSubmit: (values) => {
//             console.log("Form Submitted ✅", values);
//         },
//     });

//     return (
//         <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
//             <form
//                 onSubmit={formik.handleSubmit}
//                 className="w-full j bg-white border border-gray-200 shadow-xl rounded-2xl p-7"
//             >
//                 <h2 className="text-2xl font-extrabold text-gray-900">
//                     Create Account
//                 </h2>
//                 <p className="text-sm text-gray-500 mt-1 mb-6">
//                     Fill your details to create a new account.
//                 </p>

//                 {/* First + Last Name */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             First Name
//                         </label>
//                         <input
//                             type="text"
//                             name="firstName"
//                             value={formik.values.firstName}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         />
//                         {formik.touched.firstName && formik.errors.firstName && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.firstName}
//                             </p>
//                         )}
//                     </div>

//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Last Name
//                         </label>
//                         <input
//                             type="text"
//                             name="lastName"
//                             value={formik.values.lastName}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         />
//                         {formik.touched.lastName && formik.errors.lastName && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.lastName}
//                             </p>
//                         )}
//                     </div>
//                 </div>

//                 {/* Email */}
//                 <div className="mb-4">
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                         Email
//                     </label>
//                     <input
//                         type="email"
//                         name="email"
//                         value={formik.values.email}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//             focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                     />
//                     {formik.touched.email && formik.errors.email && (
//                         <p className="text-sm font-semibold text-red-600 mt-2">
//                             {formik.errors.email}
//                         </p>
//                     )}
//                 </div>

//                 {/* Phone */}
//                 <div className="mb-4">
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                         Phone Number
//                     </label>
//                     <input
//                         type="text"
//                         name="phoneNumber"
//                         value={formik.values.phoneNumber}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//             focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                     />
//                     {formik.touched.phoneNumber && formik.errors.phoneNumber && (
//                         <p className="text-sm font-semibold text-red-600 mt-2">
//                             {formik.errors.phoneNumber}
//                         </p>
//                     )}
//                 </div>

//                 {/* Password + Confirm */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Password
//                         </label>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formik.values.password}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         />
//                         {formik.touched.password && formik.errors.password && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.password}
//                             </p>
//                         )}
//                     </div>

//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Confirm Password
//                         </label>
//                         <input
//                             type="password"
//                             name="confirmPassword"
//                             value={formik.values.confirmPassword}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         />
//                         {formik.touched.confirmPassword &&
//                             formik.errors.confirmPassword && (
//                                 <p className="text-sm font-semibold text-red-600 mt-2">
//                                     {formik.errors.confirmPassword}
//                                 </p>
//                             )}
//                     </div>
//                 </div>

//                 {/* Age + Gender */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Age
//                         </label>
//                         <input
//                             type="text"
//                             name="age"
//                             value={formik.values.age}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         />
//                         {formik.touched.age && formik.errors.age && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.age}
//                             </p>
//                         )}
//                     </div>

//                     <div className="mb-4">
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Gender
//                         </label>
//                         <select
//                             name="gender"
//                             value={formik.values.gender}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//               focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                         >
//                             <option value="">Select</option>
//                             <option value="male">Male</option>
//                             <option value="female">Female</option>
//                             <option value="other">Other</option>
//                         </select>

//                         {formik.touched.gender && formik.errors.gender && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.gender}
//                             </p>
//                         )}
//                     </div>
//                 </div>

//                 {/* Interests */}
//                 <div className="mb-4">
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                         Interests
//                     </label>

//                     <div className="grid grid-cols-2 gap-3 mt-2">
//                         {["React", "Node", "Java", "Python"].map((item) => (
//                             <label
//                                 key={item}
//                                 className="flex items-center gap-3 text-sm font-semibold text-gray-700
//                 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2"
//                             >
//                                 <input
//                                     type="checkbox"
//                                     name="interests"
//                                     value={item}
//                                     checked={formik.values.interests.includes(item)}
//                                     onChange={(e) => {
//                                         const checked = e.target.checked;
//                                         const value = e.target.value;

//                                         if (checked) {
//                                             formik.setFieldValue("interests", [
//                                                 ...formik.values.interests,
//                                                 value,
//                                             ]);
//                                         } else {
//                                             formik.setFieldValue(
//                                                 "interests",
//                                                 formik.values.interests.filter((i) => i !== value)
//                                             );
//                                         }
//                                     }}
//                                     className="w-4 h-4"
//                                 />
//                                 {item}
//                             </label>
//                         ))}
//                     </div>

//                     {(formik.touched.interests || formik.submitCount > 0) &&
//                         formik.errors.interests && (
//                             <p className="text-sm font-semibold text-red-600 mt-2">
//                                 {formik.errors.interests}
//                             </p>
//                         )}
//                 </div>

//                 {/* Birth Date */}
//                 <div className="mb-4">
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                         Birth Date
//                     </label>
//                     <input
//                         type="date"
//                         name="birthDate"
//                         value={formik.values.birthDate}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         className="w-full px-3 py-2 rounded-xl border border-gray-300 outline-none text-sm
//             focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition"
//                     />
//                     {formik.touched.birthDate && formik.errors.birthDate && (
//                         <p className="text-sm font-semibold text-red-600 mt-2">
//                             {formik.errors.birthDate}
//                         </p>
//                     )}
//                 </div>

//                 <button
//                     type="submit"
//                     className="w-full mt-2 py-3 rounded-xl bg-blue-600 text-white font-extrabold
//           hover:bg-blue-700 active:scale-[0.98] transition"
//                 >
//                     Register
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default RegisterForm;
import { useState } from "react";
import { useFormik } from "formik";
import { registerSchema } from "../../validations/registerSchema";

const RegisterForm = () => {
    const [success, setSuccess] = useState(false);

    const formik = useFormik({
        initialValues: {
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            password: "",
            confirmPassword: "",
            age: "",
            gender: "",
            interests: [],
            birthDate: "",
        },
        validationSchema: registerSchema,
        onSubmit: async (values) => {
            // Simulate API delay
            await new Promise((resolve) => setTimeout(resolve, 1000));
            console.log("Form Submitted", values);
            setSuccess(true);
        },
    });

    const inputBaseClasses =
        "block w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white";

    const errorClasses = "mt-1 text-sm text-red-600";

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-lg w-full bg-white rounded-xl shadow-md border border-gray-200 p-8">
                {success ? (
                    <div className="text-center py-10">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Registration Successful
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Your account has been created. You can now log in.
                        </p>
                        <button
                            onClick={() => {
                                setSuccess(false);
                                formik.resetForm();
                            }}
                            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                        >
                            Register Another Account
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
                            <p className="mt-2 text-gray-600">Enter your details to sign up</p>
                        </div>

                        <form onSubmit={formik.handleSubmit} className="space-y-6">
                            {/* Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                        First Name *
                                    </label>
                                    <input
                                        id="firstName"
                                        name="firstName"
                                        type="text"
                                        value={formik.values.firstName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.firstName && formik.errors.firstName ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.firstName && formik.errors.firstName && (
                                        <p className={errorClasses}>{formik.errors.firstName}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                        Last Name *
                                    </label>
                                    <input
                                        id="lastName"
                                        name="lastName"
                                        type="text"
                                        value={formik.values.lastName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.lastName && formik.errors.lastName ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.lastName && formik.errors.lastName && (
                                        <p className={errorClasses}>{formik.errors.lastName}</p>
                                    )}
                                </div>
                            </div>

                            {/* Email & Phone */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                        Email *
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.email && formik.errors.email ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.email && formik.errors.email && (
                                        <p className={errorClasses}>{formik.errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        type="tel"
                                        value={formik.values.phoneNumber}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.phoneNumber && formik.errors.phoneNumber ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                                        <p className={errorClasses}>{formik.errors.phoneNumber}</p>
                                    )}
                                </div>
                            </div>

                            {/* Passwords */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                        Password *
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.password && formik.errors.password ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.password && formik.errors.password && (
                                        <p className={errorClasses}>{formik.errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                        Confirm Password *
                                    </label>
                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        value={formik.values.confirmPassword}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.confirmPassword && formik.errors.confirmPassword ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                                        <p className={errorClasses}>{formik.errors.confirmPassword}</p>
                                    )}
                                </div>
                            </div>

                            {/* Age & Gender */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                                        Age
                                    </label>
                                    <input
                                        id="age"
                                        name="age"
                                        type="number"
                                        min="13"
                                        value={formik.values.age}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.age && formik.errors.age ? "border-red-500" : ""
                                            }`}
                                    />
                                    {formik.touched.age && formik.errors.age && (
                                        <p className={errorClasses}>{formik.errors.age}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        id="gender"
                                        name="gender"
                                        value={formik.values.gender}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputBaseClasses} ${formik.touched.gender && formik.errors.gender ? "border-red-500" : ""
                                            }`}
                                    >
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                    {formik.touched.gender && formik.errors.gender && (
                                        <p className={errorClasses}>{formik.errors.gender}</p>
                                    )}
                                </div>
                            </div>

                            {/* Interests */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Interests
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {["React", "Node", "Java", "Python"].map((interest) => (
                                        <label key={interest} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                name="interests"
                                                value={interest}
                                                checked={formik.values.interests.includes(interest)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        formik.setFieldValue("interests", [...formik.values.interests, interest]);
                                                    } else {
                                                        formik.setFieldValue(
                                                            "interests",
                                                            formik.values.interests.filter((i) => i !== interest)
                                                        );
                                                    }
                                                }}
                                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                            />
                                            <span className="text-sm text-gray-700">{interest}</span>
                                        </label>
                                    ))}
                                </div>
                                {(formik.touched.interests || formik.submitCount > 0) && formik.errors.interests && (
                                    <p className={errorClasses}>{formik.errors.interests}</p>
                                )}
                            </div>

                            {/* Birth Date */}
                            <div>
                                <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Birth Date
                                </label>
                                <input
                                    id="birthDate"
                                    name="birthDate"
                                    type="date"
                                    value={formik.values.birthDate}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={`${inputBaseClasses} ${formik.touched.birthDate && formik.errors.birthDate ? "border-red-500" : ""
                                        }`}
                                />
                                {formik.touched.birthDate && formik.errors.birthDate && (
                                    <p className={errorClasses}>{formik.errors.birthDate}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={formik.isSubmitting}
                                className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {formik.isSubmitting ? "Creating..." : "Create Account"}
                            </button>

                            <p className="text-center text-sm text-gray-600 mt-4">
                                Already have an account?{" "}
                                <a href="#" className="text-blue-600 font-medium hover:underline">
                                    Sign in
                                </a>
                            </p>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default RegisterForm;