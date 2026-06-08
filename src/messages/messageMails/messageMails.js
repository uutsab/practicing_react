import React from "react";
import { useMails } from "./dataOfmessageMail";

export function MessageMails() {
  const Mails = useMails();
  const { handlemessageclick } = useMails();

  return (
    <>
      {Mails.map((mail) => (
        <div
          className="flex mb-2 hover:cursor-pointer"
          onClick={() => handlemessageclick(mail.id)}
          key={mail.id}
        >
          <img
            className="h-12 w-12 rounded-full object-cover"
            src={mail.profilePics}
            alt=""
          />
          <div className="text-sm">
            <h2>{mail.usernames}</h2>
            <p className="text-xs text-gray-400">
              {mail.usernames} send attachment .1w
            </p>
          </div>
        </div>
      ))}
    </>
  );
}
