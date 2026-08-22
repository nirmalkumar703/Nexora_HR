CREATE TABLE leave_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_id UUID NOT NULL
        REFERENCES employees(id)
        ON DELETE CASCADE,

    leave_type VARCHAR(20) NOT NULL
        CHECK (
            leave_type IN (
                'Paid',
                'Sick',
                'Unpaid'
            )
        ),

    start_date DATE NOT NULL,

    end_date DATE NOT NULL,

    remarks TEXT,

    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (
            status IN (
                'Pending',
                'Approved',
                'Rejected'
            )
        ),

    hr_comment TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (end_date >= start_date)
);