import React from "react";

const FranchisePreview = ({ formData }) => {
  return (
    <div className="franchise-agreement-preview" contentEditable suppressContentEditableWarning={true}>
      <h2 style={{ textAlign: "center" }}>DRAFT OF FRANCHISE AGREEMENT</h2>

      <p>
        This AGREEMENT entered into on the <strong>{formData.agreementDay}</strong> day of <strong>{formData.agreementMonth}</strong>, <strong>{formData.agreementYear}</strong>
      </p>

      <p>
        BETWEEN: <strong>{formData.companyName}</strong> Limited, a Company incorporated under the Companies Act,
        having its Registered Office at <strong>{formData.companyAddress}</strong>, represented by <strong>{formData.companyRepresentative}</strong>
        ("XYZ Limited") of the ONE PART;
      </p>

      <p>
        AND M/s <strong>{formData.agentFirmName}</strong>, a Partnership Firm, having its place of business at <strong>{formData.agentBusinessAddress}</strong>,
        represented by its Partner <strong>{formData.agentPartnerName}</strong> ("AGENT") of the OTHER PART.
      </p>

      <p>
        XYZ Limited wishes to promote <strong>{formData.productType}</strong> under its brand by appointing franchises.
        The Agent has agreed to set up one such retail outlet in <strong>{formData.city}</strong>.
      </p>

      <h3>Key Terms & Conditions</h3>
      <ul>
        <li>Outlet will be run in premises described as: <strong>{formData.schedulePremises}</strong></li>
        <li>Furnishing/decorating cost (approx.): Rs. <strong>{formData.decorationCost}</strong></li>
        <li>Shop name: <strong>{formData.shopName}</strong></li>
        <li>XYZ Limited will supply stock on consignment, to be sold at fixed prices.</li>
        <li>Agent employs necessary staff at own cost.</li>
      </ul>

      <h3>Agent’s Responsibilities</h3>
      <ul>
        <li>Pay rent, maintain lease for premises.</li>
        <li>No competing business allowed.</li>
        <li>No similar goods or use of brand/trademark beyond permission.</li>
        <li>Sales are cash only. Submit stock statements as required.</li>
        <li>Daily remittance of sales to XYZ’s designated account.</li>
        <li>Maintain stock, accounts, allow inspection.</li>
        <li>Bank Guarantee: Rs. <strong>{formData.bankGuarantee}</strong></li>
        <li>Agent liable for any loss/damage to stock.</li>
      </ul>

      <h3>Duration</h3>
      <p>
        This agreement is valid for <strong>{formData.durationYears}</strong> years from <strong>{formData.startDate}</strong>.
        <br />
        Can be extended in writing. Termination:
      </p>
      <ul>
        <li>By either party with <strong>{formData.terminationNotice}</strong> days notice.</li>
        <li>By XYZ Limited for misconduct, breach, dissolution, or insolvency.</li>
      </ul>

      <h3>Commission</h3>
      <p>
        Agent is entitled to <strong>{formData.commissionRate}</strong>% commission on net sale price (excluding tax, packing, etc.).
        Payable monthly by <strong>{formData.commissionPayoutDay}</strong>.
      </p>

      <h3>Security Deposit</h3>
      <p>
        Agent deposits Rs. <strong>{formData.securityDeposit}</strong> via Pay Order No. <strong>{formData.payOrderNo}</strong> dated <strong>{formData.payOrderDate}</strong>
        drawn on <strong>{formData.bankName}</strong> Branch <strong>{formData.bankBranch}</strong>.
      </p>

      <h3>Jurisdiction</h3>
      <p>
        This Agreement is executed in <strong>{formData.executionCity}</strong>.
        Only courts in <strong>{formData.jurisdictionCity}</strong> shall have jurisdiction.
      </p>

      <h3>Schedule of Premises</h3>
      <p>
        Premises No: <strong>{formData.premisesNumber}</strong><br />
        Address: <strong>{formData.premisesAddress}</strong><br />
        Measurements: East to West: <strong>{formData.eastWest}</strong>, North to South: <strong>{formData.northSouth}</strong><br />
        Boundaries — East: <strong>{formData.boundaryEast}</strong>, West: <strong>{formData.boundaryWest}</strong>, North: <strong>{formData.boundaryNorth}</strong>, South: <strong>{formData.boundarySouth}</strong>
      </p>

      <p style={{ marginTop: "40px" }}>IN WITNESS WHEREOF the parties have executed this Agreement.</p>

      <p>Place: <strong>{formData.place}</strong></p>
      <p>Dated: <strong>{formData.date}</strong></p>

      <p><strong>For XYZ Limited</strong></p>
      <p><strong>WITNESSES</strong></p>
      <ol>
        <li>{formData.witness1}</li>
        <li>{formData.witness2}</li>
      </ol>

      <p><strong>AGENT</strong></p>
    </div>
  );
};

export default FranchisePreview;
