-- KaamSeva Database Schema
-- Run this in your Supabase SQL editor

create extension if not exists "pgcrypto";

-- Candidates (job seekers who register)
create table if not exists candidates (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  age             int,
  phone           text not null,
  email           text,
  city            text not null,
  education       text,         -- '10th', '12th', 'graduate', 'other'
  experience      text,         -- 'fresher', '1-2yr', '2-5yr', '5+yr'
  job_types       text[],       -- ['security', 'factory', 'packing', 'driver', ...]
  skills          text,
  plan            text,         -- 'basic', 'bond', 'priority'
  amount_paid     int default 0,-- in paise
  payment_status  text default 'pending', -- 'pending', 'paid', 'failed'
  razorpay_order_id  text,
  razorpay_payment_id text,
  bond_number     text unique,  -- KS-2024-10001
  bond_issued_at  timestamptz,
  notes           text,         -- admin notes
  created_at      timestamptz default now()
);

-- Job listings (posted by employers)
create table if not exists job_listings (
  id              uuid primary key default gen_random_uuid(),
  company_name    text not null,
  contact_person  text,
  contact_phone   text,
  role            text not null,
  city            text not null,
  salary_min      int,          -- monthly in rupees
  salary_max      int,
  openings        int default 1,
  description     text,
  requirements    text,
  is_active       boolean default true,
  created_at      timestamptz default now()
);

-- Indexes
create index if not exists idx_candidates_phone           on candidates(phone);
create index if not exists idx_candidates_payment_status  on candidates(payment_status);
create index if not exists idx_candidates_created         on candidates(created_at desc);
create index if not exists idx_jobs_city                  on job_listings(city);
create index if not exists idx_jobs_active                on job_listings(is_active);

-- Seed: sample job listings
insert into job_listings (company_name, contact_person, contact_phone, role, city, salary_min, salary_max, openings, description, requirements) values
('ABC Security Services', 'Rahul Sharma', '9876543210', 'Security Guard', 'Mumbai', 12000, 15000, 10,
 'Security guards for residential societies and commercial buildings. 12-hr shifts. Uniform provided.',
 'Min 10th pass. Age 21-45. Physical fitness required.'),
('XYZ Packaging Pvt Ltd', 'Priya Singh', '9865432109', 'Packing Helper', 'Delhi', 10000, 13000, 20,
 'Packing and labelling work at our warehouse in Okhla. Day and night shifts available. ESI + PF provided.',
 'Min 8th pass. Any experience in packing preferred.'),
('Metro Factory', 'Suresh Kumar', '9754321098', 'Factory Worker', 'Pune', 11000, 14000, 15,
 'Assembly line work in a reputed automotive parts factory. ESI, PF, and yearly bonus provided.',
 'Min 10th pass. Willing to work in shifts.'),
('City Logistics', 'Amit Patel', '9643210987', 'Delivery Driver', 'Bangalore', 15000, 20000, 5,
 'Two-wheeler delivery driver for last-mile delivery across Bangalore. Fuel allowance provided.',
 'Must have valid driving licence and own two-wheeler. Smartphone required.'),
('Greenfields Hospitality', 'Meena Joshi', '9532109876', 'Housekeeping Staff', 'Hyderabad', 9000, 12000, 8,
 'Housekeeping and cleaning staff for a 4-star hotel. Accommodation available. Meals provided.',
 'No experience needed. Training provided. Min 18 years.');
