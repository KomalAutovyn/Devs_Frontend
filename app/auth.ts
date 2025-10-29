import axios from "axios";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { treeData } from "@/constant/modules";

const getAllKeysFromTree = (treeData) => {
  const keys = [];

  const traverseTree = (nodes) => {
    nodes.forEach((node) => {
      keys.push(node.key); // Add the current node's key
      if (node.children) {
        traverseTree(node.children); // Recursively traverse the children
      }
    });
  };

  traverseTree(treeData);
  return keys;
};

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      async authorize(credentials) {
        try {


          if (!credentials || !credentials.username || !credentials.password)
            return null;
          const res = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/users/login`,
            {
              User_Name: credentials?.username,
              Password: credentials?.password,
              Year: credentials.Year,
              Comp_Code: credentials.Comp_Code,
            },
            {
              headers: {
                compcode: `${credentials.Comp_Code}-${credentials.Year}`,
              },
            }
          );
          const user = await res.data;
          if (user.email) {
            return user;
          } else {
            return null;
          }
        } catch (err) {
          return null;
        }
      },
    }),
  ],
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/",
  },
  callbacks: {
    jwt: async ({ token, user, trigger, session }) => {
      if (user) {
        token.DB = user.DB;
        token.Comp_Code = user.Comp_Code || null;
        token.emp_dms_code = user.emp_dms_code || null;
        token.role = user?.id == 1 ? getAllKeysFromTree(treeData) : user.role as any;
        token.role1 = user.role1 as any;
        token.id = user.id;
        token.multi = user.multi as any;
        token.branch = (user.branch as any) || "";
        token.EMPCODE = (user.EMPCODE as any) || null;
        token.SRNO = (user.SRNO as any) || null;
        token.branchName = user?.branchName || null;
        token.AutoVynRights = user?.AutoVynRights || null;
        token.Deal = user?.Deal || [];
        token.Primary_Branch = user?.Primary_Branch;
        token.Year = user?.Year;
        token.shortcuts = user?.shortcuts;
token.DemoCarOtp = user?.DemoCarOtp;
        token.Banking_Payment_Link = user?.Banking_Payment_Link;
        token.FinalEmp_Loc = user?.FinalEmp_Loc;
        token.GP_KM_IMG = user?.GP_KM_IMG;
        token.FINANCE_PAYMENT_MODE = user?.FINANCE_PAYMENT_MODE;
        token.FINANCE_DATE = user?.FINANCE_DATE;
        token.PO_Automail = user?.PO_Automail;
        token.EmpMasterOtp = user?.EmpMasterOtp;
        token.TVIICM_DELV_CHALLAN = user?.TVIICM_DELV_CHALLAN;
        token.TV_SCRAP = user?.TV_SCRAP;
        token.TV_MODLCODE = user?.TV_MODLCODE;
        token.Banking_AccountNo_Verify = user?.Banking_AccountNo_Verify;
        token.Banking_IFSC_Verfy = user?.Banking_IFSC_Verfy;
        token.Expense_Financial_Posting = user?.Expense_Financial_Posting;
        token.Digilocker_Linked = user?.Digilocker_Linked;
        token.Discount_Appr_Column = user?.Discount_Appr_Column;
        token.FINANCE_GST_INCLUDED = user?.FINANCE_GST_INCLUDED;

      }
      if (trigger === "update") {
        return { ...token, ...session.user };
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (session?.user) {
        session.user.branchName = token?.branchName;
        session.user.DB = token.DB;
        session.user.Comp_Code = token.Comp_Code || null;
        session.user.role = token.role;
        session.user.role1 = token.role1;
        session.user.id = token.id;
        session.user.multi = token.multi;
        session.user.branch = token.branch || 0;
        session.user.EMPCODE = token.EMPCODE || 0;
        session.user.SRNO = token.SRNO || 0;
        session.user.emp_dms_code = token.emp_dms_code || 0;
        session.user.AutoVynRights = token.AutoVynRights || 0;
        session.user.Deal = token.Deal || [];
        session.user.Primary_Branch = token.Primary_Branch;
        session.user.Year = token.Year;
        session.user.shortcuts = token.shortcuts;
session.user.DemoCarOtp = token.DemoCarOtp;
        session.user.Banking_Payment_Link = token.Banking_Payment_Link;
        session.user.FinalEmp_Loc = token.FinalEmp_Loc;
        session.user.GP_KM_IMG = token.GP_KM_IMG;
        session.user.FINANCE_PAYMENT_MODE = token.FINANCE_PAYMENT_MODE;
        session.user.FINANCE_DATE = token.FINANCE_DATE;
        session.user.PO_Automail = token.PO_Automail;
        session.user.EmpMasterOtp = token.EmpMasterOtp;
        session.user.TVIICM_DELV_CHALLAN = token.TVIICM_DELV_CHALLAN;
        session.user.TV_SCRAP = token.TV_SCRAP;
        session.user.TV_MODLCODE = token.TV_MODLCODE;
        session.user.Banking_AccountNo_Verify = token.Banking_AccountNo_Verify;
        session.user.Banking_IFSC_Verfy = token.Banking_IFSC_Verfy;
        session.user.Expense_Financial_Posting = token.Expense_Financial_Posting;
        session.user.Digilocker_Linked = token.Digilocker_Linked;
        session.user.Discount_Appr_Column = token.Discount_Appr_Column;
        session.user.FINANCE_GST_INCLUDED = token.FINANCE_GST_INCLUDED;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 28800,
  },
});
