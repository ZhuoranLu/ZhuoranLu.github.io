import type { LabMember } from '@/types'

/** Lab page content. People follow the Mentoring section of the CV. */
export const lab = {
  /** Short name for headings, the browser tab, and compact labels. */
  name: 'HAI² Lab',
  fullName: 'Human-AI Interaction and Human-Centered AI (HAI²) Lab',
  intro: [
    'Based in the Department of Data and Systems Engineering at The University of Hong Kong and led by Zhuoran Lu, the lab studies how people engage and collaborate with AI, how social influence beyond AI shapes that collaboration, and how to design AI that better supports people.',
    'Our work spans application areas such as decision making, finance and law, media and communication, health, and creative work.',
  ],
}

// Current members first, then alumni in CV order. Papers are matched by exact author name.
// role: position in the lab, e.g. 'Ph.D. Student', 'M.Phil. Student', 'Visiting Ph.D. Student', 'Research Intern'.
// program/institution: the person's own degree program and school.
// status: 'member' for current lab members, 'alumni' for past members.
// Optional: avatar (put photos in public/images/lab/) and url (personal homepage).
export const labMembers: LabMember[] = [
  { id: 'yuqiu-deng', name: 'Yuqiu Deng', role: 'Ph.D. Student', status: 'member' },
  { id: 'helen-wang', name: 'Helen Wang', role: 'Ph.D. Student', status: 'member' },
  { id: 'zhiqi-gao', name: 'Zhiqi Gao', role: 'Ph.D. Student', status: 'member' },
  { id: 'xiujun-chen', url: 'https://xiujunchen298-cmyk.github.io/', name: 'Xiujun Chen', role: 'M.Phil. Student', status: 'member' },
  { id: 'yulin-chen', name: 'Yulin Chen', role: 'Research Intern', program: 'M.S. student', institution: 'Carnegie Mellon University', status: 'alumni' },
  { id: 'yibo-meng', name: 'Yibo Meng', role: 'Research Intern', program: 'M.S. student', institution: 'Cornell University', status: 'alumni' },
  { id: 'yuxuan-du', name: 'Yuxuan Du', role: 'Research Intern', program: 'M.S. student', institution: 'Southeast University', status: 'alumni' },
  { id: 'xian-li', url: 'https://lance-lee.com/', avatar: '/images/lab/xian-li.jpg', name: 'Xian Li', role: 'Research Intern', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'alumni' },
  { id: 'xiaokang-lei', name: 'Xiaokang Lei', role: 'Research Intern', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'alumni' },
  { id: 'lingyi-long', url: 'https://lonelyling.github.io/', avatar: '/images/lab/lingyi-long.jpg', name: 'Lingyi Long', role: 'Research Intern', program: 'B.S. student', institution: 'Shanghai Jiao Tong University', status: 'alumni' },
]
