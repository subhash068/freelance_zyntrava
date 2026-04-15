-- Initial Services Seeding
INSERT INTO public.services (name, description, price, features, icon)
VALUES 
('Web Development', 'High-performance, scalable web applications built with Next.js and React.', 5000, ARRAY['Next.js / React Architecture', 'Custom API Development', 'Database Design', 'Third-party Integrations', 'Responsive Mobile-First UI'], 'rocket'),
('Enterprise Security', 'Protect your digital assets with our comprehensive cybersecurity solutions and audits.', 3500, ARRAY['Penetration Testing', 'Vulnerability Assessments', 'Secure Auth Implementation', 'Data Encryption Standards', 'Compliance Consulting'], 'shield'),
('SEO & Performance', 'Dominate search rankings and deliver lightning-fast experiences to your users.', 2000, ARRAY['Technical SEO Audits', 'Keyword Strategy', 'Core Web Vitals Optimization', 'Content Architecture', 'Performance Monitoring'], 'search');

-- Example Project Seeding (Optional - needs a client_id to be functional in dashboard)
-- INSERT INTO public.projects (title, description, tech_stack, status)
-- VALUES ('Fintech Pro Dashboard', 'A high-performance trading platform with real-time analytics.', ARRAY['Next.js', 'PostgreSQL', 'Real-time'], 'ongoing');

-- Set up Search Path
SET search_path TO public, auth;
