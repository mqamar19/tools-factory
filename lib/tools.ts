import {
  Type, Lock, FileText, DollarSign, Calculator, Globe, Cpu, Heart, Briefcase,
  GraduationCap, Music, Waves
} from 'lucide-react';

export type ToolCategory = {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  tools: ToolDefinition[];
};

export type ToolDefinition = {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: any;
};

export const categories: ToolCategory[] = [
  {
    id: 'text-data',
    name: 'Text & Data',
    description: 'Word processing, formatting, and data manipulation tools',
    icon: Type,
    color: 'from-blue-500 to-cyan-500',
    tools: [
      { id: 'word-counter', name: 'Word Counter', description: 'Count words, characters, and lines', category: 'text-data', icon: 'FileText' },
      { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', description: 'Generate placeholder text for designs', category: 'text-data', icon: 'FileText' },
      { id: 'case-converter', name: 'Case Converter', description: 'Convert text case formats', category: 'text-data', icon: 'Type' },
      { id: 'json-formatter', name: 'JSON Formatter', description: 'Format and validate JSON data', category: 'text-data', icon: 'Braces' },
      { id: 'string-generator', name: 'String Generator', description: 'Generate random strings', category: 'text-data', icon: 'Key' },
      { id: 'json-csv', name: 'JSON to CSV Converter', description: 'Convert JSON to CSV format', category: 'text-data', icon: 'FileSpreadsheet' },
      { id: 'yaml-json', name: 'YAML to JSON', description: 'Convert YAML to JSON', category: 'text-data', icon: 'FileJson' },
      { id: 'remove-duplicates', name: 'Remove Duplicate Lines', description: 'Remove duplicate lines from text', category: 'text-data', icon: 'ListCollapse' },
      { id: 'sort-lines', name: 'Sort Text Lines', description: 'Sort lines alphabetically or by length', category: 'text-data', icon: 'ArrowDownUp' },
      { id: 'markdown-editor', name: 'Markdown Editor', description: 'Write Markdown with live preview', category: 'text-data', icon: 'FileCode' },
      { id: 'morse-code', name: 'Morse Code Converter', description: 'Convert text to Morse code', category: 'text-data', icon: 'Radio' },
      { id: 'hashtag-generator', name: 'Hashtag Generator', description: 'Generate hashtags from text', category: 'text-data', icon: 'Hash' },
      { id: 'name-generator', name: 'Random Name Generator', description: 'Generate random names', category: 'text-data', icon: 'User' },
      { id: 'emoji-remover', name: 'Emoji Remover', description: 'Remove emojis from text', category: 'text-data', icon: 'Smile' },
      { id: 'fake-data', name: 'Fake Data Generator', description: 'Generate dummy data for testing', category: 'text-data', icon: 'Database' },
    ],
  },
  {
    id: 'security',
    name: 'Security & Privacy',
    description: 'Encryption, hashing, and security tools',
    icon: Lock,
    color: 'from-emerald-500 to-teal-500',
    tools: [
      { id: 'password-generator', name: 'Password Generator', description: 'Create strong passwords', category: 'security', icon: 'Key' },
      { id: 'hash-generator', name: 'Hash Generator', description: 'Generate MD5, SHA-1, SHA-256 hashes', category: 'security', icon: 'Shield' },
      { id: 'base64', name: 'Base64 Encoder/Decoder', description: 'Encode and decode Base64', category: 'security', icon: 'Lock' },
      { id: 'url-encoder', name: 'URL Encoder/Decoder', description: 'Encode or decode URLs', category: 'security', icon: 'Link' },
      { id: 'ip-lookup', name: 'IP Address Lookup', description: 'Find details about IP addresses', category: 'security', icon: 'Globe' },
      { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode JSON Web Tokens', category: 'security', icon: 'Key' },
      { id: 'password-strength', name: 'Password Strength Checker', description: 'Test password strength', category: 'security', icon: 'ShieldCheck' },
      { id: 'aes-encrypt', name: 'AES Text Encryptor', description: 'Encrypt text with secret key', category: 'security', icon: 'Lock' },
    ],
  },
  {
    id: 'file-media',
    name: 'File & Media',
    description: 'Image, PDF, and file manipulation tools',
    icon: FileText,
    color: 'from-orange-500 to-amber-500',
    tools: [
      { id: 'image-resizer', name: 'Image Resizer', description: 'Resize images to any dimensions', category: 'file-media', icon: 'Maximize2' },
      { id: 'image-cropper', name: 'Image Cropper', description: 'Crop images to desired size', category: 'file-media', icon: 'Crop' },
      { id: 'image-to-base64', name: 'Image to Base64', description: 'Convert images to Base64', category: 'file-media', icon: 'Image' },
      { id: 'svg-to-png', name: 'SVG to PNG Converter', description: 'Convert SVG to PNG', category: 'file-media', icon: 'Image' },
      { id: 'image-compressor', name: 'Image Compressor', description: 'Compress images to reduce size', category: 'file-media', icon: 'FileDown' },
      { id: 'yt-thumbnail', name: 'YouTube Thumbnail Downloader', description: 'Download YouTube thumbnails', category: 'file-media', icon: 'Youtube' },
      { id: 'jpg-png', name: 'JPG/PNG Converter', description: 'Convert between JPG and PNG', category: 'file-media', icon: 'Image' },
      { id: 'webp-converter', name: 'WebP Converter', description: 'Convert to/from WebP format', category: 'file-media', icon: 'Image' },
      { id: 'text-to-pdf', name: 'Text to PDF', description: 'Convert text to PDF document', category: 'file-media', icon: 'FileType' },
      { id: 'merge-pdf', name: 'Merge PDF', description: 'Combine multiple PDFs', category: 'file-media', icon: 'Files' },
      { id: 'split-pdf', name: 'Split PDF', description: 'Extract pages from PDF', category: 'file-media', icon: 'Scissors' },
      { id: 'merge-text', name: 'Merge Text Files', description: 'Combine text files', category: 'file-media', icon: 'FilePlus' },
      { id: 'rotate-pdf', name: 'Rotate PDF', description: 'Rotate PDF pages', category: 'file-media', icon: 'RotateCw' },
      { id: 'pdf-compressor', name: 'PDF Compressor', description: 'Optimize PDF files', category: 'file-media', icon: 'FileDown' },
      { id: 'certificate-maker', name: 'Certificate Maker', description: 'Create professional certificates', category: 'file-media', icon: 'Award' },
      { id: 'id-card-maker', name: 'ID Card Maker', description: 'Design custom ID cards', category: 'file-media', icon: 'CreditCard' },
      { id: 'thumbnail-maker', name: 'YouTube Thumbnail Maker', description: 'Create YouTube thumbnails', category: 'file-media', icon: 'Youtube' },
    ],
  },
  {
    id: 'finance',
    name: 'Finance & Money',
    description: 'Calculators for loans, investments, and money',
    icon: DollarSign,
    color: 'from-green-500 to-emerald-500',
    tools: [
      { id: 'loan-calculator', name: 'Loan Calculator', description: 'Calculate loan payments', category: 'finance', icon: 'Calculator' },
      { id: 'roi-calculator', name: 'ROI Calculator', description: 'Calculate Return on Investment', category: 'finance', icon: 'TrendingUp' },
      { id: 'salary-calculator', name: 'Salary Calculator', description: 'Convert hourly to annual salary', category: 'finance', icon: 'DollarSign' },
      { id: 'inflation-calculator', name: 'Inflation Calculator', description: 'Calculate future value of money', category: 'finance', icon: 'LineChart' },
      { id: 'gst-calculator', name: 'GST/VAT Calculator', description: 'Add or remove tax from amount', category: 'finance', icon: 'Receipt' },
      { id: 'emi-calculator', name: 'EMI Calculator', description: 'Calculate monthly installments', category: 'finance', icon: 'Calculator' },
    ],
  },
  {
    id: 'math-science',
    name: 'Math & Science',
    description: 'Calculators and scientific tools',
    icon: Calculator,
    color: 'from-purple-500 to-violet-500',
    tools: [
      { id: 'calculator', name: 'Calculator', description: 'Basic and scientific calculator', category: 'math-science', icon: 'Calculator' },
      { id: 'unit-converter', name: 'Unit Converter', description: 'Convert length, weight, temperature', category: 'math-science', icon: 'Ruler' },
      { id: 'percentage-calculator', name: 'Percentage Calculator', description: 'Calculate percentages easily', category: 'math-science', icon: 'Percent' },
      { id: 'days-between', name: 'Days Between Dates', description: 'Calculate days between dates', category: 'math-science', icon: 'Calendar' },
      { id: 'age-calculator', name: 'Age Calculator', description: 'Calculate exact age', category: 'math-science', icon: 'Calendar' },
      { id: 'interest-calculator', name: 'Interest Calculator', description: 'Simple and compound interest', category: 'math-science', icon: 'PiggyBank' },
      { id: 'probability', name: 'Probability Simulator', description: 'Simulate coin flips and dice', category: 'math-science', icon: 'Dices' },
      { id: 'quadratic-solver', name: 'Quadratic Solver', description: 'Solve quadratic equations', category: 'math-science', icon: 'Sigma' },
    ],
  },
  {
    id: 'web-dev',
    name: 'Web & Development',
    description: 'Frontend, backend, and development utilities',
    icon: Globe,
    color: 'from-sky-500 to-blue-500',
    tools: [
      { id: 'css-gradient', name: 'CSS Gradient Generator', description: 'Create beautiful CSS gradients', category: 'web-dev', icon: 'Palette' },
      { id: 'css-shadow', name: 'CSS Box Shadow Generator', description: 'Generate CSS box shadows', category: 'web-dev', icon: 'Box' },
      { id: 'html-encoder', name: 'HTML Entity Encoder', description: 'Encode HTML entities', category: 'web-dev', icon: 'Code' },
      { id: 'meta-tag', name: 'Meta Tag Generator', description: 'Generate SEO meta tags', category: 'web-dev', icon: 'Tag' },
      { id: 'qr-code', name: 'QR Code Generator', description: 'Generate QR codes', category: 'web-dev', icon: 'QrCode' },
      { id: 'color-converter', name: 'Color Converter', description: 'Convert HEX, RGB, HSL', category: 'web-dev', icon: 'Palette' },
      { id: 'timestamp-converter', name: 'Timestamp Converter', description: 'Unix timestamp to date', category: 'web-dev', icon: 'Clock' },
      { id: 'diff-viewer', name: 'Diff Viewer', description: 'Compare text differences', category: 'web-dev', icon: 'Diff' },
      { id: 'regex-tester', name: 'Regex Tester', description: 'Test regex patterns', category: 'web-dev', icon: 'Regex' },
      { id: 'html-editor', name: 'HTML Editor', description: 'Live HTML/CSS playground', category: 'web-dev', icon: 'Code' },
      { id: 'cron-generator', name: 'Cron Generator', description: 'Visual cron expression builder', category: 'web-dev', icon: 'Clock' },
      { id: 'sql-formatter', name: 'SQL Formatter', description: 'Beautify SQL queries', category: 'web-dev', icon: 'Database' },
      { id: 'json-to-code', name: 'JSON to Code', description: 'Convert JSON to TS, Go, Python', category: 'web-dev', icon: 'Braces' },
    ],
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    description: 'Number systems, logic, and algorithms',
    icon: Cpu,
    color: 'from-rose-500 to-pink-500',
    tools: [
      { id: 'number-base', name: 'Number Base Converter', description: 'Convert Binary, Octal, Decimal, Hex', category: 'computer-science', icon: 'Binary' },
      { id: 'truth-table', name: 'Truth Table Generator', description: 'Generate truth tables', category: 'computer-science', icon: 'Table' },
      { id: 'logic-gates', name: 'Logic Gate Simulator', description: 'Visualize AND, OR, NOT gates', category: 'computer-science', icon: 'Cpu' },
      { id: 'boolean-simplifier', name: 'Boolean Simplifier', description: 'Simplify boolean expressions', category: 'computer-science', icon: 'Cpu' },
      { id: 'subnet-calculator', name: 'IP Subnet Calculator', description: 'Calculate subnets and CIDR', category: 'computer-science', icon: 'Network' },
      { id: 'ascii-table', name: 'ASCII Table', description: 'Complete ASCII reference', category: 'computer-science', icon: 'Table' },
      { id: 'big-o', name: 'Big-O Cheat Sheet', description: 'Algorithm complexity reference', category: 'computer-science', icon: 'Sigma' },
    ],
  },
  {
    id: 'health',
    name: 'Health & Fitness',
    description: 'Health calculators and fitness tools',
    icon: Heart,
    color: 'from-red-500 to-rose-500',
    tools: [
      { id: 'bmi-calculator', name: 'BMI Calculator', description: 'Calculate Body Mass Index', category: 'health', icon: 'Scale' },
      { id: 'calorie-calculator', name: 'Calorie Calculator', description: 'BMR, TDEE, and macros', category: 'health', icon: 'Flame' },
      { id: 'body-fat', name: 'Body Fat Calculator', description: 'Estimate body fat percentage', category: 'health', icon: 'Percent' },
      { id: 'water-intake', name: 'Water Intake Calculator', description: 'Daily hydration needs', category: 'health', icon: 'Droplet' },
      { id: 'pregnancy-calculator', name: 'Pregnancy Due Date', description: 'Calculate due date', category: 'health', icon: 'Baby' },
      { id: 'pace-calculator', name: 'Pace Calculator', description: 'Running pace and speed', category: 'health', icon: 'Timer' },
    ],
  },
  {
    id: 'business',
    name: 'Business & Productivity',
    description: 'Business documents and productivity tools',
    icon: Briefcase,
    color: 'from-amber-500 to-yellow-500',
    tools: [
      { id: 'invoice-generator', name: 'Invoice Generator', description: 'Create professional invoices', category: 'business', icon: 'FileText' },
      { id: 'resume-builder', name: 'Resume Builder', description: 'Build professional resumes', category: 'business', icon: 'FileUser' },
      { id: 'receipt-generator', name: 'Receipt Generator', description: 'Create custom receipts', category: 'business', icon: 'Receipt' },
      { id: 'signature-generator', name: 'Signature Generator', description: 'Digital signature pad', category: 'business', icon: 'PenLine' },
      { id: 'business-card', name: 'Business Card Maker', description: 'Design business cards', category: 'business', icon: 'CreditCard' },
      { id: 'policy-generator', name: 'Policy Generator', description: 'Privacy Policy & Terms', category: 'business', icon: 'FileCheck' },
    ],
  },
  {
    id: 'education',
    name: 'Education & Students',
    description: 'Academic tools and study aids',
    icon: GraduationCap,
    color: 'from-indigo-500 to-blue-500',
    tools: [
      { id: 'gpa-calculator', name: 'GPA Calculator', description: 'Calculate your GPA', category: 'education', icon: 'GraduationCap' },
      { id: 'grade-calculator', name: 'Grade Calculator', description: 'Weighted grade calculator', category: 'education', icon: 'Award' },
      { id: 'citation-generator', name: 'Citation Generator', description: 'APA, MLA, Chicago citations', category: 'education', icon: 'Quote' },
      { id: 'flashcard-maker', name: 'Flashcard Maker', description: 'Create printable flashcards', category: 'education', icon: 'Cards' },
      { id: 'pomodoro', name: 'Pomodoro Timer', description: 'Focus timer for studying', category: 'education', icon: 'Timer' },
      { id: 'word-cloud', name: 'Word Cloud Generator', description: 'Visualize text frequency', category: 'education', icon: 'Cloud' },
      { id: 'periodic-table', name: 'Periodic Table', description: 'Interactive periodic table', category: 'education', icon: 'Atom' },
      { id: 'study-schedule', name: 'Study Schedule Maker', description: 'Plan weekly study routine', category: 'education', icon: 'Calendar' },
      { id: 'graph-maker', name: 'Graph Maker', description: 'Create charts and graphs', category: 'education', icon: 'BarChart' },
    ],
  },
  {
    id: 'audio-video',
    name: 'Audio & Video',
    description: 'Audio and video processing tools',
    icon: Music,
    color: 'from-fuchsia-500 to-pink-500',
    tools: [
      { id: 'audio-converter', name: 'Audio Converter', description: 'Convert audio formats', category: 'audio-video', icon: 'Music' },
      { id: 'video-converter', name: 'Video Converter', description: 'Convert video formats', category: 'audio-video', icon: 'Video' },
      { id: 'audio-trimmer', name: 'Audio Trimmer', description: 'Trim audio files', category: 'audio-video', icon: 'Scissors' },
      { id: 'video-trimmer', name: 'Video Trimmer', description: 'Trim video files', category: 'audio-video', icon: 'Scissors' },
      { id: 'video-to-gif', name: 'Video to GIF', description: 'Convert video to animated GIF', category: 'audio-video', icon: 'Image' },
      { id: 'audio-speed', name: 'Audio Speed Changer', description: 'Change audio playback speed', category: 'audio-video', icon: 'Gauge' },
      { id: 'volume-booster', name: 'Volume Booster', description: 'Increase audio volume', category: 'audio-video', icon: 'Volume2' },
      { id: 'voice-recorder', name: 'Voice Recorder', description: 'Record from microphone', category: 'audio-video', icon: 'Mic' },
      { id: 'screen-recorder', name: 'Screen Recorder', description: 'Record your screen', category: 'audio-video', icon: 'Monitor' },
      { id: 'reverse-audio', name: 'Reverse Audio', description: 'Play audio backwards', category: 'audio-video', icon: 'Rewind' },
      { id: 'join-audio', name: 'Join Audio Files', description: 'Merge multiple audio files', category: 'audio-video', icon: 'Combine' },
    ],
  },
];

export function getToolById(toolId: string): { tool: ToolDefinition; category: ToolCategory } | null {
  for (const category of categories) {
    const tool = category.tools.find(t => t.id === toolId);
    if (tool) {
      return { tool, category };
    }
  }
  return null;
}

export function getAllTools(): ToolDefinition[] {
  return categories.flatMap(c => c.tools);
}

export const toolCategories = categories;

export const iconMap: Record<string, any> = {
  Type, Lock, FileText, DollarSign, Calculator, Globe, Cpu, Heart,
  Briefcase, GraduationCap, Music, Waves
};
