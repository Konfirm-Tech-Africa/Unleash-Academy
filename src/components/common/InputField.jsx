"use client";
import React from "react";
import { FaTimes } from "react-icons/fa";

/**
 * InputField component supporting text, password, email, and textarea types.
 * @param {object} props
 * @param {string} props.id - The input's id.
 * @param {string} props.label - The label for the input.
 * @param {string} [props.type="text"] - The input type ("text", "password", "email", "textarea", etc.).
 * @param {string} [props.placeholder] - Placeholder text.
 * @param {string|number} [props.value] - The input value.
 * @param {function} [props.onChange] - Change handler.
 * @param {boolean} [props.required] - Whether the field is required.
 * @param {React.ReactNode} [props.icon] - Optional icon to display inside the input.
 * @param {string} [props.className] - Additional classes.
 * @param {number} [props.rows] - Number of rows for textarea.
 * @param {...object} rest - Other props.
 */
export function InputField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onFocus,
  onBlur,
  clearButton,
  required,
  icon,
  className = "",
  rows = 3,
  ...rest
}) {
  const inputClass =
    "block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm" +
    (icon ? " pl-10" : "");

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </span>
        )}
        {type === "textarea" ? (
          <textarea
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            required={required}
            rows={rows}
            className={inputClass + " resize-none"}
            {...rest}
          />
        ) : (
          <input
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            required={required}
            className={inputClass}
            {...rest}
          />
        )}

        {clearButton && (
          <button
            type="button"
            onClick={clearButton}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
}