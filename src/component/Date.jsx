import { useState, useEffect } from "react";

const DateDisplay = () => {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new window.Date(); // optional safety
      const dayOfWeek = now
        .toLocaleDateString("en-US", { weekday: "short" })
        .toLowerCase();
      const month = now
        .toLocaleDateString("en-US", { month: "short" })
        .toLowerCase();
      const day = now.getDate();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");

      setDateTime(`${dayOfWeek} ${month} ${day} ${hours}:${minutes}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return <div><p>{dateTime}</p></div>;
};

export default DateDisplay;
