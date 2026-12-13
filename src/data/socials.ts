// SOCIAL LINKS — stable URLs only (no share tokens or tracking parameters).
// kind 'wechat' opens the QR code window instead of a link.
export type Social = { id: string; label: string; url?: string; handle?: string; kind?: 'wechat' };

export const socials: Social[] = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/inkai.raw/', handle: '@inkai.raw' },
  { id: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/inkaidj', handle: 'inkaidj' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Inkai-DJ', handle: '@Inkai-DJ' },
  { id: 'rednote', label: 'Rednote', url: 'https://www.xiaohongshu.com/user/profile/67bc3bcc000000000d009971', handle: '小红书' },
  { id: 'wechat', label: 'WeChat 微信', kind: 'wechat', handle: 'QR' },
];

export const wechat = {
  qr: '/social/INKAI_wechat-qr.jpg', // original file, never recompressed
  width: 1110,
  height: 1491,
};
