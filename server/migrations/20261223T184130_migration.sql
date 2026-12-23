
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =========================================
-- ENUM TYPES
-- =========================================

CREATE TYPE workspace_member_role AS ENUM (
    'OWNER',
    'ADMIN',
    'MEMBER'
);

CREATE TYPE project_status AS ENUM (
    'ACTIVE',
    'ARCHIVED'
);

-- =========================================
-- USERS TABLE
-- =========================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(255) NOT NULL,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    deleted_at TIMESTAMPTZ,
    disabled_at TIMESTAMPTZ
);

-- =========================================
-- WORKSPACE TABLE
-- =========================================

CREATE TABLE workspace (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,

    owner_id UUID NOT NULL REFERENCES users(id),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

-- =========================================
-- WORKSPACE MEMBER TABLE
-- =========================================

CREATE TABLE workspace_member (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    workspace_id UUID NOT NULL
        REFERENCES workspace(id) ON DELETE CASCADE,

    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    role workspace_member_role NOT NULL DEFAULT 'MEMBER',

    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_workspace_user
        UNIQUE (workspace_id, user_id)
);

-- =========================================
-- PROJECT TABLE
-- =========================================

CREATE TABLE project (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    workspace_id UUID NOT NULL
        REFERENCES workspace(id) ON DELETE CASCADE,

    name VARCHAR(255) NOT NULL,
    key VARCHAR(20) NOT NULL,

    description TEXT,

    lead_id UUID REFERENCES users(id) ON DELETE SET NULL,

    created_by_id UUID NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,

    status project_status NOT NULL DEFAULT 'ACTIVE',

    start_date DATE,
    target_date DATE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT unique_project_key_per_workspace
        UNIQUE (workspace_id, key),

    CONSTRAINT valid_project_dates
        CHECK (
            start_date IS NULL
            OR target_date IS NULL
            OR target_date >= start_date
        )
);

-- =========================================
-- INDEXES
-- =========================================

CREATE INDEX idx_workspace_owner
    ON workspace(owner_id);

CREATE INDEX idx_workspace_member_user
    ON workspace_member(user_id);

CREATE INDEX idx_project_workspace
    ON project(workspace_id);

CREATE INDEX idx_project_lead
    ON project(lead_id);

CREATE INDEX idx_project_created_by
    ON project(created_by_id);

CREATE INDEX idx_project_status
    ON project(status);
