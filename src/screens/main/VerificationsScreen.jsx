"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { MessageBox } from "@/components/common/MessageBox";
import { Header } from "@/components/common/Header";
import { getUserProfile } from "@/services/getUserProfile";
import { InputField } from "@/components/common/InputField";
import { CheckCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export function VerificationsScreen({navigateTo}) {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [messageBox, setMessageBox] = useState({ isVisible: false, title: "", message: "" });


const [personalMethod, setPersonalMethod] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getUserProfile();
        if (data?.user) {
          setUser(data.user);
          setFormData({});
          console.log(data.user);
        } else {
          router.push("/auth");
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [router]);

  const showMessageBox = (title, message) => {
    setMessageBox({ isVisible: true, title, message });
  };

  const closeMessageBox = () => {
    setMessageBox({ ...messageBox, isVisible: false });
  };

const isVerified = user?.isVerified || user?.verificationStatus === "approved";
const handleChange = (name, value) => {
  if (isVerified) return;
  setFormData((prev) => ({ ...prev, [name]: value }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

      const res = await fetch(`${baseUrl}/users/verify`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userType: user.userType, profile: formData }),
      });

      const result = await res.json();
      if (res.ok) {
        showMessageBox("Success", "Verification details submitted successfully!");
      } else {
        showMessageBox("Error", result.message || "Failed to submit verification.");
      }
    } catch (err) {
      console.error("Verification error:", err);
      showMessageBox("Error", err.message);
    } finally {
      setSaving(false);
    }
  };

const VerifiedInput = ({ id, label, type = "text", value, onChange, placeholder }) => (
  <InputField
    id={id}
    label={label}
    type={type}
    placeholder={placeholder}
    value={value || ""}
    onChange={(e) => onChange(id, e.target.value)}
    disabled={isVerified}
    icon={isVerified ? <CheckCircle className="text-green-500" /> : null}
  />
);

    
const renderPersonalVerification = () => {
    return (
      <div className="space-y-3">
        <label className="block font-semibold">Choose Verification Method</label>
        <select
          className="w-full border rounded-md p-2"
          value={personalMethod || ""}
          onChange={(e) => setPersonalMethod(e.target.value)}
          disabled={isVerified}
        >
          <option value="">-- Select --</option>
          <option value="nin">NIN</option>
          <option value="bvn">BVN</option>
          <option value="idCardUrl">ID Card</option>
        </select>

        {personalMethod === "nin" && (
          <VerifiedInput id="nin" label="NIN" placeholder="Enter NIN" value={formData.nin} />
        )}
        {personalMethod === "bvn" && (
          <VerifiedInput id="bvn" label="BVN" placeholder="Enter BVN" value={formData.bvn} />
        )}
        {personalMethod === "idCardUrl" && (
          <VerifiedInput
            id="idCardUrl"
            label="ID Card URL"
            placeholder="Paste ID Card URL"
            value={formData.idCardUrl}
          />
        )}
      </div>
    );
  };

const renderFields = () => {
  if (user?.userType === "admin") {
    return <p className="text-gray-500">Admins do not need verification.</p>;
  }

  return (
    <>
      
      {renderPersonalVerification()}

      {/* Additional fields per userType */}
      {user?.userType === "rider" && (
        <>
          <VerifiedInput
            id="vehicleType"
            label="Vehicle Type"
            type="text"
            placeholder="Vehicle Type"
            value={formData.vehicleType}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="plateNumber"
            label="Plate Number"
            type="text"
            placeholder="Plate Number"
            value={formData.plateNumber}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="licenseNumber"
            label="License Number"
            type="text"
            placeholder="License Number"
            value={formData.licenseNumber}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="insuranceDetails"
            label="Insurance Details"
            type="text"
            placeholder="Insurance Details"
            value={formData.insuranceDetails}
            onChange={handleChange}
            required
          />
        </>
      )}

      {user?.userType === "artisan" && (
        <>
          <VerifiedInput
            id="businessType"
            label="Business Type"
            type="text"
            placeholder="Business Type"
            value={formData.businessType}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="portfolio"
            label="Portfolio (URL)"
            type="text"
            placeholder="Portfolio (URL)"
            value={formData.portfolio}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="shopName"
            label="Shop Name"
            type="text"
            placeholder="Shop Name"
            value={formData.shopName}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="shopAddress"
            label="Shop Address"
            type="text"
            placeholder="Shop Address"
            value={formData.shopAddress}
            onChange={handleChange}
            required
          />
        </>
      )}

      {user?.userType === "business" && (
        <>
          <VerifiedInput
            id="businessName"
            label="Business Name"
            type="text"
            placeholder="Business Name"
            value={formData.businessName}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="businessType"
            label="Business Type"
            type="text"
            placeholder="Business Type"
            value={formData.businessType}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="cacNumber"
            label="CAC Number"
            type="text"
            placeholder="CAC Number"
            value={formData.cacNumber}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactPerson"
            label="Contact Person"
            type="text"
            placeholder="Contact Person"
            value={formData.contactPerson}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactEmail"
            label="Contact Email"
            type="email"
            placeholder="Contact Email"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactPhone"
            label="Contact Phone"
            type="tel"
            placeholder="Contact Phone"
            value={formData.contactPhone}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="businessAddress"
            label="Business Address"
            type="text"
            placeholder="Business Address"
            value={formData.businessAddress}
            onChange={handleChange}
            required
          />
        </>
      )}

      {user?.userType === "partner" && (
        <>
          <VerifiedInput
            id="organizationName"
            label="Organization Name"
            type="text"
            placeholder="Organization Name"
            value={formData.organizationName}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="organizationAddress"
            label="Organization Address"
            type="text"
            placeholder="Organization Address"
            value={formData.organizationAddress}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactPerson"
            label="Contact Person"
            type="text"
            placeholder="Contact Person"
            value={formData.contactPerson}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactEmail"
            label="Contact Email"
            type="email"
            placeholder="Contact Email"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
          <VerifiedInput
            id="contactPhone"
            label="Contact Phone"
            type="tel"
            placeholder="Contact Phone"
            value={formData.contactPhone}
            onChange={handleChange}
            required
          />
        </>
        
      )}
    </>
  );
};

  if (loading) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gray-50 font-inter">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="p-6">
      <Header title="Verification" onBack={() => navigateTo('Settings')} />
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white shadow-md p-6 rounded-xl max-w-md mx-auto"
      >
        <h2 className="text-xl font-bold mb-4">
          Verify your {user?.userType} account
        </h2>
        {renderFields()}
        <Button type="submit" disabled={saving || isVerified} className="w-full">
          {isVerified ? "Already Verified" : saving ? "Submitting..." : "Submit Verification"}
        </Button>
      </form>

      <MessageBox
        isVisible={messageBox.isVisible}
        title={messageBox.title}
        message={messageBox.message}
        onClose={closeMessageBox}
      />
    </div>
  );
};