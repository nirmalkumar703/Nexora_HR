import { useEffect, useState } from "react";
import {
  getMyProfile,
  updateMyProfile,
} from "../../services/employeeService";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      setLoading(true);
      setError("");

      const response = await getMyProfile();

      if (response.success) {
        const data = response.data;

        setProfile(data);

        setForm({
          full_name: data.full_name || "",
          phone: data.phone || "",
          address: data.address || "",
        });
      }
    } catch (error) {
      console.error("Profile loading error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await updateMyProfile(form);

      if (response.success) {
        setProfile((previous) => ({
          ...previous,
          ...response.data,
        }));

        setForm({
          full_name: response.data.full_name || "",
          phone: response.data.phone || "",
          address: response.data.address || "",
        });

        setMessage("Profile updated successfully.");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="profile-page">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="profile-page">
        <div className="profile-error">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">

      {/* Page Header */}

      <div className="profile-header">
        <div>
          <p className="dashboard-label">
            Employee Portal
          </p>

          <h1>My Profile</h1>

          <p>
            View and update your personal information.
          </p>
        </div>
      </div>

      <div className="profile-container">

        {/* Profile Summary */}

        <section className="profile-card">

          <div className="profile-avatar">
            {profile?.full_name
              ? profile.full_name
                  .charAt(0)
                  .toUpperCase()
              : "U"}
          </div>

          <h2>
            {profile?.full_name || "Employee"}
          </h2>

          <p>
            {profile?.designation || "Employee"}
          </p>

          <div className="profile-meta">

            <div>
              <span>Employee ID</span>
              <strong>
                {profile?.employee_id || "-"}
              </strong>
            </div>

            <div>
              <span>Email</span>
              <strong>
                {profile?.email || "-"}
              </strong>
            </div>

            <div>
              <span>Role</span>
              <strong>
                {profile?.role || "-"}
              </strong>
            </div>

          </div>
        </section>

        {/* Profile Form */}

        <section className="profile-form-card">

          <div className="section-header">
            <div>
              <h2>Personal Information</h2>

              <p>
                Update information that you control.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="profile-form-grid">

              {/* Employee editable */}

              <div className="form-group">
                <label htmlFor="full_name">
                  Full Name
                </label>

                <input
                  id="full_name"
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  Phone
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="form-group profile-full-width">
                <label htmlFor="address">
                  Address
                </label>

                <textarea
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  rows="4"
                />
              </div>

              {/* HR controlled */}

              <div className="form-group">
                <label htmlFor="employee_id">
                  Employee ID
                </label>

                <input
                  id="employee_id"
                  value={profile?.employee_id || ""}
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email
                </label>

                <input
                  id="email"
                  value={profile?.email || ""}
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">
                  Department
                </label>

                <input
                  id="department"
                  value={
                    profile?.department ||
                    "Not assigned"
                  }
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="designation">
                  Designation
                </label>

                <input
                  id="designation"
                  value={
                    profile?.designation ||
                    "Not assigned"
                  }
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="joining_date">
                  Joining Date
                </label>

                <input
                  id="joining_date"
                  value={
                    profile?.joining_date ||
                    "Not assigned"
                  }
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">
                  Role
                </label>

                <input
                  id="role"
                  value={profile?.role || ""}
                  disabled
                />
              </div>

            </div>

            {error && (
              <div className="profile-error">
                {error}
              </div>
            )}

            {message && (
              <div className="profile-success">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>

          </form>
        </section>

      </div>
    </div>
  );
}

export default Profile;