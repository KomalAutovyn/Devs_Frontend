"use client";
import AButton from "@/components/atoms/Buttton";
import AInput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import ATextArea from "@/components/atoms/textArea";
import axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";

const Sender = () => {
  const [userId, setUserId] = useState("");
  const [notification, setNotification] = useState({
    id: "",
    title: "",
    body: "",
  });
//hr

  const sendTokenToBackend = async (token) => {
    try {
      console.log(token, "token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/noti`,
        {
          userId,
          token,
        }
      );
      console.log("Token sent to backend successfully:", response.data);
      Swal.fire({
        icon: "success",
        title: "Token sent to backend successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error("Error sending token to backend:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to send token to backend. Please try again later.",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const subscribeToPushNotifications = async () => {
    try {
      console.log("oiu");
      const permission = await Notification.requestPermission();
      console.log(permission, "permission");
      if (permission !== "granted") {
        throw new Error("Permission not granted for notifications");
      }
      const registration = await navigator.serviceWorker.register(
        "/service-wroker.ts"
      );
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
      });
      console.log("Push subscription:", subscription);
      const token = subscription.toJSON().endpoint;
      await sendTokenToBackend(token);
    } catch (error) {
      console.error("Error subscribing to push notifications:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to subscribe to push notifications. Please try again later.",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const sendNotification = async () => {
    try {
      console.log(notification)
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/noti`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(notification),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to send notification");
      }

      Swal.fire({
        icon: "success",
        title: "Notification sent successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error("Error sending notification:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to send notification. Please try again later.",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const handleInputChange = (name, value) => {
    setNotification((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-6">
        <div className="p-2">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                Notification Sender
              </h1>
              <div className="flex flex-wrap">
                <AInput
                  type="text"
                  title="User ID"
                  value={notification.id}
                  name="id"
                  handleInputChange={handleInputChange}
                />
                <AInput
                  type="text"
                  title="Title"
                  value={notification.title}
                  name="title"
                  handleInputChange={handleInputChange}
                />
                <ATextArea
                  title="Body"
                  value={notification.body}
                  name="body"
                  handleInputChange={handleInputChange}
                />
                <AButton
                  color="primary"
                  text="Subscribe to Push Notifications"
                  onClick={subscribeToPushNotifications}
                />
                <AButton
                  color="primary"
                  text="Send Notification"
                  onClick={sendNotification}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Sender;
