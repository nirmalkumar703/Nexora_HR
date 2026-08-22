CREATE TABLE payroll (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_id UUID UNIQUE NOT NULL
        REFERENCES employees(id)
        ON DELETE CASCADE,

    basic_salary NUMERIC(12,2) NOT NULL DEFAULT 0,

    allowances NUMERIC(12,2) NOT NULL DEFAULT 0,

    deductions NUMERIC(12,2) NOT NULL DEFAULT 0,

    net_salary NUMERIC(12,2)
        GENERATED ALWAYS AS (
            basic_salary + allowances - deductions
        ) STORED,

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);