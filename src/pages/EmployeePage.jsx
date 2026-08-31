import { useEffect, useState } from "react";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import SearchBar from "../components/SearchBar";

import {
    createEmployee,
    deleteEmployee,
    getEmployees,
    searchEmployees,
    updateEmployee,
} from "../services/employeeApi";

import './EmployeePage.css';

function EmployeePage() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [editingEmployee, setEditingEmployee] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadEmployees = async () => {
        try {
        setLoading(true);
        setError("");

        const data = await getEmployees();

        setEmployees(data);
        } catch (error) {
        console.error(error);

        setError("Failed to load employees.");
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleSearch = async (query) => {
        setSearch(query);

        if (!query.trim()) {
        loadEmployees();
        return;
        }

        try {
        setLoading(true);
        setError("");

        const data = await searchEmployees(query);

        setEmployees(data);
        } catch (error) {
        console.error(error);

        setError("Failed to search employees.");
        } finally {
        setLoading(false);
        }
    };

    const handleCreate = async (employee) => {
        try {
        setError("");

        await createEmployee(employee);

        await loadEmployees();
        } catch (error) {
        console.error(error);

        setError(
            error.response?.data?.error ||
            "Failed to create employee."
        );
        }
    };

    const handleUpdate = async (employee) => {
        try {
        setError("");

        await updateEmployee(
            editingEmployee.id,
            employee
        );

        setEditingEmployee(null);

        await loadEmployees();
        } catch (error) {
        console.error(error);

        setError(
            error.response?.data?.error ||
            "Failed to update employee."
        );
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
        "Are you sure you want to delete this employee?"
        );

        if (!confirmed) {
        return;
        }

        try {
        setError("");

        await deleteEmployee(id);

        await loadEmployees();
        } catch (error) {
        console.error(error);

        setError(
            error.response?.data?.error ||
            "Failed to delete employee."
        );
        }
    };

    return (
        <div className="employee-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Employee Management</h1>
                    <p className="page-subtitle">Manage your team members and their information</p>
                </div>
                <div className="page-stats">
                    <div className="stat-chip">
                        <span className="stat-number">{employees.length}</span>
                        <span className="stat-label">Total</span>
                    </div>
                </div>
            </div>

            {error && (
                <div className="error-banner">
                    <span className="error-icon">⚠️</span>
                    <span>{error}</span>
                </div>
            )}

            <SearchBar
                value={search}
                onChange={handleSearch}
            />

            <EmployeeForm
                employee={editingEmployee}
                onSubmit={
                editingEmployee
                    ? handleUpdate
                    : handleCreate
                }
                onCancel={
                editingEmployee
                    ? () => setEditingEmployee(null)
                    : undefined
                }
            />

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="loading-text">Loading employees…</p>
                </div>
            ) : (
                <EmployeeList
                    employees={employees}
                    onEdit={setEditingEmployee}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}

export default EmployeePage;