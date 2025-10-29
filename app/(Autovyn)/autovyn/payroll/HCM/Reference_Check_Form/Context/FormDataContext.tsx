import React, { createContext, useState, useContext } from "react";

// Define interface for Attachments
interface Attachment {
  imagePath: string;
  description: string;
  misspunch_inout?: string | number | null;
}

// Define FormData Interface
export interface FormData {
  CandidateName: string | null;
  Date_Of_Request: string | null;
  CandidateAddress: string | null;
  MobileNo: string | null;
  Email: string | null;
  AadharNo: string | null;
  PanCard: string | null;
  City: string | null;
  State: string | null;
  DOB: string | null;
  CandidateImage: string | null;
  PositionAppliedFor: string | null;
  PreviousContactName: string | null;
  Date_Of_Reference: string | null;
  PreviousCompanyName: string | null;
  PreviousAddress: string | null;
  ReferenceMobileNo: string | null;
  ReferenceEmail: string | null;
  RelationToCandidate: string | null;
  EmployeeStartDate: string | null;
  EmployeeEndDate: string | null;
  PreviousPosition: string | null;
  PreviousSalary: string | null;
  ReasonForSeperation: string | null;
  SeperationVoluntary: boolean | null;
  EligileForRehire: boolean | null;
  LengthTimeKnown: string | null;
  Strength: string | null;
  Weakness: string | null;
  Skills: string | null;
  Issues: string | null;
  LandloardName: string | null;
  LandlordAddress: string | null;
  LandlordMobileNo: string | null;
  LandlordEmail: string | null;
  MoveInDate: string | null;
  MoveOutDate: string | null;
  MonthlyRent: string | null;
  DidCandidate_make_Timely_Payement: boolean | null;
  Candidate_Complaint: string | null;
  LandlordIssues: string | null;
  DidCandidate_give_Proper_Notice: boolean | null;
  NewCompanyName: string | null;
  NewCompanyContactName: string | null;
  NewCompanyAddress: string | null;
  NewCompanyMobileNo: string | null;
  NewCompanyEmail: string | null;
  Created_By: string | number | null;
  Loc_code: string | number | null;
  Verication_Status: string | number | null;
  Receipt_No: string | number | null;
  Receipt_Date: string | number | null;
  Agency_Remark: string | number | null;
  Verification_Documents: any[]; // Define proper type if known
  Attachments: Attachment[];
}

// Create Context
const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    CandidateName: null,
    Date_Of_Request: null,
    CandidateAddress: null,
    MobileNo: null,
    Email: null,
    AadharNo: null,
    PanCard: null,
    City: null,
    State: null,
    DOB: null,
    CandidateImage: null,
    PositionAppliedFor: null,
    PreviousContactName: null,
    Date_Of_Reference: null,
    PreviousCompanyName: null,
    PreviousAddress: null,
    ReferenceMobileNo: null,
    ReferenceEmail: null,
    RelationToCandidate: null,
    EmployeeStartDate: null,
    EmployeeEndDate: null,
    PreviousPosition: null,
    PreviousSalary: null,
    ReasonForSeperation: null,
    SeperationVoluntary: null,
    EligileForRehire: null,
    LengthTimeKnown: null,
    Strength: null,
    Weakness: null,
    Skills: null,
    Issues: null,
    LandloardName: null,
    LandlordAddress: null,
    LandlordMobileNo: null,
    LandlordEmail: null,
    MoveInDate: null,
    MoveOutDate: null,
    MonthlyRent: null,
    DidCandidate_make_Timely_Payement: null,
    Candidate_Complaint: null,
    LandlordIssues: null,
    DidCandidate_give_Proper_Notice: null,
    NewCompanyName: null,
    NewCompanyContactName: null,
    NewCompanyAddress: null,
    NewCompanyMobileNo: null,
    NewCompanyEmail: null,
    Verication_Status: null,
    Receipt_No: null,
    Receipt_Date: null,
    Agency_Remark: null,
    Verification_Documents: [],
    Created_By: null,
    Loc_code: null,
    Attachments: [],
  },
  setFormData: () => {},
});

// Hook for using Form Data
export const useFormData = () => {
  return useContext(FormDataContext);
};

// Provider Component
interface FormDataProviderProps {
  children: React.ReactNode;
}

export const FormDataProvider: React.FC<FormDataProviderProps> = ({ children }) => {
  const [formData, setFormData] = useState<FormData>({
    CandidateName: null,
    Date_Of_Request: null,
    CandidateAddress: null,
    MobileNo: null,
    Email: null,
    AadharNo: null,
    PanCard: null,
    City: null,
    State: null,
    DOB: null,
    CandidateImage: null,
    PositionAppliedFor: null,
    PreviousContactName: null,
    Date_Of_Reference: null,
    PreviousCompanyName: null,
    PreviousAddress: null,
    ReferenceMobileNo: null,
    ReferenceEmail: null,
    RelationToCandidate: null,
    EmployeeStartDate: null,
    EmployeeEndDate: null,
    PreviousPosition: null,
    PreviousSalary: null,
    ReasonForSeperation: null,
    SeperationVoluntary: null,
    EligileForRehire: null,
    LengthTimeKnown: null,
    Strength: null,
    Weakness: null,
    Skills: null,
    Issues: null,
    LandloardName: null,
    LandlordAddress: null,
    LandlordMobileNo: null,
    LandlordEmail: null,
    MoveInDate: null,
    MoveOutDate: null,
    MonthlyRent: null,
    DidCandidate_make_Timely_Payement: null,
    Candidate_Complaint: null,
    LandlordIssues: null,
    DidCandidate_give_Proper_Notice: null,
    NewCompanyName: null,
    NewCompanyContactName: null,
    NewCompanyAddress: null,
    NewCompanyMobileNo: null,
    NewCompanyEmail: null,
    Verication_Status: null,
    Receipt_No: null,
    Receipt_Date: null,
    Agency_Remark: null,
    Verification_Documents: [],
    Created_By: null,
    Loc_code: null,
    Attachments: [],
  });

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};

export default FormDataContext;
