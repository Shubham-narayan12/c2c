import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import {
  registerUser,
  sendEmailOtp,
  verifyEmailOtp,
  checkEmail,
} from "../api/auth";
import "react-phone-input-2/lib/style.css";
import { FaSearch } from "react-icons/fa";
import "../SingupPage.css";

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    interestedIn: "",
    otherInterest: "",
    otp: "",
  });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({
    phone: "",
    otp: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const otpInputs = useRef([]);
  const [otpToken, setOtpToken] = useState(null);

  // Custom SVG for search icon (modern magnifying glass)
  const CustomSearchIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-gray-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z"
      />
    </svg>
  );

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle phone number changes with validation
  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, "");
    if (digitsOnly.length > 12) return;

    setFormData({ ...formData, phone: value });
    setErrors({
      ...errors,
      phone:
        digitsOnly.length < 10 ? "Phone number must be at least 10 digits" : "",
    });
  };

  // Handle OTP input change
  const handleOtpChange = (index, value) => {
    const newValue = value.replace(/\D/g, "");
    if (newValue.length > 1) return;

    const newOtp = formData.otp.split("");
    newOtp[index] = newValue;
    const updatedOtp = newOtp.join("");

    setFormData({ ...formData, otp: updatedOtp });
    setErrors({
      ...errors,
      otp: updatedOtp.length !== 6 ? "OTP must be 6 digits" : "",
    });

    // Auto-focus to next input
    if (newValue && index < 5) {
      otpInputs.current[index + 1].focus();
    }
  };

  // Handle OTP input keydown (backspace)
  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !formData.otp[index] && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  // Email format validation
  const validateEmailFormat = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  };

  // Step 1 validation
  const validateStep1 = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill all required fields.");
      return false;
    }
    if (!validateEmailFormat(formData.email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    // ✅ Call backend API to check disposable email
    try {
      const res = await checkEmail({ email: formData.email });
      if (res.data.isDisposable) {
        toast.error("Temporary emails are not allowed.");
        return false;
      }
    } catch (error) {
      console.error("checkEmail API Error:", error);
      toast.error("Something went wrong while checking email.");
      return false;
    }
    if (errors.phone) {
      toast.error(errors.phone);
      return false;
    }
    return true;
  };

  // Step 2 validation
  const validateStep2 = () => {
    if (!formData.otp) {
      toast.error("Please enter the OTP.");
      return false;
    }
    if (errors.otp) {
      toast.error(errors.otp);
      return false;
    }
    return true;
  };

  // Step 3 validation
  const validateStep3 = () => {
    if (
      !formData.password ||
      !formData.confirmPassword ||
      !formData.agreeToTerms
    ) {
      toast.error("Please fill all required fields and agree to terms.");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return false;
    }
    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return false;
    }
    if (
      !/[0-9]/.test(formData.password) ||
      !/[^A-Za-z0-9]/.test(formData.password)
    ) {
      toast.error("Password must include a number and a special character.");
      return false;
    }
    return true;
  };

  // Mock function to send OTP (replace with actual API call)
  // Send OTP function
  const handleSendEmailOtp = async () => {
    if (!formData.email) {
      toast.error("Email Required");
      return false;
    }
    try {
      const res = await sendEmailOtp({ email: formData.email });
      setOtpToken(res.data.token);
      toast.success("OTP sent to your email! ✔️");
      return true; // ✅ success return
    } catch (error) {
      console.log(error);
      toast.error("Failed to send OTP. Please try again.");
      return false; // ❌ fail return
    }
  };

  // Verify Email OTP
  const handleVerifyOtp = async () => {
    if (!formData.otp || formData.otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return false;
    }
    try {
      await verifyEmailOtp({
        otp: formData.otp,
        token: otpToken, // ✅ stateless OTP ke liye zaruri
      });
      toast.success("OTP Verified Successfully! ✔️");
      return true; // ✅ success return
    } catch (error) {
      if (error.response && error.response.status === 400) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Failed to verify OTP. Please try again.");
      }
      return false; // ❌ fail return
    }
  };

  // Next Step
  const nextStep = async () => {
    if (step === 1) {
      const valid = await validateStep1();
      if (valid) {
        const otpSent = await handleSendEmailOtp();
        if (otpSent) setStep(2);
      }
    } else if (step === 2 && validateStep2()) {
      const otpVerified = await handleVerifyOtp();
      if (otpVerified) setStep(3);
    } else if (step === 3 && validateStep3()) {
      const finalData = {
        ...formData,
        interestedIn:
          formData.interestedIn === "other"
            ? formData.otherInterest
            : formData.interestedIn,
      };
      try {
        const user = await registerUser(finalData);
        navigate("/");
        toast.success("Account created successfully!");
      } catch (error) {
        console.error("Error:", error);
        toast.error(
          error.response?.data?.message ||
            "Failed to register. Please try again."
        );
      }
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-br from-primary via-primary-dark to-primary-light py-8 flex items-center justify-center">
          <img
            src="/connect2collegelogo.webp"
            alt="Connect2College Logo"
            className="h-20 w-auto"
          />
        </div>
        <div className="p-8 w-full">
          <div className="uppercase tracking-wide text-primary font-semibold text-center text-xl mb-1">
            Create Account
          </div>
          <p className="text-center text-gray-500 mb-6">
            Join Connect2College for personalized college guidance
          </p>

          <div className="mb-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-2 bg-white text-xs font-medium text-gray-500">
                  Step {step} of 3
                </span>
              </div>
            </div>
          </div>

          <div>
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                   className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary max-w-full text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>

                  <PhoneInput
                    country={"in"}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputProps={{
                      name: "phone",
                      required: true,
                    }}
                    inputStyle={{
                      width: "100%",
                      paddingLeft: "50px",
                      height: "40px",
                      borderRadius: "0.375rem",
                      border: "1px solid #D1D5DB",
                    }}
                    buttonStyle={{ border: "none" }}
                    enableSearch={true}
                    searchPlaceholder="Search country..."
                    preferredCountries={["in", "us"]}
                  />

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>

                <div className="w-full max-w-full overflow-hidden">
                  <label
                    htmlFor="interestedIn"
                    className="block text-sm font-medium text-gray-700"
                  >
                    I am interested in
                  </label>
                  <select
                    id="interestedIn"
                    name="interestedIn"
                    value={formData.interestedIn}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary max-w-full text-sm sm:text-base"
                  >
                    <option value="">Select area of interest</option>
                    <option value="engineering">Engineering (BTech/BE)</option>
                    <option value="medical">Medical (MBBS/BDS)</option>
                    <option value="management">Management (MBA/BBA)</option>
                    <option value="law">Law (LLB/BA LLB)</option>
                    <option value="pharmacy">Pharmacy (BPharm)</option>
                    <option value="architecture">Architecture (BArch)</option>
                    <option value="arts">Arts & Commerce</option>
                    <option value="other">Other</option>
                  </select>

                  {formData.interestedIn === "other" && (
                    <input
                      type="text"
                      name="otherInterest"
                      placeholder="Please specify"
                      value={formData.otherInterest}
                      onChange={handleChange}
                      className="mt-2 block w-full max-w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                      required
                    />
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    Send OTP
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Enter OTP
                  </label>
                  <div className="flex justify-between space-x-2 mt-1">
                    {[...Array(6)].map((_, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength="1"
                        value={formData.otp[index] || ""}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        ref={(el) => (otpInputs.current[index] = el)}
                        className="w-12 h-12 text-center text-lg bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                      />
                    ))}
                  </div>
                  {errors.otp && (
                    <p className="mt-1 text-xs text-red-500">{errors.otp}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    OTP sent to {formData.email}
                  </p>
                </div>

                <div className="pt-4 flex space-x-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-1/3 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-2/3 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    Verify OTP
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Password must be at least 8 characters and include a number
                    and special character
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    required
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <label
                    htmlFor="agreeToTerms"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    I agree to the{" "}
                    <Link to="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-primary hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <div className="pt-4 flex space-x-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-1/3 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-2/3 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-primary hover:text-primary-dark"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Or sign up with Google
                </span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() =>
                  window.open(
                    "http://localhost:5000/api/v1/auth/google",
                    "_self"
                  )
                }
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5 mr-2"
                />
                Sign up with Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
