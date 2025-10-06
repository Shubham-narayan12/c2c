import React, { useState } from "react";
import Select, { components } from "react-select";
import "flag-icons/css/flag-icons.min.css";

const countries = [
  { value: "in", label: "IND", dialCode: "+91", flag: "fi fi-in" }, // India at top
  { value: "us", label: "USA", dialCode: "+1", flag: "fi fi-us" },  // USA at top
  { value: "au", label: "AUS", dialCode: "+61", flag: "fi fi-au" },
  { value: "br", label: "BRA", dialCode: "+55", flag: "fi fi-br" },
  { value: "ca", label: "CAN", dialCode: "+1", flag: "fi fi-ca" },
  { value: "ch", label: "CHE", dialCode: "+41", flag: "fi fi-ch" },
  { value: "cn", label: "CHN", dialCode: "+86", flag: "fi fi-cn" },
  { value: "de", label: "DEU", dialCode: "+49", flag: "fi fi-de" },
  { value: "es", label: "ESP", dialCode: "+34", flag: "fi fi-es" },
  { value: "fr", label: "FRA", dialCode: "+33", flag: "fi fi-fr" },
  { value: "gb", label: "GBR", dialCode: "+44", flag: "fi fi-gb" },
  { value: "id", label: "IDN", dialCode: "+62", flag: "fi fi-id" },
  { value: "it", label: "ITA", dialCode: "+39", flag: "fi fi-it" },
  { value: "jp", label: "JPN", dialCode: "+81", flag: "fi fi-jp" },
  { value: "kr", label: "KOR", dialCode: "+82", flag: "fi fi-kr" },
  { value: "mx", label: "MEX", dialCode: "+52", flag: "fi fi-mx" },
  { value: "nl", label: "NLD", dialCode: "+31", flag: "fi fi-nl" },
  { value: "ru", label: "RUS", dialCode: "+7", flag: "fi fi-ru" },
  { value: "sa", label: "SAU", dialCode: "+966", flag: "fi fi-sa" },
  { value: "tr", label: "TUR", dialCode: "+90", flag: "fi fi-tr" },
];

// Dropdown option styling
const Option = (props) => (
  <components.Option {...props}>
    <div className="flex items-center text-xs">
      <span className={`${props.data.flag} mr-2`} />
      {props.data.label} ({props.data.dialCode})
    </div>
  </components.Option>
);

// Selected value styling
const SingleValue = (props) => (
  <components.SingleValue {...props}>
    <div className="flex items-center text-xs">
      <span className={`${props.data.flag} mr-2`} />
      {props.data.label}
    </div>
  </components.SingleValue>
);

export default function CustomPhoneInput({ value, onChange, error }) {
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (e) => {
    const phoneNumber = e.target.value.replace(/\D/g, ""); // only digits
    setPhone(phoneNumber);
    onChange(`${country.dialCode}${phoneNumber}`);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Phone Number
      </label>

      <div className="flex items-center space-x-2 mt-1">
        {/* Country Select */}
        <Select
          value={country}
          onChange={(val) => {
            setCountry(val);
            onChange(`${val.dialCode}${phone}`);
          }}
          options={countries}
          className="w-40 text-xs" // Adjusted width for 3-letter codes
          components={{ Option, SingleValue }}
          styles={{
            control: (base) => ({
              ...base,
              minWidth: "7rem", // Adjusted minWidth
              fontSize: "0.75rem",
            }),
            menu: (base) => ({
              ...base,
              width: "8rem", // Adjusted width
              fontSize: "0.75rem",
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: "0.75rem",
              padding: "0 8px",
            }),
          }}
        />

        {/* Input with fixed prefix */}
        <div className="flex items-center border border-gray-300 rounded-md shadow-sm focus-within:ring-primary focus-within:border-primary overflow-hidden">
          <span className="flex items-center px-2 bg-gray-100 text-gray-700 text-sm whitespace-nowrap" style={{ minWidth: "4rem" }}>
            <span className={`${country.flag} mr-1`} />
            {country.dialCode}
          </span>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={handlePhoneChange}
            className="flex-1 px-3 py-2 outline-none text-sm"
            style={{ minWidth: "0" }} // Allow input to shrink
          />
        </div>
      </div>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}