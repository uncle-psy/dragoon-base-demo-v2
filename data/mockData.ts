// ===== Chat Actors =====
export interface Actor {
  id: string;
  name: string;
  avatar: string;
  type: 'guide' | 'person' | 'group' | 'concierge';
  color: string;
  lastMessage: string;
  time: string;
  unread: number;
}

export const actors: Actor[] = [
  {
    id: 'dragoon-guide',
    name: 'Dragoon Guide',
    avatar: '⚔',
    type: 'guide',
    color: '#C5A34D',
    lastMessage: 'Welcome to Dragoon Base. I can help you explore 190 years of Regiment history...',
    time: '2m',
    unread: 1,
  },
  {
    id: 'va-navigator',
    name: 'VA Benefits Navigator',
    avatar: '★',
    type: 'concierge',
    color: '#4A6741',
    lastMessage: 'Your disability claim checklist is ready. Shall we review the documentation?',
    time: '15m',
    unread: 0,
  },
  {
    id: 'border-patrol',
    name: 'Border Patrol Group',
    avatar: '◈',
    type: 'group',
    color: '#6B8F5E',
    lastMessage: 'Dave: Anyone remember the OP near Mödlareuth in winter \'82?',
    time: '1h',
    unread: 4,
  },
  {
    id: 'joe-deskevich',
    name: 'Joe Deskevich',
    avatar: 'JD',
    type: 'person',
    color: '#8B6E3E',
    lastMessage: 'Toujours Thursday is live! This week: 13F FiSTers.',
    time: '3h',
    unread: 0,
  },
  {
    id: 'bindlach-group',
    name: 'Bindlach — Christensen Bks',
    avatar: '◆',
    type: 'group',
    color: '#5A7A50',
    lastMessage: 'Frank: Just found my old photos from January 1984...',
    time: '5h',
    unread: 2,
  },
  {
    id: 'tacoma-dave',
    name: '"Tacoma Dave" Gettman',
    avatar: 'TD',
    type: 'person',
    color: '#7A6B3E',
    lastMessage: 'Welcome aboard, trooper. Let me know if you need anything.',
    time: '1d',
    unread: 0,
  },
  {
    id: 'amberg-group',
    name: 'Amberg — Pond Barracks',
    avatar: '◇',
    type: 'group',
    color: '#4D7A4D',
    lastMessage: 'New photos uploaded from 3rd Squadron, 1988',
    time: '1d',
    unread: 0,
  },
  {
    id: 'eagle-troop',
    name: 'Eagle Troop',
    avatar: 'E',
    type: 'group',
    color: '#6B5B3E',
    lastMessage: 'Congratulations to CSM (R) Geressy on the DSC!',
    time: '2d',
    unread: 0,
  },
  {
    id: 'fiddlers-green',
    name: "Fiddler's Green",
    avatar: '✦',
    type: 'group',
    color: '#5A6B5A',
    lastMessage: 'Rest easy, brother. We remember.',
    time: '3d',
    unread: 0,
  },
];

// ===== Chat Messages =====
export interface Message {
  id: string;
  senderId: string;
  type: 'text' | 'history-card' | 'action-buttons' | 'media-card';
  content: string;
  timestamp: string;
  actions?: { label: string; action: string }[];
}

export const dragoonGuideMessages: Message[] = [
  {
    id: 'm1',
    senderId: 'dragoon-guide',
    type: 'text',
    content: 'Welcome to Dragoon Base on Kinship, trooper. I\'m your Dragoon Guide — here to help you explore 190 years of Regiment history, connect with fellow troopers, and navigate veteran services.',
    timestamp: '9:39 AM',
  },
  {
    id: 'm2',
    senderId: 'dragoon-guide',
    type: 'text',
    content: 'The 2nd Cavalry Regiment has been on continuous active duty since May 23, 1836. Eighteen Medal of Honor recipients. From Palo Alto to Vilseck. What would you like to explore?',
    timestamp: '9:39 AM',
  },
  {
    id: 'm3',
    senderId: 'dragoon-guide',
    type: 'action-buttons',
    content: '',
    timestamp: '9:40 AM',
    actions: [
      { label: '⚔ Battle History', action: 'history' },
      { label: '🎖 Medal of Honor', action: 'moh' },
      { label: '📸 Photo Archive', action: 'photos' },
      { label: '🗣 Oral Histories', action: 'oral' },
    ],
  },
  {
    id: 'm4',
    senderId: 'user',
    type: 'text',
    content: 'Tell me about the Battle of 73 Easting.',
    timestamp: '9:41 AM',
  },
  {
    id: 'm5',
    senderId: 'dragoon-guide',
    type: 'text',
    content: 'The Battle of 73 Easting, February 26, 1991, was one of the last great tank battles in history. Eagle Troop, 2nd Armored Cavalry Regiment, led by Captain H.R. McMaster, engaged and destroyed an Iraqi Republican Guard brigade in a sandstorm.\n\nIn 23 minutes, Eagle Troop destroyed over 30 Iraqi tanks, 20 APCs, and 30 trucks — with zero American casualties. The engagement demonstrated the devastating effectiveness of the M1A1 Abrams and the superior training of American tankers.',
    timestamp: '9:41 AM',
  },
  {
    id: 'm6',
    senderId: 'dragoon-guide',
    type: 'history-card',
    content: 'Battle of 73 Easting',
    timestamp: '9:41 AM',
  },
];

