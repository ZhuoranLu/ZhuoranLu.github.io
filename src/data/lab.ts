import type { LabMember } from '@/types'

/** Lab page content. Members follow the Mentoring section of the CV. */
export const lab = {
  name: 'HAI Lab',
  intro: [
    'HAI Lab, led by Zhuoran Lu, studies human-AI interaction and human-centered AI: how people engage and collaborate with AI, how social influence beyond AI shapes that collaboration, and how to design AI that better supports people.',
    'Students work on these questions across application areas such as health, creative work, finance, and decision making.',
  ],
}

// Display order follows the CV. Papers are matched by exact author name.
export const labMembers: LabMember[] = [
  { id: 'yulin-chen', name: 'Yulin Chen', program: 'M.S. student', institution: 'Carnegie Mellon University' },
  { id: 'yibo-meng', name: 'Yibo Meng', program: 'M.S. student', institution: 'Cornell University' },
  { id: 'yuxuan-du', name: 'Yuxuan Du', program: 'M.S. student', institution: 'Southeast University' },
  { id: 'xian-li', name: 'Xian Li', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)' },
  { id: 'xiaokang-lei', name: 'Xiaokang Lei', program: 'M.Phil. student', institution: 'HKUST (Guangzhou)' },
  { id: 'lingyi-long', name: 'Lingyi Long', program: 'B.S. student', institution: 'Shanghai Jiao Tong University' },
  { id: 'hangxiao-zhu', name: 'Hangxiao Zhu', program: 'M.S. student', institution: 'Washington University in St. Louis' },
  { id: 'tony-xu', name: 'Tony Xu', program: 'B.S. student', institution: 'Purdue University' },
  { id: 'taylor-gong', name: 'Taylor Gong', program: 'B.S. student', institution: 'University of Illinois at Urbana-Champaign' },
]
