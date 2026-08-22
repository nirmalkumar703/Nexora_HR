CREATE TABLE attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_id UUID NOT NULL
        REFERENCES employees(id)
        ON DELETE CASCADE,

    attendance_date DATE NOT NULL,

    check_in TIMESTAMPTZ,

    check_out TIMESTAMPTZ,

    status VARCHAR(20) NOT NULL DEFAULT 'Absent'
        CHECK (
            status IN (
                'Present',
                'Absent',
                'Half-day',
                'Leave'
            )
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(employee_id, attendance_date)
);