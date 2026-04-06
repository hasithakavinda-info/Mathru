import * as React from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

const CustomCalendar = () => {
  const [selected, setSelected] = React.useState(new Date());

  return (
    <div className="bg-white rounded-2xl p-6 shadow w-fit">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={setSelected}
        className="text-sm"
      />
    </div>
  );
};

export default CustomCalendar;
