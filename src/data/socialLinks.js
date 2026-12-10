// Replace placeholders with real details. Links with an empty url are hidden automatically.
export const email = 'arevalocrenzjoshua@gmail.com';
export const socialLinks = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/CrenzArevalo' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/crenz-arevalo-37b630266/' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/crenzjoshuaarevalo' },
];
export const location = ''; // e.g. 'Philippines · Remote-friendly worldwide'. Hidden when empty.

// Call-booking settings. Edit these to match when you are actually available.
export const booking = {
  days: [1, 2, 3, 4, 5, 6], // 0 = Sunday ... 6 = Saturday
  times: ['10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
  timezoneLabel: 'Philippine time',
  monthsAhead: 2, // how far ahead visitors can book
};

export const inquiry = {
  subject: 'Website project inquiry',
  body: "Hi CJ,\n\nI'd like to discuss a website project.\n\nBusiness name:\nType of website needed:\nPreferred timeline:\n\nThank you!",
};
export const buildMailto = (subject, body) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const mailtoHref = buildMailto(inquiry.subject, inquiry.body);