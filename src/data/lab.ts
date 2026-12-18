import type { LabMember } from '@/types'

/** Lab page content. People follow the Mentoring section of the CV. */
export const lab = {
  /** Short name for headings, the browser tab, and compact labels. */
  name: 'HAI² Lab',
  fullName: 'Human-AI Interaction and Human-Centered AI (HAI²) Lab',
  intro: [
    'The Human-AI Interaction and Human-Centered AI (HAI²) Lab, led by Zhuoran Lu, studies how people engage and collaborate with AI, how social influence beyond AI shapes that collaboration, and how to design AI that better supports people.',
    'Our work spans application areas such as decision making, finance and law, online information, health, and creative work.',
  ],
}

// Display order follows the CV. Papers are matched by exact author name.
// status: 'member' for current lab members, 'alumni' for past members.
// Optional: avatar (put photos in public/images/lab/) and url (personal homepage).
export const labMembers: LabMember[] = [
  { id: 'yulin-chen', name: 'Yulin Chen', program: 'M.S. student', institution: 'Carnegie Mellon University', status: 'member' },
  { id: 'yibo-meng', name: 'Yibo Meng', program: 'M.S. student', institution: 'Cornell University', status: 'member' },
  { id: 'yuxuan-du', name: 'Yuxuan Du', program: 'M.S. student', institution: 'Southeast University', status: 'member' },
  { id: 'xian-li', name: 'Xian Li', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'member' },
  { id: 'xiaokang-lei', name: 'Xiaokang Lei', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'member' },
  { id: 'lingyi-long', name: 'Lingyi Long', program: 'B.S. student', institution: 'Shanghai Jiao Tong University', status: 'member' },
  { id: 'hangxiao-zhu', name: 'Hangxiao Zhu', program: 'M.S. student', institution: 'Washington University in St. Louis', status: 'member' },
  { id: 'tony-xu', name: 'Tony Xu', program: 'B.S. student', institution: 'Purdue University', status: 'member' },
  { id: 'taylor-gong', name: 'Taylor Gong', program: 'B.S. student', institution: 'University of Illinois at Urbana-Champaign', status: 'member' },
]