// ===== History Items =====
export interface HistoryItem {
  id: string;
  type: 'battle' | 'story' | 'memoir' | 'moh' | 'video';
  title: string;
  subtitle: string;
  date: string;
  gradient: string;
  icon: string;
}

export const historyItems: HistoryItem[] = [
  {
    id: 'h1',
    type: 'battle',
    title: 'Battle of Palo Alto',
    subtitle: 'The Regiment\'s first major engagement — May 8, 1846',
    date: '1846',
    gradient: 'linear-gradient(135deg, #2a3a1a 0%, #1a2a10 100%)',
    icon: '⚔',
  },
  {
    id: 'h2',
    type: 'moh',
    title: 'Medal of Honor Recipients',
    subtitle: '18 troopers, 19 citations — from Fredericksburg to O\'Fallons Creek',
    date: '1862–1880',
    gradient: 'linear-gradient(135deg, #3a2a10 0%, #2a1a08 100%)',
    icon: '🎖',
  },
  {
    id: 'h3',
    type: 'battle',
    title: 'Battle of 73 Easting',
    subtitle: 'Eagle Troop destroys an Iraqi brigade in 23 minutes',
    date: '1991',
    gradient: 'linear-gradient(135deg, #1a2a2a 0%, #0a1a1a 100%)',
    icon: '🔥',
  },
  {
    id: 'h4',
    type: 'story',
    title: 'Cold War Border Patrols',
    subtitle: 'Walking the line along the Iron Curtain',
    date: '1947–1991',
    gradient: 'linear-gradient(135deg, #1a1a2a 0%, #0a0a1a 100%)',
    icon: '🌐',
  },
  {
    id: 'h5',
    type: 'memoir',
    title: 'The "FOXY LADY" Speed Wagon',
    subtitle: 'Gerard Kaminski\'s memoir — F Troop, Bamberg, 1976–77',
    date: '1976',
    gradient: 'linear-gradient(135deg, #2a2a1a 0%, #1a1a08 100%)',
    icon: '📖',
  },
  {
    id: 'h6',
    type: 'story',
    title: 'CSM Geressy — DSC',
    subtitle: 'Heroic actions in Baghdad\'s Al Hadar district, 2007',
    date: '2007',
    gradient: 'linear-gradient(135deg, #2a1a1a 0%, #1a0a0a 100%)',
    icon: '⭐',
  },
  {
    id: 'h7',
    type: 'story',
    title: 'SGT Leonard at Little Blue',
    subtitle: '5 men held off 50 Sioux warriors, escorted women and children to safety',
    date: '1870',
    gradient: 'linear-gradient(135deg, #1a2a1a 0%, #0a1a0a 100%)',
    icon: '🛡',
  },
  {
    id: 'h8',
    type: 'video',
    title: 'Abandoned Camp Gates',
    subtitle: 'The billets, the gym, the club — 950 views',
    date: '2021',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
    icon: '📹',
  },
  {
    id: 'h9',
    type: 'story',
    title: '2nd Lt. Gene F. Walker',
    subtitle: 'Remains identified 79 years after his M4 Sherman was hit near Hücheln',
    date: '2023',
    gradient: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
    icon: '🏠',
  },
];

// ===== Groups =====
export interface Group {
  id: string;
  name: string;
  members: number;
  description: string;
  lastActivity: string;
  icon: string;
}

export const groups: Group[] = [
  { id: 'g1', name: 'Border Patrol', members: 390, description: 'East German & Czechoslovakian Borders during the Cold War', lastActivity: 'Dec 2025', icon: '🌍' },
  { id: 'g2', name: 'Bindlach', members: 337, description: 'Christensen Barracks', lastActivity: 'Feb 2026', icon: '🏰' },
  { id: 'g3', name: 'Amberg', members: 287, description: 'Pond Barracks', lastActivity: 'Feb 2026', icon: '🏛' },
  { id: 'g4', name: 'Oldtimers', members: 268, description: 'Cold War veterans — a world before computers', lastActivity: 'Feb 2026', icon: '⭐' },
  { id: 'g5', name: 'Amberg, Third Squadron', members: 262, description: 'Guardians of Peace to Gulf War Warriors', lastActivity: 'Jan 2026', icon: '⚔' },
  { id: 'g6', name: 'Bamberg', members: 198, description: 'Those who served in Bamberg', lastActivity: 'Nov 2025', icon: '🏘' },
  { id: 'g7', name: 'Nuremberg', members: 99, description: 'Regimental HQ at Merrell Barracks', lastActivity: 'Mar 2026', icon: '🏢' },
  { id: 'g8', name: 'Desert Storm', members: 93, description: 'Desert Storm / Shield / Sabre', lastActivity: 'Feb 2026', icon: '🔥' },
  { id: 'g9', name: "Fiddler's Green", members: 67, description: 'Remembering fallen troopers', lastActivity: 'Aug 2023', icon: '✦' },
  { id: 'g10', name: 'The Aviators', members: 59, description: '4th Squadron', lastActivity: 'Jul 2025', icon: '🚁' },
  { id: 'g11', name: 'Field Artillery Squadron', members: 68, description: 'Where Redlegs share memories', lastActivity: 'Jul 2025', icon: '💥' },
  { id: 'g12', name: 'The Two Beer Limit', members: 39, description: 'Border Camp, Graf, and more', lastActivity: 'Feb 2020', icon: '🍺' },
];

