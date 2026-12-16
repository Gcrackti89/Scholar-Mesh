INSERT OR IGNORE INTO providers (id, name, official_domain, country, provider_type, official_url)
WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 20)
SELECT printf('demo-provider-%02d', n), printf('DEMO Provider %02d', n), 'example.org',
       CASE (n - 1) % 5 WHEN 0 THEN 'Finland' WHEN 1 THEN 'Germany' WHEN 2 THEN 'Netherlands' WHEN 3 THEN 'Sweden' ELSE 'Canada' END,
       'fictional-demo', 'https://example.org/scholarmesh-demo/'
FROM seq;

INSERT OR IGNORE INTO opportunities (id, title, provider_id, destination_country, degree_levels, academic_fields, payload, demo_fixture)
WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 20)
SELECT printf('demo-opportunity-%02d', n),
       printf('DEMO Opportunity %02d', n),
       printf('demo-provider-%02d', n),
       CASE (n - 1) % 5 WHEN 0 THEN 'Finland' WHEN 1 THEN 'Germany' WHEN 2 THEN 'Netherlands' WHEN 3 THEN 'Sweden' ELSE 'Canada' END,
       CASE WHEN n % 2 = 1 THEN '["phd"]' ELSE '["masters"]' END,
       CASE (n - 1) % 4 WHEN 0 THEN '["Artificial intelligence"]' WHEN 1 THEN '["Data science"]' WHEN 2 THEN '["Computer science"]' ELSE '["Robotics"]' END,
       '{"label":"DEMO FIXTURE ONLY","funding":"unknown","deadline":null,"verification_status":"manual_review_required"}',
       1
FROM seq;
