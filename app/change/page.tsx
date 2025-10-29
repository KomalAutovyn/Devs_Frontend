"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { ChangePassword } from "@/action/loginAction";
import Image from "next/image";
import { useCurrentUser } from "../hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Index() {
  const user = useCurrentUser();
  const router = useRouter()
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();

  const [errormsg, setErrorMsg] = useState(null);
  const onSubmit = async (data) => {
    const formdata = {
      ...data,
      username: user?.id
    }
    if (data.confirmpassword !== data.newpassword) {
      Swal.fire({
        icon: "warning",
        title: "New Password and Confirm Password Is not Matched",
      })
      return;
    }
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_URL}/users/passwordChange`,
        formdata,
        {
          headers: {
            compcode: user?.Comp_Code,
            name:user?.name,
          }
        }
      )
      Swal.fire({
        icon: "success",
        title: "Password Change Successfully",
      }).then(function () {
        router.push('/autovyn')
      })
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: `${err.response?.data?.Message}`,
      })
      console.log(err)

    }

  };

  return (
    <div className="min-h-screen  py-6 flex flex-col justify-center sm:py-12  ">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-b300 to-b600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-10 bg-opacity-100 bg-[#FFD0B3] dark:bg-dark dark:bg-opacity-100 shadow-lg sm:rounded-3xl sm:p-20">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="max-w-md mx-auto">
              <div className="flex items-center">
                <h1 className="text-2xl font-semibold uppercase flex">
                  <Image src="/logo.png" alt="Autovyn" width={60} height={60} />
                  Change Your Password
                </h1>
              </div>

              <div className="divide-y divide-gray-200">
                <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                  <div className="w-full  px-1">
                    <fieldset>
                      <label
                        className="block uppercase  text-xs font-bold mb-1"
                        htmlFor="Password"
                      >
                        current Password
                      </label>
                      <input
                        className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                        type="password"
                        {...register("password", { required: true })}
                      />
                      {errors.password?.type == "required" && (
                        <p className="text-xs uppercase font-bold mb-1 text-exit">
                          Password Required
                        </p>
                      )}
                    </fieldset>
                  </div>
                  {errormsg && (
                    <div className="text-md uppercase text-center font-bold mb-1 text-exit">
                      {errormsg}
                    </div>
                  )}
                  <div className="w-full  px-1">
                    <fieldset>
                      <label
                        className="block uppercase  text-xs font-bold mb-1"
                        htmlFor="newpassword"
                      >
                        New Password
                      </label>
                      <input
                        className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                        type="password"
                        {...register("newpassword", { required: true })}
                      />
                      {errors.newpassword?.type == "required" && (
                        <p className="text-xs uppercase font-bold mb-1 text-exit">
                          New Password Required
                        </p>
                      )}
                    </fieldset>
                  </div>
                  {errormsg && (
                    <div className="text-md uppercase text-center font-bold mb-1 text-exit">
                      {errormsg}
                    </div>
                  )}
                  <div className="w-full  px-1">
                    <fieldset>
                      <label
                        className="block uppercase  text-xs font-bold mb-1"
                        htmlFor="confirmpassword"
                      >
                        Confirm New Password
                      </label>
                      <input
                        className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                        type="password"
                        {...register("confirmpassword", { required: true })}
                      />
                      {errors.newpassword?.type == "required" && (
                        <p className="text-xs uppercase font-bold mb-1 text-exit">
                          Confirm  New Password Required
                        </p>
                      )}
                    </fieldset>
                  </div>
                  {errormsg && (
                    <div className="text-md uppercase text-center font-bold mb-1 text-exit">
                      {errormsg}
                    </div>
                  )}
                  <div className="relative text-center">
                    <fieldset>
                      <button
                        className={`uppercase mx-2 font-bold text-lg rounded-lg text-white bg-primary px-6 py-1 transition-transform transform hover:-rotate-1 hover:scale-105`}
                        type="submit"
                      >
                        Submit
                      </button>
                    </fieldset>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
