import React from "react";

const NdaPreview = ({ formData }) => {
  return (
    <div className="nda-agreement-preview" contentEditable suppressContentEditableWarning={true}>
      <h2 style={{ textAlign: "center" }}>DRAFT OF CONFIDENTIAL INFORMATION AND NON-DISCLOSURE AGREEMENT</h2>

      <p>
        This Agreement is made and entered into by and between <strong>{formData.partyAName}</strong> (hereinafter referred to as ABC)
        having offices at <strong>{formData.partyAAddress}</strong> and <strong>{formData.partyBName}</strong> (hereinafter referred to as DEF)
        having offices at <strong>{formData.partyBAddress}</strong>.
      </p>

      <p><strong>Subject of ABC Information:</strong> {formData.abcInfo}</p>
      <p><strong>Subject of DEF Information:</strong> {formData.defInfo}</p>
      <p><strong>Purpose of Disclosures:</strong> {formData.purpose}</p>

      <p>
        Both parties agree that any Proprietary Material exchanged for the stated purpose will be kept confidential under the terms outlined.
      </p>

      <h3>1. Confidentiality Obligations</h3>
      <p>
        Proprietary Material disclosed will be identified clearly and maintained in confidence by the receiving party.
        Written material must be marked as confidential. Oral disclosures must be followed up in writing within
        <strong> {formData.daysToWriteAfterOralDisclosure} </strong> days. The receiving party may share the material only with relevant personnel who are informed of these terms.
      </p>

      <h3>2. Care and Exceptions</h3>
      <p>
        The receiving party must exercise reasonable care (at least as much as it uses for its own confidential material).
        Exceptions apply where the information becomes public, is independently developed, or disclosed legally.
        Prior written notice of <strong>{formData.noticeBeforeDisclosure} days</strong> must be given before using any such exceptions.
      </p>

      <h3>3. Confidentiality Period</h3>
      <p>
        All Proprietary Material shall be held in confidence for <strong>{formData.confidentialityYears}</strong> years from the date of disclosure.
      </p>

      <h3>4–5. IP Rights and Return</h3>
      <p>
        No rights under patents or copyrights are granted. Proprietary Material remains the property of the disclosing party
        and must be returned or destroyed on request (one legal copy may be retained).
      </p>

      <h3>6–7. Warranties and Export</h3>
      <p>
        Each party warrants it has the right to disclose. All materials are provided "as is". Export restrictions apply
        and written consent is needed before attempting to export any technical data.
      </p>

      <h3>8. Termination</h3>
      <ul>
        <li>Effective on last party signature.</li>
        <li>Terminates on written notice or after <strong>{formData.autoTerminationYears}</strong> years automatically.</li>
        <li>No obligation to purchase, perform services, or disclose materials.</li>
        <li>Binding on both parties and their successors.</li>
      </ul>

      <h3>9–11. Final Terms</h3>
      <p>
        This is the entire agreement and supersedes prior communications. No modification is valid unless in writing and signed by both parties.
      </p>

      <h3>12. Governing Law</h3>
      <p>
        This Agreement shall be governed by the laws of <strong>{formData.governingLaw}</strong>.
      </p>

      <p style={{ marginTop: "40px" }}>
        IN WITNESS WHEREOF, the parties hereto have caused this Agreement to be executed in duplicate.
      </p>

      <p>
        <strong>{formData.partyAName}</strong> <br />
        By: ______________________ <br />
        Name: <strong>{formData.partyARepresentative}</strong> <br />
        Title: <strong>{formData.partyATitle}</strong> <br />
        Date: <strong>{formData.partyADate}</strong>
      </p>

      <p>
        <strong>{formData.partyBName}</strong> <br />
        By: ______________________ <br />
        Name: <strong>{formData.partyBRepresentative}</strong> <br />
        Title: <strong>{formData.partyBTitle}</strong> <br />
        Date: <strong>{formData.partyBDate}</strong>
      </p>
    </div>
  );
};

export default NdaPreview;
