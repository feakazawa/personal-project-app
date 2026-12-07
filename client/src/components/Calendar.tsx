import { useState } from "react";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";

type CalendarProps = {
  selected: Date;
  onDateChange: (date: Date) => void;
};

export function Calendar({ selected, onDateChange }: CalendarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const handleDate = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <button
        className="btn btn-lg btn-outline btn-accent my-10"
        onClick={handleDate}
      >
        {selected.toLocaleDateString("en-CA", options)}
      </button>

      {isOpen && (
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (date) {
              onDateChange(date);
              setIsOpen(false);
            }
          }}
        />
      )}
    </>
  );
}
