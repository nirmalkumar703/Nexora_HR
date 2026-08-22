ALTER TABLE employees
ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'Active'
CHECK (status IN ('Active', 'Inactive'));