// ===== Events =====
export interface DragoonEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  rsvpGoing: number;
  rsvpInvited: number;
  gradient: string;
  upcoming: boolean;
}

export const events: DragoonEvent[] = [
  {
    id: 'e1',
    title: '180th Anniversary — Battle of Palo Alto',
    date: 'May 7–9, 2026',
    location: 'McAllen, Texas',
    description: 'Tour the Palo Alto Battlefield, ChuckWagon Lunch, and Victory Fiesta. Embassy Suites at McAllen Convention Center.',
    rsvpGoing: 6,
    rsvpInvited: 4371,
    gradient: 'linear-gradient(135deg, #2a3a1a 0%, #1a2a10 100%)',
    upcoming: true,
  },
  {
    id: 'e2',
    title: '190th Birthday Celebration',
    date: 'May 23, 2026 — 11:30 ET',
    location: 'Virtual — Teams / Kinship',
    description: '190 years of continuous active duty. Dragoons gathering electronically around the globe.',
    rsvpGoing: 0,
    rsvpInvited: 4377,
    gradient: 'linear-gradient(135deg, #3a2a10 0%, #2a1a08 100%)',
    upcoming: true,
  },
  {
    id: 'e3',
    title: '2d Cavalry Regiment Reunion',
    date: 'April 22–25, 2027',
    location: 'Charleston, South Carolina',
    description: 'The next full Regimental reunion. Save the date!',
    rsvpGoing: 0,
    rsvpInvited: 4377,
    gradient: 'linear-gradient(135deg, #1a2a2a 0%, #0a1a1a 100%)',
    upcoming: true,
  },
  {
    id: 'e4',
    title: 'Toujours Thursday — MOS Showcase',
    date: 'Weekly — Thursdays',
    location: 'Dragoon Base',
    description: 'Weekly spotlight on different MOS roles in the Regiment. This week: 13F — The FiSTers.',
    rsvpGoing: 17,
    rsvpInvited: 0,
    gradient: 'linear-gradient(135deg, #1a1a2a 0%, #0a0a1a 100%)',
    upcoming: true,
  },
];

// ===== Medal of Honor Recipients =====
export interface MOHRecipient {
  rank: string;
  name: string;
  date: string;
  location: string;
  citation: string;
}

export const mohRecipients: MOHRecipient[] = [
  { rank: 'Sgt.', name: 'Martin Hagan', date: '13 Dec 1862', location: 'Fredericksburg, VA', citation: 'Held position and withdrew under fire, crossing the Rappahannock with no loss.' },
  { rank: 'Cpt.', name: 'Theophilus F. Rodenbough', date: '11 June 1864', location: 'Trevillian Station, VA', citation: 'Handled the Regiment with great skill and valor; severely wounded.' },
  { rank: '1Sgt.', name: 'Conrad Schmidt', date: '19 Sept 1864', location: 'Winchester, VA', citation: 'Mounted the Regimental Commander behind him under heavy fire.' },
  { rank: 'Sgt.', name: 'Patrick Leonard', date: '15 May 1870', location: 'Little Blue, NE', citation: 'With 4 men, formed circular breastwork against ~50 Indians, escorted 2 women and 2 children to safety.' },
  { rank: 'Lt.', name: 'Edward J. McCLernand', date: '30 Sept 1877', location: 'Bear Paw Mountain, MT', citation: 'Gallantly attacked hostiles with excellent skill and boldness.' },
  { rank: 'Cpt.', name: 'Eli L. Huggins', date: '1 Apr 1880', location: "O'Fallons Creek, MT", citation: 'Surprised the Indians in their strong position and fought them until dark with great boldness.' },
];

// ===== Stats =====
export const communityStats = {
  totalMembers: 4377,
  totalPhotos: 14567,
  totalVideos: 126,
  totalGroups: 68,
  activeDuty: 250,
  states: 50,
  countries: 7,
  yearsActive: 190,
  foundedYear: 1899,
};
