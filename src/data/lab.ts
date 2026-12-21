import type { LabMember } from '@/types'

/** Lab page content. People follow the Mentoring section of the CV. */
export const lab = {
  /** Short name for headings, the browser tab, and compact labels. */
  name: 'HAI² Lab',
  fullName: 'Human-AI Interaction and Human-Centered AI (HAI²) Lab',
  affiliation: 'Department of Data and Systems Engineering, The University of Hong Kong',
  intro: [
    'We study how people engage and collaborate with AI, how social influence beyond AI shapes that collaboration, and how to design AI that better supports people.',
    'Our work spans application areas such as decision making, finance and law, media and communication, health, and creative work.',
  ],
}

// Current members first, then research interns in CV order. Papers are matched by exact author name.
// role: position in the lab, e.g. 'Ph.D. Student', 'M.Phil. Student', 'Visiting Ph.D. Student', 'Research Intern'.
// program/institution: the person's own degree program and school.
// status: 'member' for the main People grid, 'intern' for the Research Interns list.
// Optional: avatar (put photos in public/images/lab/) and url (personal homepage).
export const labMembers: LabMember[] = [
  { id: 'yuqiu-deng', name: 'Yuqiu Deng', role: 'Ph.D. Student', status: 'member' },
  { id: 'helen-wang', name: 'Helen Wang', role: 'Ph.D. Student', status: 'member' },
  { id: 'zhiqi-gao', avatar: '/images/lab/zhiqi-gao.jpg', name: 'Zhiqi Gao', role: 'Ph.D. Student', status: 'member' },
  { id: 'xiujun-chen', url: 'https://xiujunchen298-cmyk.github.io/', name: 'Xiujun Chen', role: 'M.Phil. Student', status: 'member' },
  { id: 'yulin-chen', name: 'Yulin Chen', role: 'Research Intern', program: 'M.S. student', institution: 'Carnegie Mellon University', status: 'intern' },
  { id: 'yibo-meng', avatar: '/images/lab/yibo-meng.jpg', name: 'Yibo Meng', role: 'Research Intern', program: 'M.S. student', institution: 'Cornell University', status: 'intern' },
  { id: 'yuxuan-du', url: 'https://me.yuxuan1221.site/', avatar: '/images/lab/yuxuan-du.jpg', name: 'Yuxuan Du', role: 'Research Intern', program: 'M.S. student', institution: 'Southeast University', status: 'intern' },
  { id: 'xian-li', url: 'https://lance-lee.com/', avatar: '/images/lab/xian-li.jpg', name: 'Xian Li', role: 'Research Intern', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'intern' },
  { id: 'xiaokang-lei', avatar: '/images/lab/xiaokang-lei.jpg', name: 'Xiaokang Lei', role: 'Research Intern', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)', status: 'intern' },
  { id: 'lingyi-long', url: 'https://lonelyling.github.io/', avatar: '/images/lab/lingyi-long.jpg', name: 'Lingyi Long', role: 'Research Intern', program: 'B.S. student', institution: 'Shanghai Jiao Tong University', status: 'intern' },
  { id: 'jiajia-wei', name: 'Jiajia Wei', role: 'Research Intern', program: 'B.S. student', institution: 'Sun Yat-sen University', status: 'intern' },
  { id: 'qichen-sun', name: 'Qichen Sun', role: 'Research Intern', program: 'M.S. student', institution: 'Peking University', status: 'intern' },
  { id: 'tenghao-ji', name: 'Tenghao Ji', role: 'Research Intern', program: 'M.S. student', institution: 'University of Michigan', status: 'intern' },
]
