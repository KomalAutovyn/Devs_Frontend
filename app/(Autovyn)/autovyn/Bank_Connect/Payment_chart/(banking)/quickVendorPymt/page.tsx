"use client"
import React from 'react'
import MainTemplate from '../SelfBankTrf/MainTemplate'

const page = () => {
  return (
    <div>
      <MainTemplate typeOfPayment={"QUICK_VENDOR"} pageHeading={"Quick Vendor Payment"} />
    </div>
  )
}

export default page
