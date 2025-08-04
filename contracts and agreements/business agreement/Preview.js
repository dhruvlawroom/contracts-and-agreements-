import React from "react";

const BusinessServicePreview = ({ formData }) => {
  return (
    <div className="business-service-agreement-preview" contentEditable suppressContentEditableWarning={true}>
      <h2 style={{ textAlign: "center" }}>DRAFT OF BUSINESS SERVICE AGREEMENT</h2>

      <p>
        AGREEMENT made at <strong>{formData.agreementLocation}</strong> this ____ day of _______ 20____ BETWEEN
        <strong> {formData.centreName} </strong> situated at <strong>{formData.centreAddress}</strong> (hereinafter referred to as "the Centre")
        of the One Part AND <strong>{formData.clientCompany}</strong>, a Company incorporated under <strong>{formData.clientIncorporationLaw}</strong> and
        having its corporate/registered office at <strong>{formData.clientAddress}</strong> (hereinafter called "the Client").
      </p>

      <p>
        AND WHEREAS the Centre is a member of <strong>{formData.societyName}</strong> Society, having its registered address at
        <strong>{formData.societyAddress}</strong> and hereinafter referred to as the "said Society" and is in possession of the premises
        <strong>{formData.premisesDetails}</strong>, hereinafter referred to as the "said Premises".
      </p>

      <p>
        AND WHEREAS the Centre is carrying on the business of providing office services in the name and style of
        <strong>{formData.businessName}</strong> at the said premises and has made arrangements to render office facilities and services.
      </p>

      <p>
        AND WHEREAS the client is carrying on the business of <strong>{formData.clientBusiness}</strong> and desires to avail office facilities.
        The Centre has agreed to grant the same on mutual terms.
      </p>

      <h3>1. Office Facilities</h3>
      <p>
        The Centre hereby agrees to grant to the Client certain office facilities in the said premises as set out herein. The Client
        may use a portion of the premises along with furniture, peon services, telephone connections (including ISD), air-conditioner,
        and any additional facilities the Centre provides.
      </p>

      <h3>2. Client Responsibilities</h3>
      <ul>
        <li>Take care of Centre property and return in good condition (normal wear & tear excepted).</li>
        <li>Not bring hazardous items into the Centre.</li>
        <li>Use the Centre for commercial, lawful purposes only.</li>
        <li>Indemnify the Centre against any misuse or illegal use.</li>
        <li>Not allow outsiders to use the premises.</li>
        <li>Vacate the premises upon end or termination of the agreement.</li>
        <li>Follow Society rules and keep the Centre indemnified against violations.</li>
        <li>Seek written consent before altering the premises.</li>
      </ul>

      <h3>3. Centre's Duties</h3>
      <ul>
        <li>Keep the Centre clean and powered.</li>
        <li>Provide a common peon facility.</li>
        <li>Give access to 3 telephone lines (one with STD).</li>
      </ul>

      <h3>4. Payment & Charges</h3>
      <p>
        The term of this arrangement shall be for 3 months, renewable for similar terms.
        <br />
        Standard charges:
      </p>
      <ul>
        <li>First 4 quarters: Rs. <strong>{formData.quarter1Fee}</strong>/-</li>
        <li>Next 4 quarters: Rs. <strong>{formData.quarter2Fee}</strong>/-</li>
        <li>Last 4 quarters: Rs. <strong>{formData.quarter3Fee}</strong>/-</li>
      </ul>
      <p>
        The Client shall also pay phone, electricity, and other actual usage charges. Bills must be paid within 1 week.
      </p>

      <h3>5. General Terms</h3>
      <ul>
        <li>The arrangement is temporary and non-transferable.</li>
        <li>No tenancy or protected rights are created.</li>
        <li>Client can display a name board.</li>
        <li>If bills remain unpaid for <strong>{formData.duePeriod}</strong>, Centre may restrict access after notice.</li>
        <li>Centre not liable for theft or injury.</li>
        <li>Centre may terminate for breach after notice period of <strong>{formData.breachNoticePeriod}</strong> days.</li>
        <li>Security deposit: Rs. <strong>{formData.securityDeposit}</strong>/-, refundable post clearance of dues.</li>
        <li>Termination notice by Centre: 3 months.</li>
        <li>Post-termination damages: Rs. <strong>{formData.liquidatedDamages}</strong>/-, manse profit: Rs. <strong>{formData.manseProfitPerDay}</strong> per day.</li>
      </ul>

      <h3>6. Dispute Resolution</h3>
      <p>
        Any dispute shall be referred to Mr. <strong>{formData.arbitratorName}</strong> having office at <strong>{formData.arbitratorAddress}</strong>, as per the Arbitration and Conciliation Act, 1996.
      </p>

      <p style={{ marginTop: "40px" }}>IN WITNESS WHEREOF the parties have signed this agreement on the date first mentioned above.</p>

      <p><strong>SIGNED AND DELIVERED by</strong> {formData.centreSignatory} (as partner/proprietor of the Centre)</p>
      <p><strong>In the presence of:</strong> {formData.centreWitness}</p>

      <p><strong>SIGNED AND DELIVERED by</strong> {formData.clientSignatory} (for the Client)</p>
      <p><strong>In the presence of:</strong> {formData.clientWitness}</p>
    </div>
  );
};

export default BusinessServicePreview;
