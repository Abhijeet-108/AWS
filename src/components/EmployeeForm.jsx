import { useEffect, useState } from "react";
import './EmployeeForm.css';

const initialForm = {
  name: "",
  email: "",
  department: "",
  position: "",
  salary: "",
};

const EmployeeForm = ({
  employee,
  onSubmit,
  onCancel,
}) => {
    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        if (employee) {
            setForm({
                name: employee.name || "",
                email: employee.email || "",
                department: employee.department || "",
                position: employee.position || "",
                salary: employee.salary || "",
            });
        } else {
            setForm(initialForm);
        }
    }, [employee]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            ...form,
            salary: Number(form.salary),
        });
    };

    return (
        <form className="employee-form glass" onSubmit={handleSubmit}>
            <h2 className="form-title">{employee ? '✏️ Edit Employee' : '➕ Add New Employee'}</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label className="form-label">Name</label>
                    <input
                        className="form-input"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                        className="form-input"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Department</label>
                    <input
                        className="form-input"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        placeholder="Engineering"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Position</label>
                    <input
                        className="form-input"
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                        placeholder="Senior Developer"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Salary (₹)</label>
                    <input
                        className="form-input"
                        type="number"
                        name="salary"
                        value={form.salary}
                        onChange={handleChange}
                        placeholder="50000"
                    />
                </div>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {employee ? "Update Employee" : "Add Employee"}
                </button>

                {onCancel && (
                    <button type="button" className="btn btn-ghost" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default EmployeeForm;