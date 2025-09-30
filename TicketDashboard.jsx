import React, { useState } from "react";
import "./TicketDashboard.css";

export default function TicketDashboard() {
  const [tickets] = useState([
    {
      id: 1,
      title: "Email not working",
      description: "User unable to send/receive emails in Outlook.",
      status: "Open",
      priority: "High",
      requester: "John Doe",
      department: "Finance",
      assignedTo: "IT Team - Alice",
      date: "2025-09-05",
    },
    {
      id: 2,
      title: "Software installation",
      description: "Need MS Office 365 installed for new employee laptop.",
      status: "In Progress",
      priority: "Medium",
      requester: "Mary Johnson",
      department: "HR",
      assignedTo: "IT Team - Bob",
      date: "2025-09-06",
    },
    {
      id: 3,
      title: "System slow",
      description: "Laptop running slow; performance optimization required.",
      status: "Closed",
      priority: "Low",
      requester: "David Smith",
      department: "Sales",
      assignedTo: "IT Team - Charlie",
      date: "2025-09-07",
    },
  ]);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">IT Support Ticket Dashboard</h1>
      <div className="ticket-grid">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="ticket-card">
            <h2>{ticket.title}</h2>
            <p className="ticket-desc">{ticket.description}</p>

            <p>
              <strong>Status:</strong>{" "}
              <span className={`status ${ticket.status.replace(" ", "").toLowerCase()}`}>
                {ticket.status}
              </span>
            </p>
            <p>
              <strong>Priority:</strong>{" "}
              <span className={`priority ${ticket.priority.toLowerCase()}`}>
                {ticket.priority}
              </span>
            </p>
            <p>
              <strong>Requester:</strong> {ticket.requester}
            </p>
            <p>
              <strong>Department:</strong> {ticket.department}
            </p>
            <p>
              <strong>Assigned To:</strong> {ticket.assignedTo}
            </p>
            <p>
              <strong>Date:</strong> {ticket.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
