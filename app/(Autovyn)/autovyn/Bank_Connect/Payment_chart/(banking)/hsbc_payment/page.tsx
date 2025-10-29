"use client"
import React from 'react'
import MainTemplate from '../SelfBankTrf/MainTemplate'

const page = () => {
  return (
    <div>
      <MainTemplate typeOfPayment={"HSBC"} pageHeading={"HSBC AUTO DEBIT"} />
    </div>
  )
}

export default page
