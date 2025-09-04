import React, { useState } from "react";
import Navbar from "./layout/Navbar";
import DtrTable from "./dtr/DtrTable";
import LeaveCreditsTable from "./dtr/LeaveCreditsTable";
import Modal from "./common/Modal";
import DtrTimeInOutModal from "./dtr/DtrTimeInOutModal";
import "../styles/Dashboard.css";
import Button from "./common/Button";
import db from "../data/db.json";

const Dashboard = () => {
  const [isTimeModalOpen, setIsTimeModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState("");
  const [isTimedIn, setIsTimedIn] = useState(false);
  const [dtrRecords, setDtrRecords] = useState(db.dtr);

  const handleTimeIn = () => {
    setModalAction("timeIn");
    setIsTimeModalOpen(true);
  };

  const handleTimeOut = () => {
    setModalAction("timeOut");
    setIsTimeModalOpen(true);
  };

  const closeModal = () => {
    setIsTimeModalOpen(false);
    setModalAction("");
  };

  const confirmAction = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const timeStr = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    if (modalAction === "timeIn") {
      const newRecord = {
        id: dtrRecords.length + 1,
        employeeId: 1, // Assuming a single employee for this example
        date: dateStr,
        timeIn: timeStr,
        timeOut: null,
      };
      setDtrRecords((prevRecords) => [newRecord, ...prevRecords]);
      setIsTimedIn(true);
    } else if (modalAction === "timeOut") {
      const latestRecord = dtrRecords[0];
      if (latestRecord && !latestRecord.timeOut) {
        const updatedRecords = [
          { ...latestRecord, timeOut: timeStr },
          ...dtrRecords.slice(1),
        ];
        setDtrRecords(updatedRecords);
        setIsTimedIn(false);
      }
    }
    closeModal();
  };

  return (
    <div className="dashboard-page">
      <Navbar />
      <div className="dashboard-content">
        <div className="dashboard-grid">
          <div className="card my-attendance-card">
            <div className="card-header">
              <h3>My Attendance</h3>
              {isTimedIn ? (
                <Button
                  onClick={handleTimeOut}
                  className="time-in-out-btn time-out"
                >
                  Time Out
                </Button>
              ) : (
                <Button onClick={handleTimeIn} className="time-in-out-btn">
                  Time In
                </Button>
              )}
            </div>
            <DtrTable dtrRecords={dtrRecords} />
          </div>
          <div className="card leave-credits-card">
            <div className="card-header">
              <h3>Leave Credits</h3>
              <Button className="apply-btn">Apply</Button>
            </div>
            <LeaveCreditsTable />
          </div>
        </div>
      </div>
      {isTimeModalOpen && (
        <Modal onClose={closeModal}>
          <DtrTimeInOutModal
            action={modalAction}
            onConfirm={confirmAction}
            onCancel={closeModal}
          />
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;
