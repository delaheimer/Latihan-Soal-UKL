import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
// rekap kehadiran bulanan
export const getMonthlySummary = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const attendances = await prisma.attendance.findMany({
      where: {
        userId,
        date: {
          gte: new Date(`${year}-${month}-01`),
          lt: new Date(`${year}-${month + 1}-01`),
        },
      },
    });

    const summary = { hadir: 0, izin: 0, sakit: 0, alpa: 0 };
    attendances.forEach((a) => {
      if (summary[a.status] !== undefined) summary[a.status]++;
    });

    res.json({
      status: "success",
      data: {
        user_id: userId,
        month: `${month}-${year}`,
        attendance_summary: summary,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};


// Analisis Tingkat Kehadiran Berdasarkan Parameter
export const analyzeAttendance = async (req, res) => {
  const { start_date, end_date, group_by } = req.body;

  try {
    const users = await prisma.user.findMany({
      include: {
        attendance: {
          where: {
            date: {
              gte: new Date(start_date),
              lte: new Date(end_date)
            }
          }
        }
      }
    });

    const grouped = {};

    users.forEach((user) => {
      const groupName = user.kelas || "Unknown"; 
      if (!grouped[groupName]) grouped[groupName] = [];
      grouped[groupName].push(user);
    });

    const grouped_analysis = Object.entries(grouped).map(([group, members]) => {
      const total = members.length;
      const hadir = members.filter(m => m.attendance.some(a => a.status === "hadir")).length;
      const izin = members.filter(m => m.attendance.some(a => a.status === "izin")).length;
      const sakit = members.filter(m => m.attendance.some(a => a.status === "sakit")).length;
      const alpa = members.filter(m => m.attendance.some(a => a.status === "alpa")).length;

      return {
        group,
        total_users: total,
        attendance_rate: {
          hadir_percentage: (hadir / total) * 100 || 0,
          izin_percentage: (izin / total) * 100 || 0,
          sakit_percentage: (sakit / total) * 100 || 0,
          alpa_percentage: (alpa / total) * 100 || 0,
        }
      };
    });

    res.json({
      start_date,
      end_date,
      grouped_analysis
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
