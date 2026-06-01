-- ==========================================
-- YU - AESTHETIC NETWORK BACKEND SCHEMA
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES (The Aura Identity)
CREATE TABLE profiles (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    
    -- Aura / Vibe Identity
    aura_score INTEGER DEFAULT 0,
    aura_title TEXT,
    aesthetic_tags TEXT[] DEFAULT '{}',
    vibe_palette TEXT[] DEFAULT '{}',
    
    -- Music Identity
    soundtrack_title TEXT,
    soundtrack_mood TEXT,
    main_character_energy INTEGER DEFAULT 0,
    movie_character_type TEXT,
    social_vibe TEXT,
    
    followers_count INTEGER DEFAULT 0,
    following_count INTEGER DEFAULT 0,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. FOLLOWS (Instagram Style Social Graph)
CREATE TABLE follows (
    follower_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    following_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    PRIMARY KEY (follower_id, following_id)
);

-- 3. POSTS (Instagram Style Feed)
CREATE TABLE posts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT,
    image_url TEXT,
    post_type TEXT NOT NULL, -- 'vibe_update', 'moodboard', 'aura_share'
    palette TEXT[] DEFAULT '{}',
    tags TEXT[] DEFAULT '{}',
    glow_reactions INTEGER DEFAULT 0,
    heart_reactions INTEGER DEFAULT 0,
    echo_reactions INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 4. CHANNELS (Discord Style Aesthetic Rooms)
CREATE TABLE channels (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    aesthetic_theme TEXT,
    is_dm BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 5. CHANNEL MEMBERS
CREATE TABLE channel_members (
    channel_id UUID REFERENCES channels(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    PRIMARY KEY (channel_id, user_id)
);

-- 6. MESSAGES (Discord Style Real-time Chat)
CREATE TABLE messages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    channel_id UUID REFERENCES channels(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    current_track TEXT, 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 7. METRICS (Aura Sub-metrics)
CREATE TABLE metrics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    label TEXT NOT NULL,
    value INTEGER NOT NULL,
    color TEXT NOT NULL
);

-- ==========================================
-- REALTIME SUBSCRIPTIONS
-- ==========================================
ALTER PUBLICATION supabase_realtime ADD TABLE posts;
ALTER PUBLICATION supabase_realtime ADD TABLE messages;

-- ==========================================
-- SEED DATA
-- ==========================================
INSERT INTO profiles (username, display_name, avatar_url, bio, aura_score, aura_title, aesthetic_tags, vibe_palette, soundtrack_title, soundtrack_mood, main_character_energy, movie_character_type, social_vibe, followers_count, following_count)
VALUES 
('luna.noir', 'Luna Noir', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400', 'curating digital melancholy in neon.', 94, 'The Midnight Architect', ARRAY['Cyber Nostalgia', 'Luxury Melancholy', 'Digital Romantic'], ARRAY['#030712', '#111827', '#1e1b4b', '#6366f1', '#a5b4fc'], 'Late Night Synthwave', 'Textured layers flowing with introspective warmth.', 88, 'The quiet observer in a crowded neon-lit room', 'A subtle presence that shifts the atmosphere.', 1420, 38),
('zen.architect', 'Zen Architect', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400', 'form follows feeling.', 89, 'The Ambient Dreamer', ARRAY['Minimalist', 'Ethereal', 'Daylight Visionary'], ARRAY['#022c22', '#064e3b', '#0f766e', '#14b8a6', '#99f6e4'], 'Warm Acoustic Solitude', 'Sun-drenched Lo-Fi frequencies.', 75, 'The calm mentor in the glass house', 'Grounding and perfectly paced.', 840, 112),
('neon.cyber', 'Kaelen', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400', 'system override.', 97, 'The Neon Insurgent', ARRAY['Bold', 'Chaotic', 'Futuristic'], ARRAY['#2e0219', '#4a0429', '#9d0246', '#ff0055', '#ff80aa'], 'Industrial Techno', 'High-octane metallic resonance.', 95, 'The magnetic protagonist leading the rebellion', 'High-voltage and unpredictable.', 3200, 15);

INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Emotional Energy', 85, '#06b6d4' FROM profiles WHERE username = 'luna.noir';
INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Creative Intensity', 92, '#ec4899' FROM profiles WHERE username = 'luna.noir';
INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Emotional Energy', 65, '#06b6d4' FROM profiles WHERE username = 'zen.architect';
INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Creative Intensity', 88, '#ec4899' FROM profiles WHERE username = 'zen.architect';
INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Emotional Energy', 98, '#06b6d4' FROM profiles WHERE username = 'neon.cyber';
INSERT INTO metrics (profile_id, label, value, color)
SELECT id, 'Creative Intensity', 80, '#ec4899' FROM profiles WHERE username = 'neon.cyber';

INSERT INTO channels (name, description, aesthetic_theme) VALUES 
('neon-dreams', 'Late night synthwave and cyberpunk aesthetics.', 'Cyberpunk'),
('ethereal-minimal', 'Clean lines, daylight architecture, and ambient frequencies.', 'Minimalist');

