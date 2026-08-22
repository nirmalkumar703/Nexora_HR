import { useState } from "react";

function LeaveForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    leave_type: "Paid",
    start_date: "",
    end_date: "",
    remarks: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (form.end_date < form.start_date) {
      setError(
        "End date cannot be before start date."
      );
      return;
    }

    try {
      await onSubmit(form);

      setForm({
        leave_type: "Paid",
        start_date: "",
        end_date: "",
        remarks: "",
      });
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <form
      className="leave-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="leave_type">
          Leave Type
        </label>

        <select
          id="leave_type"
          name="leave_type"
          value={form.leave_type}
          onChange={handleChange}
          required
        >
          <option value="Paid">Paid</option>
          <option value="Sick">Sick</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </div>

      <div className="leave-date-grid">
        <div className="form-group">
          <label htmlFor="start_date">
            Start Date
          </label>

          <input
            id="start_date"
            name="start_date"
            type="date"
            value={form.start_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="end_date">
            End Date
          </label>

          <input
            id="end_date"
            name="end_date"
            type="date"
            value={form.end_date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="remarks">
          Remarks
        </label>

        <textarea
          id="remarks"
          name="remarks"
          placeholder="Enter reason or additional information"
          value={form.remarks}
          onChange={handleChange}
          rows="4"
        />
      </div>

      {error && (
        <div className="profile-error">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="primary-button"
        disabled={loading}
      >
        {loading
          ? "Submitting..."
          : "Submit Leave Request"}
      </button>
    </form>
  );
}

export default LeaveForm;
