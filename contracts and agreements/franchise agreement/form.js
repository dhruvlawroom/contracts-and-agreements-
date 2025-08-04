import React from 'react';

const Form = ({ formData, handleChange }) => {
    const formFields = [
    { label: "Agreement Day", name: "agreementDay" },
    { label: "Agreement Month", name: "agreementMonth" },
    { label: "Agreement Year", name: "agreementYear" },
    { label: "Company Name", name: "companyName" },
    { label: "Company Address", name: "companyAddress" },
    { label: "Company Representative", name: "companyRepresentative" },
    { label: "Agent Firm Name", name: "agentFirmName" },
    { label: "Agent Business Address", name: "agentBusinessAddress" },
    { label: "Agent Partner Name", name: "agentPartnerName" },
    { label: "Product Type", name: "productType" },
    { label: "City of Outlet", name: "city" },
    { label: "Schedule Premises Description", name: "schedulePremises" },
    { label: "Decoration Cost (Rs.)", name: "decorationCost" },
    { label: "Shop Name", name: "shopName" },
    { label: "Bank Guarantee Amount (Rs.)", name: "bankGuarantee" },
    { label: "Duration (Years)", name: "durationYears" },
    { label: "Start Date", name: "startDate" },
    { label: "Termination Notice (days)", name: "terminationNotice" },
    { label: "Commission Rate (%)", name: "commissionRate" },
    { label: "Commission Payout Day", name: "commissionPayoutDay" },
    { label: "Security Deposit (Rs.)", name: "securityDeposit" },
    { label: "Pay Order No.", name: "payOrderNo" },
    { label: "Pay Order Date", name: "payOrderDate" },
    { label: "Bank Name", name: "bankName" },
    { label: "Bank Branch", name: "bankBranch" },
    { label: "Execution City", name: "executionCity" },
    { label: "Jurisdiction City", name: "jurisdictionCity" },
    { label: "Premises Number", name: "premisesNumber" },
    { label: "Premises Address", name: "premisesAddress" },
    { label: "East-West Measurement", name: "eastWest" },
    { label: "North-South Measurement", name: "northSouth" },
    { label: "Boundary East", name: "boundaryEast" },
    { label: "Boundary West", name: "boundaryWest" },
    { label: "Boundary North", name: "boundaryNorth" },
    { label: "Boundary South", name: "boundarySouth" },
    { label: "Place of Execution", name: "place" },
    { label: "Execution Date", name: "date" },
    { label: "Witness 1", name: "witness1" },
    { label: "Witness 2", name: "witness2" }
  ];



  return (
    <form className="edit-form-container">
      {formFields.map((field, index) => (
        <div className="mb-3" key={index}>
          <label className="form-label">{field.label}</label>
          <input
            type="text"
            className="form-control"
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
          />
        </div>
      ))}
    </form>
  );
};

export default Form;
