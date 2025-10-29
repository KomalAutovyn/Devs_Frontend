"use client";
import React from 'react'
import MainTemplate from '../SelfBankTrf/MainTemplate';

const page = () => {
  return (
    <div>
      <MainTemplate typeOfPayment={"MSIL"} pageHeading={"Msil Payment"} />
    </div>
  )
}

export default page

