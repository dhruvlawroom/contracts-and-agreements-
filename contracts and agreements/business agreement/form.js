import React from 'react';

const Form = ({ formData, handleChange }) => {
  const formFields = [
    { label: "Agreement Location", name: "agreementLocation" },
    { label: "Centre Name", name: "centreName" },
    { label: "Centre Address", name: "centreAddress" },
    { label: "Client Company Name", name: "clientCompany" },
    { label: "Client Incorporation Law", name: "clientIncorporationLaw" },
    { label: "Client Registered Address", name: "clientAddress" },
    { label: "Society Name", name: "societyName" },
    { label: "Society Address", name: "societyAddress" },
    { label: "Premises Description", name: "premisesDetails" },
    { label: "Business Name/Style", name: "businessName" },
    { label: "Client Business Description", name: "clientBusiness" },
    { label: "Quarter 1 Fee (Rs.)", name: "quarter1Fee" },
    { label: "Quarter 2 Fee (Rs.)", name: "quarter2Fee" },
    { label: "Quarter 3 Fee (Rs.)", name: "quarter3Fee" },
    { label: "Due Period (for default action)", name: "duePeriod" },
    { label: "Breach Notice Period (days)", name: "breachNoticePeriod" },
    { label: "Security Deposit (Rs.)", name: "securityDeposit" },
    { label: "Liquidated Damages (Rs.)", name: "liquidatedDamages" },
    { label: "Manse Profit per day (Rs.)", name: "manseProfitPerDay" },
    { label: "Arbitrator Name", name: "arbitratorName" },
    { label: "Arbitrator Address", name: "arbitratorAddress" },
    { label: "Centre Signatory Name", name: "centreSignatory" },
    { label: "Centre Witness Name", name: "centreWitness" },
    { label: "Client Signatory Name", name: "clientSignatory" },
    { label: "Client Witness Name", name: "clientWitness" }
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
