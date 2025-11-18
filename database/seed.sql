-- Seed data for Regular Mind & Body

-- Insert sample activities

-- Breathing activities
INSERT INTO activities (id, title, description, type, duration_seconds, is_premium, metadata) VALUES
(uuid_generate_v4(), '4-7-8 Breathing', 'Breathe in for 4 seconds, hold for 7, exhale for 8. This pattern helps calm your nervous system.', 'breathing', 120, false, '{"pattern": "4-7-8", "cycles": 4}'),
(uuid_generate_v4(), 'Box Breathing', 'Inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Creates a square pattern of calm.', 'breathing', 120, false, '{"pattern": "4-4-4-4", "cycles": 5}'),
(uuid_generate_v4(), 'Ocean Breath', 'Deep belly breathing with extended exhale, mimicking ocean waves.', 'breathing', 120, true, '{"pattern": "4-0-8", "cycles": 6}'),
(uuid_generate_v4(), 'Energizing Breath', 'Quick inhales through the nose, strong exhales. Awakens and refreshes.', 'breathing', 90, true, '{"pattern": "energizing", "cycles": 3}');

-- Stretch activities
INSERT INTO activities (id, title, description, type, duration_seconds, is_premium, metadata) VALUES
(uuid_generate_v4(), 'Neck Release', 'Gentle neck rolls and stretches to release tension from screens and stress.', 'stretch', 120, true, '{"body_area": "neck", "difficulty": "easy"}'),
(uuid_generate_v4(), 'Shoulder Opener', 'Open up tight shoulders with gentle stretches you can do anywhere.', 'stretch', 120, true, '{"body_area": "shoulders", "difficulty": "easy"}'),
(uuid_generate_v4(), 'Seated Twist', 'A gentle spinal twist to relieve back tension and improve mobility.', 'stretch', 90, true, '{"body_area": "spine", "difficulty": "easy"}'),
(uuid_generate_v4(), 'Wrist & Hand Relief', 'Perfect for those who type all day. Release tension in hands and wrists.', 'stretch', 90, true, '{"body_area": "hands", "difficulty": "easy"}');

-- Calming scene activities
INSERT INTO activities (id, title, description, type, duration_seconds, is_premium, metadata) VALUES
(uuid_generate_v4(), 'Mountain Sunrise', 'Watch the sun rise over peaceful mountains with gentle ambient sounds.', 'calming_scene', 120, true, '{"theme": "mountain", "time": "sunrise"}'),
(uuid_generate_v4(), 'Ocean Waves', 'Rhythmic waves on a quiet beach. Let the natural rhythm soothe you.', 'calming_scene', 120, true, '{"theme": "ocean", "sounds": "waves"}'),
(uuid_generate_v4(), 'Forest Rain', 'Gentle rain falling on forest leaves. Nature''s white noise for peace.', 'calming_scene', 120, true, '{"theme": "forest", "weather": "rain"}'),
(uuid_generate_v4(), 'Starry Night', 'A peaceful night sky with twinkling stars and soft cricket sounds.', 'calming_scene', 120, true, '{"theme": "night", "sounds": "crickets"}');

-- Olive guide activities
INSERT INTO activities (id, title, description, type, duration_seconds, is_premium, metadata) VALUES
(uuid_generate_v4(), 'Grounding with Olive', 'Olive guides you through the 5-4-3-2-1 grounding technique.', 'olive_guide', 120, true, '{"technique": "grounding", "style": "guided"}'),
(uuid_generate_v4(), 'Body Scan', 'Olive leads a quick body scan to notice and release tension.', 'olive_guide', 120, true, '{"technique": "body_scan", "style": "guided"}'),
(uuid_generate_v4(), 'Gratitude Moment', 'Olive helps you find three things to be grateful for right now.', 'olive_guide', 90, true, '{"technique": "gratitude", "style": "interactive"}'),
(uuid_generate_v4(), 'Positive Affirmations', 'Olive shares gentle affirmations to boost your mood.', 'olive_guide', 90, true, '{"technique": "affirmations", "style": "guided"}');

-- Note: In production, you would add video_url, audio_url, animation_url, thumbnail_url
-- for each activity pointing to your CDN/S3 bucket
