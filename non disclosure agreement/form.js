import React from 'react';

const Form = ({ formData, handleChange }) => {
const formFields = [
    { label: "Party A Name (ABC)", name: "partyAName" },
    { label: "Party A Address", name: "partyAAddress" },
    { label: "Party B Name (DEF)", name: "partyBName" },
    { label: "Party B Address", name: "partyBAddress" },
    { label: "Subject of ABC Info", name: "abcInfo" },
    { label: "Subject of DEF Info", name: "defInfo" },
    { label: "Purpose of Disclosure", name: "purpose" },
    { label: "Days to Write After Oral Disclosure", name: "daysToWriteAfterOralDisclosure" },
    { label: "Notice Before Disclosure (days)", name: "noticeBeforeDisclosure" },
    { label: "Confidentiality Period (Years)", name: "confidentialityYears" },
    { label: "Auto-Termination Period (Years)", name: "autoTerminationYears" },
    { label: "Governing Law", name: "governingLaw" },
    { label: "Party A Representative Name", name: "partyARepresentative" },
    { label: "Party A Title", name: "partyATitle" },
    { label: "Party A Signature Date", name: "partyADate" },
    { label: "Party B Representative Name", name: "partyBRepresentative" },
    { label: "Party B Title", name: "partyBTitle" },
    { label: "Party B Signature Date", name: "partyBDate" }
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
