import React, { createContext, useContext, useState } from "react";

const MailContext = createContext();

const MailProvider = ({ children }) => {
  const Mails = [
    {
      id: 1,
      usernames: "utsab",
      profilePics:
        "https://i.pinimg.com/474x/63/11/db/6311db3f46e81ba72783cfd8e82f94cf.jpg",
    },
    {
      id: 2,
      usernames: "utsab",
      profilePics:
        "https://i.pinimg.com/474x/ca/b4/7b/cab47b73f9062bf9fb0ef03589622b35.jpg",
    },
    {
      id: 3,
      usernames: "ron",
      profilePics:
        "https://i.pinimg.com/474x/ea/54/fd/ea54fde29b9bdc0c56c32f2772bc6c7e.jpg",
    },
    {
      id: 4,
      usernames: "sam",
      profilePics:
        "https://i.pinimg.com/474x/31/f5/4d/31f54da1a565aa38e47f2cd67d532b1f.jpg",
    },
    {
      id: 5,
      usernames: "emmma",
      profilePics:
        "https://i.pinimg.com/474x/02/03/5a/02035aba00f43fcf78afde9ea3e4cc70.jpg",
    },
    {
      id: 6,
      usernames: "jordan",
      profilePics:
        "https://i.pinimg.com/474x/0d/9e/fd/0d9efdf59761d4bb2f126e4c26389ba2.jpg",
    },
    {
      id: 7,
      usernames: "nick",
      profilePics:
        "https://i.pinimg.com/474x/74/c9/d7/74c9d7fef1de4c2411e028bead3f5d23.jpg",
    },
  ];

  const [conditons, setConditions] = useState(Array(Mails.id).fill(false));

  const handlemessageclick = (index) => {
    setConditions((prevConditions) => {
      const newConditions = [...prevConditions];
      newConditions[index] = true;
      return newConditions;
    });
    console.log(`Clicked item with ID: ${Mails.id}`);
  };

  const contexValue = {
    conditons,
    handlemessageclick,
    Mails,
  };

  return (
    <MailProvider.Provider value={contexValue}>
      {children}
    </MailProvider.Provider>
  );
};

export const useMails = () => useContext(MailContext);
export default MailProvider;
