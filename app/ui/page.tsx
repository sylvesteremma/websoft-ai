import React from "react";
import Login from "../login/page";
import Background from "../background/page";

function Ui() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 items-center justify-center bg-white  gap-4">
      <Background />
      <Login />
    </div>
  );
}

export default Ui;
